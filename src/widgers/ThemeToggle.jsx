import { useEffect, useState } from 'react';
import cl from './MenuStyle.module.scss';

const STORAGE_KEY = 'theme';

// Тема по умолчанию — тёмная. Начальное значение читаем из атрибута,
// который проставил инлайн-скрипт в index.html (чтобы не было вспышки светлого фона).
function readInitialTheme() {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function ThemeToggle() {
    const [theme, setTheme] = useState(readInitialTheme);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch {
            // приватный режим — просто не сохраняем выбор
        }
        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', theme === 'light' ? '#f0f0f0' : '#0c0c0c');
    }, [theme]);

    const isDark = theme === 'dark';

    return (
        <button
            type="button"
            className={cl.theme_toggle}
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
        >
            {isDark ? (
                // солнце — предлагаем переключиться на светлую
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <circle cx="12" cy="12" r="4.2" fill="currentColor" />
                    <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4" />
                        <path d="M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M18.9 5.1l-1.7 1.7M6.8 17.2l-1.7 1.7" />
                    </g>
                </svg>
            ) : (
                // луна — предлагаем переключиться на тёмную
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path
                        d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"
                        fill="currentColor"
                    />
                </svg>
            )}
            <span>{isDark ? 'Светлая тема' : 'Тёмная тема'}</span>
        </button>
    );
}

export default ThemeToggle;
