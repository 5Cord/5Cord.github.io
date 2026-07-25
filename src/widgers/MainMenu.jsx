import cl from './MenuStyle.module.scss';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
    { label: 'Проекты',  to: '/' },
    { label: 'Обо мне',  to: '/about' },
    { label: 'Контакты', to: '/contact' },
    { label: 'Github',   to: 'https://github.com/5Cord', external: true },
    { label: 'Telegram', to: 'https://t.me/vaydmitry', external: true },
    { label: 'Резюме на hh',   to: 'https://spb.hh.ru/resume/82be0f0bff09e0050f0039ed1f37566f53696d', external: true },
    { label: 'Скачать CV', to: '/CV.pdf', external: true, download: 'Vaytovich_Dmitriy_CV.pdf' },
];

function MainMenu({ show, onClose }) {
    return (
        <div
            className={`${cl.MainMenu} ${show ? cl.MainMenu_open : ''}`}
            data-menu="panel"
            aria-hidden={!show}
        >
            <div className={cl.MainMenu_title}>Меню</div>
            <nav>
                {NAV_LINKS.map(({ label, to, external, download }) => (
                    <div key={label} className={cl.MainMenu_point} onClick={onClose}>
                        {external ? (
                            <a href={to} target={download ? undefined : '_blank'} rel="noreferrer" download={download}>{label}</a>
                        ) : (
                            <Link to={to}>{label}</Link>
                        )}
                    </div>
                ))}
            </nav>
            <ThemeToggle />
        </div>
    );
}

export default MainMenu;