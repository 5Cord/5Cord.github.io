import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../image/Arrow.svg';
import { Scrollbar, A11y, Mousewheel } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/scrollbar';
import cl from '../App.module.scss';
import axios from 'axios';
import LottieAnimation from '../widgers/LottieAnimation';
import fallbackProjects from '../data/fallbackProjects';

const HERO_FACTS = [
    { value: '4 года', label: 'коммерческой разработки' },
    { value: 'Альянс айти', label: 'текущее место работы' },
    { value: 'React · TS · Node.js', label: 'основной стек' },
];

const TYPE_LABELS = { pet: 'Пет-проект', test: 'Тестовое задание', real: 'Реальная задача' };

const OFFER_CARDS = [
    {
        projectId: '5',
        label: 'Кейс / Газпром НТЦ',
        title: 'Браузерные игры',
        description: 'Командная игра с аукционом и решениями в реальном времени.',
        className: 'offer_game',
    },
    {
        projectId: '4',
        label: 'Кейс / Онлайн-магазин',
        title: 'Веб-сервисы',
        description: 'Каталог, корзина и оформление заказа.',
        className: 'offer_store',
    },
    {
        to: '/contact',
        label: 'Под вашу задачу',
        title: 'ИИ-агенты',
        description: 'Ассистенты для данных и рабочих процессов.',
        className: 'offer_ai',
    },
];

// eslint-disable-next-line react/prop-types
function OfferSlide({ projects }) {
    return (
        <section className={cl.offer_slide} aria-label="Направления разработки">
            <div className={cl.offer_intro}>
                <h2>Веб-сервисы, игры и ИИ-помощники.</h2>
            </div>

            <div className={cl.offer_grid}>
                {OFFER_CARDS.map(({ projectId, to, label, title, description, className }) => {
                    // eslint-disable-next-line react/prop-types
                    const project = projectId && (projects.find((item) => String(item.id) === projectId)
                        || fallbackProjects.find((item) => String(item.id) === projectId));
                    const preview = project?.pcImg || project?.fullI;

                    return (
                        <Link
                            key={title}
                            to={project ? `/page/${project.id}` : to}
                            className={`${cl.offer_card} ${cl[className]}`}
                            aria-label={`${title} — ${project ? 'смотреть кейс' : 'обсудить задачу'}`}
                        >
                            {preview && <img className={cl.offer_image} src={preview} alt="" loading="lazy" />}
                            {!project && <span className={cl.offer_ai_mark} aria-hidden="true">ИИ</span>}
                            <span className={cl.offer_shade} />
                            <span className={cl.offer_card_top}>
                                <span>{label}</span>
                                <span className={cl.offer_card_arrow} aria-hidden="true">↗</span>
                            </span>
                            <span className={cl.offer_card_bottom}>
                                <span className={cl.offer_card_title}>{title}</span>
                                <span className={cl.offer_card_description}>{description}</span>
                            </span>
                        </Link>
                    );
                })}
            </div>

            <div className={cl.offer_bottom}>
                <Link to="/contact" className={cl.offer_contact}>
                    <span className={cl.offer_contact_copy}>Создадим успешный продукт.<small>Расскажите о проекте — отвечу лично.</small></span>
                    <span className={cl.offer_contact_action}>Связаться со мной <span aria-hidden="true">↗</span></span>
                </Link>
            </div>
        </section>
    );
}

function HeroFacts() {
    return (
        <div className={cl.hero_facts}>
            {HERO_FACTS.map(({ value, label }) => (
                <div key={label} className={cl.hero_fact}>
                    <div className={cl.hero_fact_value}>{value}</div>
                    <div className={cl.hero_fact_label}>{label}</div>
                </div>
            ))}
        </div>
    );
}

function HomeSkeleton() {
    return (
        <div className={cl.contrainer_center}>
            <div className={cl.skeleton_title} />
            <div className={cl.skeleton_subtitle} />
            <div className={cl.skeleton_facts}>
                <div className={cl.skeleton_fact} />
                <div className={cl.skeleton_fact} />
                <div className={cl.skeleton_fact} />
            </div>
        </div>
    );
}

