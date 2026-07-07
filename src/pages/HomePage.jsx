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
    { value: 'Газпром нефть', label: 'текущее место работы' },
    { value: 'React · TS · Node.js', label: 'основной стек' },
];

const TYPE_LABELS = { pet: 'Пет-проект', test: 'Тестовое задание', real: 'Реальная задача' };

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
    const swiperRef = useRef(null);
    const [titles, setTitles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showStackProjects, setShowStackProjects] = useState({});
    const [isBeginning, setIsBeginning] = useState(true);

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
        sessionStorage.setItem('homeSlide', swiper.activeIndex);
    };

    const restoreSlide = (swiper) => {
        const saved = sessionStorage.getItem('homeSlide');
        if (saved && parseInt(saved) > 0) swiper.slideTo(parseInt(saved), 0);
    };

    const handleCaseClick = () => {
        const swiper = swiperRef.current;
        if (!swiper) return;
        if (swiper.isEnd) {
            swiper.slideTo(0);
        } else {
            swiper.slideNext();
        }
    };

    const handleCaseClickPrev = () => {
        const swiper = swiperRef.current;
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
                    swiperRef.current = swiper;
                    updateSlideState(swiper);
                    restoreSlide(swiper);
                }}
                onSlideChange={(swiper) => updateSlideState(swiper)}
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
                    swiperRef.current = swiper;
                    updateSlideState(swiper);
                    restoreSlide(swiper);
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
            <div className={cl.arrowCase} onClick={handleCaseClick}>
                <img src={Arrow} className={cl.case_arrow} alt="Arrow" />
                {isBeginning && <span className={cl.case_label}>Проекты</span>}
            </div>
            {!isBeginning && (
                <div className={cl.arrowCasePrev} onClick={handleCaseClickPrev}>
                    <img src={Arrow} className={cl.case_arrowPrev} alt="Arrow" />
                </div>
            )}
        </>
    );
}

export default HomePage;
