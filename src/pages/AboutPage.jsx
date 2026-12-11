import iconT from '../image/iconT.png';
import iconG from '../image/iconG.png';
import MyFaceBig from '../image/bigFace.png';
import cl from './AboutStyle.module.scss';
import Star from '../image/Star.svg';
import Reveal from '../widgers/Reveal';

const STACK_GROUPS = [
    {
        title: 'Основной стек',
        items: [
            ['React', 'blue'], ['Next.js', 'blue'], ['Redux', 'blue'], ['Zustand', 'blue'],
            ['TypeScript', 'yellow'], ['JavaScript', 'yellow'],
        ],
    },
    {
        title: 'Бэкенд и данные',
        items: [
            ['Node.js', 'green'], ['Express', 'green'],
            ['PostgreSQL', 'purple'], ['MongoDB', 'purple'], ['SQL', 'purple'],
            ['REST API', 'purple'], ['WebSockets', 'purple'], ['Socket.io', 'purple'],
        ],
    },
    {
        title: 'Инструменты и вёрстка',
        items: [
            ['HTML', 'pink'], ['SCSS', 'pink'], ['BEM', 'pink'], ['Figma', 'pink'],
            ['Vite', 'green'], ['npm', 'green'], ['Git', 'orange'],
            ['Sentry', 'gray'], ['PHP', 'gray'], ['Linux', 'gray'],
        ],
    },
];

