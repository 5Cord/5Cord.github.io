import { useEffect, useState } from 'react';
import iconT from '../image/iconT.png';
import iconG from '../image/iconG.png';
import Shadow from '../image/shadow.svg';
import Arrow from '../image/Arrow.svg';
import cl from './PageStyle.module.scss';
import { useParams, useNavigate } from 'react-router-dom';
import fallbackProjects from '../data/fallbackProjects';

const TYPE_LABELS = { pet: 'Пет-проект', test: 'Тестовое задание', real: 'Реальная задача' };

// Кейс: секции показываются, только если поле заполнено в админке
const CASE_SECTIONS = [
    { field: 'task', label: 'Задача' },
    { field: 'solution', label: 'Решение' },
    { field: 'result', label: 'Результат' },
];

function PageSkeleton() {
    return (
        <div className={cl.container}>
            <div className={`${cl.skeleton} ${cl.skeleton_h1}`} />
            <div className={`${cl.skeleton} ${cl.skeleton_line}`} />
            <div className={`${cl.skeleton} ${cl.skeleton_line_short}`} />
            <div className={`${cl.skeleton} ${cl.skeleton_img}`} />
        </div>
    );
}

function Page() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch(`${import.meta.env.VITE_API_URL}/project/${id}`)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => setProduct(data))
            .catch((err) => {
                console.error('Ошибка загрузки проекта, показываю локальную копию:', err);
                setProduct(fallbackProjects.find((p) => p.id === id) || null);
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <PageSkeleton />;

    if (!product) {
        return <div className={cl.loading}>Проект не найден</div>;
    }

    const stackData = product.stack.split(',').map((s) => s.trim());
    const caseSections = CASE_SECTIONS.filter(({ field }) => product[field]);

    return (
        <>
            <button className={cl.backButton} onClick={() => navigate('/')}>
                <img src={Arrow} className={cl.backArrow} alt="Назад" />
                <span>Проекты</span>
            </button>
            <div className={cl.container}>
                {product.type && <div className={cl.type_badge}>{TYPE_LABELS[product.type]}</div>}
                <h1>{product.title}</h1>

                <div className={cl.actions}>
                    {product.link && (
                        <a className={cl.action_primary} target="_blank" rel="noreferrer" href={product.link}>
                            Открыть проект ↗
                        </a>
                    )}
                    {product.github && (
                        <a className={cl.action_secondary} target="_blank" rel="noreferrer" href={product.github}>
                            <img src={iconG} alt="" /> Код на GitHub
                        </a>
                    )}
                </div>

                {caseSections.length > 0 ? (
                    <div className={cl.case_grid}>
                        {caseSections.map(({ field, label }) => (
                            <div key={field} className={cl.case_section}>
                                <div className={cl.case_label}>{label}</div>
                                <div className={cl.case_text}>{product[field]}</div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className={cl.descriptrion_container}>
                        <div className={cl.descriptrion_logo}>
                            <img src={product.miniI} alt="icon" />
                        </div>
                        <div className={cl.descriptrion_text}>{product.descriptrion}</div>
                    </div>
                )}

                {product.pcImg && (
                    <div className={cl.preview}>
                        <img src={product.pcImg} alt={product.title} />
                    </div>
                )}

                <div className={cl.container_tecnology}>
                    <div className={cl.background_shadow}>
                        <img src={Shadow} alt="" />
                    </div>
                    <h1>Технологии</h1>
                    <div className={cl.container_stack}>
                        {stackData.map((item, i) => (
                            <div key={i} className={cl.point_stack}>{item}</div>
                        ))}
                    </div>
                </div>
            </div>

            <footer>
                <div className={cl.footer_text}>Frontend-developer</div>
                <a target="_blank" rel="noreferrer" href="https://t.me/vaydmitry">
                    <img src={iconT} alt="Telegram" />
                </a>
                <a target="_blank" rel="noreferrer" href="https://github.com/5Cord">
                    <img src={iconG} alt="GitHub" />
                </a>
            </footer>
        </>
    );
}

export { Page };