function HomePage() {
    const desktopSwiperRef = useRef(null);
    const [titles, setTitles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showStackProjects, setShowStackProjects] = useState({});
    const [isBeginning, setIsBeginning] = useState(true);
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/project`);
            setTitles(response.data?.length ? response.data : fallbackProjects);
        } catch (error) {
            console.error('Ошибка при загрузке данных, показываю локальную копию:', error);
            setTitles(fallbackProjects);
        } finally {
            setLoading(false);
        }
    };

    const updateSlideState = (swiper) => {
        setIsBeginning(swiper.isBeginning);
        setActiveSlide(swiper.activeIndex);
        sessionStorage.setItem('homeSlide', swiper.activeIndex);
    };

    const restoreSlide = (swiper, storageKey) => {
        const saved = Number(sessionStorage.getItem(storageKey));
        if (Number.isInteger(saved) && saved > 0 && saved < swiper.slides.length) swiper.slideTo(saved, 0);
    };

    const handleCaseClick = () => {
        const swiper = desktopSwiperRef.current;
        if (!swiper) return;
        if (swiper.isEnd) {
            swiper.slideTo(0);
        } else {
            swiper.slideNext();
        }
    };

    const handleCaseClickPrev = () => {
        const swiper = desktopSwiperRef.current;
        if (!swiper) return;
        swiper.slidePrev();
    };

    if (loading) return <HomeSkeleton />;

    return (
        <>
            <Swiper
                direction="vertical"
                modules={[Scrollbar, A11y, Mousewheel]}
                mousewheel={true}
                spaceBetween={50}
                slidesPerView={1}
                onSwiper={(swiper) => {
                    restoreSlide(swiper, 'homeSlideMobile');
                }}
                onSlideChange={(swiper) => sessionStorage.setItem('homeSlideMobile', swiper.activeIndex)}
                className={cl.fullPageSwiper_mobile}
                noSwiping={true}
                noSwipingClass={cl.noSwipe}
            >
                <SwiperSlide>
                    <div className={cl.contrainer_center}>
                        <div className={`${cl.contrainer_center_up} ${cl.contrainer_center_text}`}>Vaytovich Dmitriy</div>
                        <div className={`${cl.contrainer_center_down} ${cl.contrainer_center_text}`}>Frontend разработчик</div>
                        <HeroFacts />
                        <LottieAnimation />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <OfferSlide projects={titles} />
                </SwiperSlide>
                <SwiperSlide>
                    <div className={`${cl.contrainer_center} ${cl.contrainer_center_title}`}>
                        <div className={`${cl.container_block} ${cl.noSwipe}`}>
                            {titles.map((item, index) => (
                                <Link key={index} to={`/page/${item.id}`} className={cl.link}>
                                    <div className={cl.block} style={{
                                        backgroundImage: (item.fullI || item.pcImg) ? `url(${item.fullI || item.pcImg})` : 'none',
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center top',
                                        backgroundRepeat: 'no-repeat',
                                    }}>
                                        <div className={cl.cont_block_text}>
                                            <div className={cl.block_text}>{item.title}</div>
                                            {item.type && <div className={cl.block_type}>{TYPE_LABELS[item.type]}</div>}
                                            <div className={cl.block_stack}>
                                                {item.stack.split(', ').map((tech, i) => (
                                                    <span key={i} className={cl.block_stack_tag}>{tech}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
            <Swiper
                modules={[Scrollbar, A11y, Mousewheel]}
                spaceBetween={50}
                slidesPerView={1}
                onSwiper={(swiper) => {
                    desktopSwiperRef.current = swiper;
                    restoreSlide(swiper, 'homeSlide');
                    updateSlideState(swiper);
                }}
                onSlideChange={(swiper) => updateSlideState(swiper)}
                className={cl.fullPageSwiper}
                mousewheel={true}
            >
                <SwiperSlide>
                    <div className={cl.contrainer_center}>
                        <div className={`${cl.contrainer_center_up} ${cl.contrainer_center_text}`}>Vaytovich Dmitriy</div>
                        <div className={`${cl.contrainer_center_down} ${cl.contrainer_center_text}`}>Frontend разработчик</div>
                        <HeroFacts />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <OfferSlide projects={titles} />
                </SwiperSlide>
                {titles.map((item, index) => (
                    <SwiperSlide key={index}>
                        <div className={`${cl.contrainer_center} ${cl.contrainer_center_title}`}>
                            <div className={`${cl.contrainer_center_up} ${cl.contrainer_center_text}`}>
                                {item.title}
                            </div>
                            {item.type && (
                                <div className={cl.project_type_badge}>
                                    {TYPE_LABELS[item.type]}
                                </div>
                            )}
                            {item.pcImg && (
                                <Link to={`/page/${item.id}`} className={cl.slide_preview}>
                                    <img src={item.pcImg} alt={item.title} loading="lazy" />
                                </Link>
                            )}
                            <div className={`${cl.button_viewProject} ${cl.contrainer_center_text}`}>
                                <Link to={`/page/${item.id}`}>
                                    <button
                                        onMouseEnter={() => setShowStackProjects((prev) => ({ ...prev, [index]: true }))}
                                        onMouseLeave={() => setShowStackProjects((prev) => ({ ...prev, [index]: false }))}
                                    >
                                        Подробнее
                                        <img src={item.miniI} alt="" />
                                    </button>
                                </Link>
                            </div>
                            <div className={showStackProjects[index] ? cl.button_viewProject_block_view : cl.button_viewProject_block}>
                                {item.stack.split(', ').map((tech, techIndex) => (
                                    <div key={techIndex} className={cl.button_viewProject_point}>
                                        {tech}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <button type="button" className={cl.arrowCase} onClick={handleCaseClick} aria-label={isBeginning ? 'К направлениям' : activeSlide === 1 ? 'К кейсам' : 'Следующий проект'}>
                <img src={Arrow} className={cl.case_arrow} alt="" />
                {isBeginning && <span className={cl.case_label}>Направления</span>}
            </button>
            {!isBeginning && (
                <button type="button" className={cl.arrowCasePrev} onClick={handleCaseClickPrev} aria-label="Предыдущий слайд">
                    <img src={Arrow} className={cl.case_arrowPrev} alt="" />
                </button>
            )}
        </>
    );
}

export default HomePage;
