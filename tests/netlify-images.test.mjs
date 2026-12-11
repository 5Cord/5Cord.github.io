import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import adminSession from '../netlify/functions/admin-session.mjs';
import projectImages, { createProjectImagesHandler } from '../netlify/functions/project-images.mjs';
import { detectImageType } from '../netlify/functions/lib/image-validation.mjs';

const previousPassword = process.env.ADMIN_PASSWORD;
const previousSecret = process.env.ADMIN_SESSION_SECRET;

before(() => {
    process.env.ADMIN_PASSWORD = 'a-test-password-longer-than-the-old-one';
    process.env.ADMIN_SESSION_SECRET = 'a-test-session-secret-with-sufficient-length';
});

after(() => {
    if (previousPassword === undefined) delete process.env.ADMIN_PASSWORD;
    else process.env.ADMIN_PASSWORD = previousPassword;
    if (previousSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
    else process.env.ADMIN_SESSION_SECRET = previousSecret;
});

test('admin session is signed and cannot be changed in the browser', async () => {
    const login = await adminSession(new Request('https://example.netlify.app/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: 'https://example.netlify.app' },
        body: JSON.stringify({ password: process.env.ADMIN_PASSWORD }),
    }));
    assert.equal(login.status, 200);

    const cookie = login.headers.get('set-cookie').split(';')[0];
    const validSession = await adminSession(new Request('https://example.netlify.app/api/admin/session', {
        headers: { Cookie: cookie },
    }));
    assert.deepEqual(await validSession.json(), { authenticated: true });

    const changedCookie = cookie.replace(/.$/, cookie.endsWith('a') ? 'b' : 'a');
    const changedSession = await adminSession(new Request('https://example.netlify.app/api/admin/session', {
        headers: { Cookie: changedCookie },
    }));
    assert.deepEqual(await changedSession.json(), { authenticated: false });
});

test('image type is checked using file bytes', () => {
    assert.equal(detectImageType(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])).mime, 'image/png');
    assert.equal(detectImageType(Uint8Array.from([0xff, 0xd8, 0xff])).mime, 'image/jpeg');
    assert.equal(detectImageType(new TextEncoder().encode('RIFFxxxxWEBP')).mime, 'image/webp');
    assert.equal(detectImageType(new TextEncoder().encode('GIF89a')).mime, 'image/gif');
    assert.equal(detectImageType(new TextEncoder().encode('<script>alert(1)</script>')), null);
});

test('upload requires an admin session', async () => {
    const form = new FormData();
    form.append('file', new Blob(['not-an-image'], { type: 'image/png' }), 'picture.png');
    const response = await projectImages(new Request('https://example.netlify.app/api/project-images', {
        method: 'POST',
        headers: { Origin: 'https://example.netlify.app' },
        body: form,
    }), { params: {} });
    assert.equal(response.status, 401);
});

test('uploaded image keeps its URL and bytes for public display', async () => {
    const login = await adminSession(new Request('https://example.netlify.app/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: process.env.ADMIN_PASSWORD }),
    }));
    const cookie = login.headers.get('set-cookie').split(';')[0];

    const entries = new Map();
    const handler = createProjectImagesHandler(() => ({
        async set(key, data, options) { entries.set(key, { data, metadata: options.metadata }); },
        async getWithMetadata(key) { return entries.get(key) || null; },
    }));
    const bytes = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const form = new FormData();
    form.append('file', new Blob([bytes], { type: 'image/png' }), 'picture.png');

    const upload = await handler(new Request('https://example.netlify.app/api/project-images', {
        method: 'POST',
        headers: { Cookie: cookie, Origin: 'https://example.netlify.app' },
        body: form,
    }), { params: {} });
    assert.equal(upload.status, 201);
    const { url } = await upload.json();
    assert.match(url, /^\/media\/[0-9a-f-]+\.png$/);

    const display = await handler(new Request(`https://example.netlify.app${url}`), {
        params: { key: url.slice('/media/'.length) },
    });
    assert.equal(display.status, 200);
    assert.equal(display.headers.get('content-type'), 'image/png');
    assert.deepEqual(new Uint8Array(await display.arrayBuffer()), bytes);
});
