import {
    adminAuthConfigured,
    expiredSessionCookie,
    hasAdminSession,
    passwordMatches,
    requestIsSameOrigin,
    sessionCookie,
} from './lib/admin-session.mjs';

const json = (body, status = 200, headers = {}) => Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
});

export default async function handler(request) {
    if (!adminAuthConfigured()) {
        return json({ error: 'Доступ к админке ещё не настроен на Netlify.' }, 503);
    }

    if (request.method === 'GET') {
        return json({ authenticated: hasAdminSession(request) });
    }

    if (!requestIsSameOrigin(request)) {
        return json({ error: 'Недопустимый источник запроса.' }, 403);
    }

    if (request.method === 'POST') {
        let body;
        try {
            body = await request.json();
        } catch {
            return json({ error: 'Некорректный запрос.' }, 400);
        }

        if (!passwordMatches(body?.password)) {
            return json({ error: 'Неверный пароль.' }, 401);
        }

        return json({ authenticated: true }, 200, { 'Set-Cookie': sessionCookie(request) });
    }

    if (request.method === 'DELETE') {
        return json({ authenticated: false }, 200, { 'Set-Cookie': expiredSessionCookie(request) });
    }

    return json({ error: 'Метод не поддерживается.' }, 405, { Allow: 'GET, POST, DELETE' });
}

export const config = { path: '/api/admin/session' };
