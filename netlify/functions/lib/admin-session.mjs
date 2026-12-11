import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'portfolio_admin_session';
const SESSION_SECONDS = 12 * 60 * 60;

function safeEqual(left, right) {
    const leftHash = createHash('sha256').update(left).digest();
    const rightHash = createHash('sha256').update(right).digest();
    return timingSafeEqual(leftHash, rightHash);
}

function signatureFor(expires) {
    return createHmac('sha256', process.env.ADMIN_SESSION_SECRET)
        .update(expires)
        .digest('base64url');
}

export function adminAuthConfigured() {
    return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET);
}

export function passwordMatches(password) {
    return adminAuthConfigured()
        && typeof password === 'string'
        && safeEqual(password, process.env.ADMIN_PASSWORD);
}

export function hasAdminSession(request) {
    if (!adminAuthConfigured()) return false;

    const cookie = request.headers.get('cookie') || '';
    const value = cookie.split(';').map((part) => part.trim())
        .find((part) => part.startsWith(`${COOKIE_NAME}=`))
        ?.slice(COOKIE_NAME.length + 1);
    if (!value) return false;

    const [expires, signature] = value.split('.');
    if (!/^\d{13}$/.test(expires || '') || !signature || Number(expires) <= Date.now()) return false;
    return safeEqual(signature, signatureFor(expires));
}

export function sessionCookie(request) {
    const expires = String(Date.now() + SESSION_SECONDS * 1000);
    const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
    return `${COOKIE_NAME}=${expires}.${signatureFor(expires)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_SECONDS}${secure}`;
}

export function expiredSessionCookie(request) {
    const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
    return `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`;
}

export function requestIsSameOrigin(request) {
    const origin = request.headers.get('origin');
    return !origin || origin === new URL(request.url).origin;
}