function About() {
    return (
        <>
            <div className={cl.container}>
                <h1><b>Frontend-разработчик</b><br />
                    с 4 годами коммерческого опыта</h1>
                <p className={cl.hero_sub}>
                    Дмитрий Вайтович. Сейчас работаю frontend-разработчиком в «Альянс айти»:
                    создаю интерфейсы для средств автоматизации управления воздушным движением.
                </p>
                <div className={cl.container_myFace}><img src={MyFaceBig} alt="" /></div>
                <div className={cl.container_tecnology}>
                    <h1>Стэк технологий</h1>
                    {STACK_GROUPS.map((group, gIndex) => (
                        <Reveal key={group.title} delay={gIndex * 80}>
                            <div className={cl.stack_group}>
                                <div className={cl.stack_group_title}>{group.title}</div>
                                <div className={cl.container_stack}>
                                    {group.items.map(([name, color], i) => (
                                        <div
                                            key={name}
                                            className={`${cl.point_stack} ${cl[`point_stack_${color}`]}`}
                                            style={{ animationDelay: `${i * 35}ms` }}
                                        >
                                            {name}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
                <div className={cl.container_experience}>
                    <h1>Опыт работы</h1>
                    <Reveal className={cl.container_experience_description}>
                        <p className={cl.title_experience}>Альянс айти<br />Frontend-разработчик</p>
                        <div className={cl.cointainer_dates_work}>
                            <p className={cl.dates_work}>Июль 2026 — настоящее время</p>
                        </div>
                        <div className={cl.experience_description}>
                            <div>Разрабатываю интерфейсы для средств автоматизации управления воздушным движением.</div>
                        </div>
                    </Reveal>
                </div>
                <div className={cl.startBetween}>
                    <img src={Star} alt="" />
                </div>
                <div className={cl.container_experience}>
                    <Reveal className={cl.container_experience_description}>
                        <p className={cl.title_experience}>Газпром нефть, НТЦ<br />Frontend-разработчик · проект по самозанятости</p>
                        <div className={cl.cointainer_dates_work}>
                            <p className={cl.dates_work}>Февраль 2026 — декабрь 2026</p>
                        </div>
                        <div className={cl.experience_description}>
                            <div>Разработал интерактивную деловую веб-игру для корпоративного обучения специалистов нефтегазовой отрасли с нуля. Платформа перевела обучение в интерактивный формат: специалисты отрабатывают полный цикл освоения месторождений в условиях ограниченного бюджета и командной конкуренции без реальных рисков.</div>
                            <div>Многопользовательский режим на базе Socket.io обеспечил одновременную работу нескольких команд в единой сессии, что масштабировало возможности корпоративных тренингов и сократило время на их организацию. Самостоятельно спроектировал архитектуру и поднял бэкенд: Node.js, Express, PostgreSQL.</div>
                            <div>Динамическая система сценариев адаптирует обучение под решения каждой команды, повышая вовлечённость и персонализируя образовательный процесс для нетехнической аудитории (геологи, менеджеры).</div>
                        </div>
                        <div className={cl.experience_stack}>
                            React 19 · Vite · Zustand · Socket.io · Node.js · Express · PostgreSQL
                        </div>
                    </Reveal>
                </div>
                <div className={cl.startBetween}>
                    <img src={Star} alt="" />
                </div>
                <div className={cl.container_experience}>
                    <Reveal className={cl.container_experience_description}>
                        <p className={cl.title_experience}>Газпромнефть-Цифровые решения<br />Frontend-разработчик</p>
                        <div className={cl.cointainer_dates_work}>
                            <p className={cl.dates_work}>Июнь 2025 — Сентябрь 2025</p>
                            <p className={cl.dates_work}>(4 месяца)</p>
                        </div>
                        <div className={cl.experience_description}>
                            <div>Автоматическая генерация PDF-отчётов сократила время подготовки документации с нескольких часов ручной работы до одного клика, полностью устранив копирование данных вручную и снизив вероятность ошибок при сдаче отчётности.</div>
                            <div>Внедрение Sentry с кастомными логами и контекстом сократило время обнаружения инцидентов с нескольких дней до часов, что позволило команде реагировать на проблемы до того, как они начинают влиять на пользователей.</div>
                            <div>Аналитические дашборды с фильтрацией и экспортом в Excel дали отделу инструмент для принятия решений на основе данных без привлечения разработчиков под каждый запрос. Интерфейс системы документооборота перевёл согласование и подписание документов в цифровой формат.</div>
                        </div>
                        <div className={cl.experience_stack}>
                            React · TypeScript · Redux · SCSS · Puppeteer · html2canvas · Sentry
                        </div>
                    </Reveal>
                </div>
                <div className={cl.startBetween}>
                    <img src={Star} alt="" />
                </div>
                <div className={cl.container_experience}>
                    <Reveal className={cl.container_experience_description}>
                        <p className={cl.title_experience}>Primavera (ИП)<br />Frontend-разработчик</p>
                        <div className={cl.cointainer_dates_work}>
                            <p className={cl.dates_work}>Сентябрь 2023 — Ноябрь 2025</p>
                            <p className={cl.dates_work}>(2 года 3 месяца)</p>
                        </div>
                        <div className={cl.experience_description}>
                            <div>Разработка web-приложений под ключ позволила клиентам запустить онлайн-продажи и автоматизировать управление заказами без необходимости содержать собственную команду разработки.</div>
                            <div>Интернет-магазин с полноценной фильтрацией, корзиной и интеграцией с API перевёл торговлю в онлайн-канал, расширив аудиторию клиента. Административные панели с CRUD-функционалом передали управление контентом и заказами непосредственно в руки бизнеса, сократив зависимость от разработчика.</div>
                            <div>SPA-приложение на MERN-стеке с JWT-авторизацией обеспечило клиенту готовую масштабируемую платформу с пользовательским контентом и изображениями.</div>
                        </div>
                        <div className={cl.experience_stack}>
                            React · JavaScript · Node.js · MongoDB · PHP · MySQL · REST API
                        </div>
                    </Reveal>
                </div>
                <div className={cl.startBetween}>
                    <img src={Star} alt="" />
                </div>
                <div className={cl.container_experience}>
                    <Reveal className={cl.container_experience_description}>
                        <p className={cl.title_experience}>АО БелЗАН<br />Инженер-программист</p>
                        <div className={cl.cointainer_dates_work}>
                            <p className={cl.dates_work}>Август 2021 — Август 2022</p>
                            <p className={cl.dates_work}>(1 год)</p>
                        </div>
                        <div className={cl.experience_description}>
                            <div>Корпоративный web-сайт с административной панелью дал предприятию цифровое присутствие и возможность самостоятельно управлять контентом без привлечения разработчика на каждое изменение.</div>
                            <div>Система управления персоналом и пропусками автоматизировала учёт, поиск и фильтрацию данных о сотрудниках, заменив ручные процессы. Встроенный экспорт данных и генерация отчётов сократили время на подготовку документации для руководства.</div>
                        </div>
                        <div className={cl.experience_stack}>
                            JavaScript · HTML · CSS · PHP · MySQL
                        </div>
                    </Reveal>
                </div>
                <Reveal className={cl.container_education}>
                    <h1>Образование</h1>
                    <div className={cl.education_item}>
                        <p className={cl.title_experience}>СПбГУТ им. Бонч-Бруевича</p>
                        <div className={cl.cointainer_dates_work}>
                            <p className={cl.dates_work}>2022 - 2026 (Бакалавр)</p>
                        </div>
                        <p className={cl.education_spec}>ИСИТ · Интеллектуальные информационные системы</p>
                    </div>
                    <div className={cl.education_item}>
                        <p className={cl.title_experience}>Университет Иннополис</p>
                        <div className={cl.cointainer_dates_work}>
                            <p className={cl.dates_work}>2024</p>
                            <p className={cl.dates_work}>Доп. квалификация</p>
                        </div>
                        <p className={cl.education_spec}>Передовые инженерные школы · Программная инженерия</p>
                    </div>
                    <div className={cl.education_item}>
                        <p className={cl.title_experience}>ГБПОУ БГТК</p>
                        <div className={cl.cointainer_dates_work}>
                            <p className={cl.dates_work}>2018 - 2022</p>
                            <p className={cl.dates_work}>Среднее специальное</p>
                        </div>
                        <p className={cl.education_spec}>Программирование в компьютерных системах</p>
                    </div>
                    <div className={cl.education_item}>
                        <p className={cl.title_experience}>Школа Metaclass от KTS</p>
                        <div className={cl.cointainer_dates_work}>
                            <p className={cl.dates_work}>2025</p>
                            <p className={cl.dates_work}>Курс</p>
                        </div>
                        <p className={cl.education_spec}>React-разработчик</p>
                    </div>
                </Reveal>
            </div>
            <footer>
                <div className={cl.footer_text}>Frontend-developer</div>
                <a target='_blank' href="https://t.me/vaydmitry"><img src={iconT} alt="iconTelegram" /></a>
                <a target='_blank' href="https://github.com/5Cord"><img src={iconG} alt="iconGHub" /></a>
            </footer>
        </>
    )
}

export { About }
