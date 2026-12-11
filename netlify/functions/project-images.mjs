import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { adminAuthConfigured, hasAdminSession, requestIsSameOrigin } from './lib/admin-session.mjs';
import { detectImageType, MAX_IMAGE_BYTES } from './lib/image-validation.mjs';

const STORE_NAME = 'project-images';
const IMAGE_KEY = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|webp|gif)$/;

const json = (body, status = 200) => Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
});

async function uploadImage(request, storeFactory) {
    if (!adminAuthConfigured()) return json({ error: 'Загрузка изображений ещё не настроена на Netlify.' }, 503);
    if (!requestIsSameOrigin(request)) return json({ error: 'Недопустимый источник запроса.' }, 403);
    if (!hasAdminSession(request)) return json({ error: 'Войдите в админку повторно.' }, 401);

    let form;
    try {
        form = await request.formData();
    } catch {
        return json({ error: 'Не удалось прочитать файл.' }, 400);
    }

    const file = form.get('file');
    if (!file || typeof file.arrayBuffer !== 'function') return json({ error: 'Выберите изображение.' }, 400);
    if (file.size === 0 || file.size > MAX_IMAGE_BYTES) {
        return json({ error: 'Размер изображения должен быть не больше 4 МБ.' }, 413);
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const imageType = detectImageType(bytes);
    if (!imageType || file.type !== imageType.mime) {
        return json({ error: 'Поддерживаются PNG, JPG, WebP и GIF.' }, 415);
    }

    const key = `${randomUUID()}.${imageType.extension}`;
    await storeFactory().set(key, bytes.buffer, {
        onlyIfNew: true,
        metadata: { contentType: imageType.mime },
    });

    return json({ url: `/media/${key}` }, 201);
}

async function serveImage(request, key, storeFactory) {
    if (!IMAGE_KEY.test(key || '')) return new Response('Not found', { status: 404 });

    const entry = await storeFactory().getWithMetadata(key, { type: 'arrayBuffer' });
    if (!entry) return new Response('Not found', { status: 404 });

    return new Response(request.method === 'HEAD' ? null : entry.data, {
        headers: {
            'Content-Type': entry.metadata?.contentType || 'application/octet-stream',
            'Content-Length': String(entry.data.byteLength),
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'public, max-age=31536000, immutable',
            'Netlify-CDN-Cache-Control': 'public, max-age=31536000, immutable',
        },
    });
}

export function createProjectImagesHandler(storeFactory) {
    return async (request, context) => {
        try {
            const key = context.params?.key;
            if (key && (request.method === 'GET' || request.method === 'HEAD')) {
                return await serveImage(request, key, storeFactory);
            }
            if (!key && request.method === 'POST') return await uploadImage(request, storeFactory);
            return json({ error: 'Метод не поддерживается.' }, 405);
        } catch (error) {
            console.error('Ошибка хранилища изображений:', error);
            return json({ error: 'Не удалось сохранить или открыть изображение.' }, 500);
        }
    };
}

export default createProjectImagesHandler(() => getStore(STORE_NAME));

export const config = { path: ['/api/project-images', '/media/:key'] };
