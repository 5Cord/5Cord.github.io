// Статическая копия данных проектов — используется, если API недоступен.
// Обновляется вручную: скопировать ответ GET /project сюда.
const fallbackProjects = [
    {
        "id": "1",
        "title": "Валютный график",
        "descriptrion": "Данный проект реализует функционал для отслеживания курсов валют, где пользователи могут выбрать одну из валют (доллар, евро или юань) и увидеть график изменения курса за определённый период времени. Проект использует API для получения данных и отображает график с помощью библиотеки ECharts 📊",
        "link": "https://testgazprom.netlify.app/",
        "linkPhone": "https://testgazprom.netlify.app/",
        "fullI": "https://i.ibb.co/qMgDPzSn/1.png",
        "miniI": "https://avatars.mds.yandex.net/get-altay/2960979/2a0000017457aa4287b67d88e74e5dc6791e/orig",
        "pcImg": "https://i.ibb.co/qMgDPzSn/1.png",
        "stack": "React, API, VITE, ECharts, Consta UI Kit",
        "type": "test"
    },
    {
        "id": "2",
        "title": "Sneakers store",
        "descriptrion": "Реализованный онлайн-магазин кроссовок, который предоставляет пользователям удобный и понятный интерфейс для покупки обуви. На сайте реализована корзина с товарами, вкладка с лайкнутыми товарами, поиск товара, динамическая загрузка данных",
        "link": "https://reactsneakerssite.netlify.app/",
        "linkPhone": "",
        "fullI": "",
        "miniI": "https://i.ibb.co/BH150zGn/Gemini-Generated-Image-ekzvniekzvniekzv.png",
        "pcImg": "https://i.ibb.co/twZK368b/React-Sneakers-1.png",
        "stack": "JS, EXPRESS, HTML, SCSS, React",
        "type": "pet"
    },
    {
        "id": "3",
        "title": "PDFLoader",
        "descriptrion": "PDFLoader — это удобный сервис, позволяющий сохранять веб-страницы в формате PDF. Подходит для последующей печати или архивации информации",
        "link": "https://pdfload.netlify.app",
        "linkPhone": "https://pdfload.netlify.app",
        "fullI": "",
        "miniI": "https://avatars.mds.yandex.net/get-altay/2960979/2a0000017457aa4287b67d88e74e5dc6791e/orig",
        "pcImg": "https://i.ibb.co/3m3VVYdM/Gaz-Prom-NTC-1.png",
        "stack": "React, API, VITE, ECharts, Consta UI Kit",
        "type": "test"
    },
    {
        "id": "4",
        "title": "Online store",
        "descriptrion": "Этот проект представляет собой веб-сайт, разработанный с использованием React и взаимодействующее с внешним REST API для получения и отображения данных. Основные функции включают динамическую загрузку данных, реализован динамический поиск и добавлением товара в корзину с последущием оформлением товара",
        "link": "https://www.pmv-shop.ru/index.php",
        "linkPhone": "https://www.pmv-shop.ru/index.php",
        "fullI": "",
        "miniI": "https://i.ibb.co/vvC7DGg0/logo-about.png",
        "pcImg": "https://i.ibb.co/pjRDLQ9t/pmw-Macbook-Pro-16-2110x1286.png",
        "stack": "PHP, JS, HTML, SCSS, MySQL, JQuery",
        "type": "real"
    },
    {
        "id": "5",
        "title": "Игра для Газпром НТЦ",
        "descriptrion": " Браузерная многопользовательская деловая игра по нефтегазовой тематике для корпоративных мероприятий (Газпромнефть). Команды участвуют в аукционе лицензионных\n  участков, проводят буровые работы и научные исследования, управляют бюджетом — всё в режиме реального времени. Администратор управляет игровыми сессиями, фазами и таймерами через отдельную панель.",
        "type": "real",
        "link": "http://155.212.142.21/",
        "linkPhone": "http://155.212.142.21/",
        "fullI": "https://i.ibb.co/W4W09p8G/1.png",
        "miniI": "https://avatars.mds.yandex.net/get-altay/2960979/2a0000017457aa4287b67d88e74e5dc6791e/orig",
        "pcImg": "https://i.ibb.co/W4W09p8G/1.png",
        "stack": "React, Vite, Zustand, WebSocket, CSS Modules, Node.js (Express 4), PostgreSQL,  REST API"
    }
];

export default fallbackProjects;
