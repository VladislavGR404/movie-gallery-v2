// Каталог разделов верхнего меню: у каждого раздела своя независимая лента категорий.
// Все категории всех разделов собираются в ОДНУ сквозную ленту:
// Мой Иви → Фильмы → Сериалы → Детям → ТВ → Шоу → Блогеры → (снова Мой Иви)
const CatalogData = {
    sections: [
        // 0: Мой Иви (общие рекомендации: фильмы, сериалы, хиты)
        {
            initialCategoryIndex: 2, // Стартуем на «Классика»
            categories: [
                {
                    title: 'В кинотеатрах',
                    description: 'Самые свежие премьеры большого экрана, которые только вышли в прокат и уже доступны для просмотра в высоком качестве с оригинальной звуковой дорожкой.',
                    posterTitleTop: 'Dune',
                    posterTitleMain: 'Part Two',
                    image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 sepia-[.25] brightness-90',
                    // Подсписок: конкретные фильмы раздела (открывается по клику на постер)
                    items: [
                        {
                            title: 'Дюна: Часть вторая',
                            description: 'Пол Атрейдес объединяется с фрименами Арракиса и начинает войну против тех, кто уничтожил его семью. Эпическая фантастика Дени Вильнёва по роману Фрэнка Герберта.',
                            posterTitleTop: 'Dune',
                            posterTitleMain: 'Part Two',
                            image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=800&q=80',
                            filter: 'contrast-125 sepia-[.25] brightness-90'
                        },
                        {
                            title: 'Оппенгеймер',
                            description: 'Биографическая драма Кристофера Нолана о физике Роберте Оппенгеймере и создании атомной бомбы в рамках Манхэттенского проекта.',
                            posterTitleTop: 'Oppen',
                            posterTitleMain: 'heimer',
                            image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80',
                            filter: 'contrast-120 sepia-[.15] brightness-90'
                        },
                        {
                            title: 'Барби',
                            description: 'Яркая комедия Греты Гервиг: Барби покидает идеальный Барбиленд и отправляется в реальный мир на поиски себя.',
                            posterTitleTop: '',
                            posterTitleMain: 'Barbie',
                            image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
                            filter: 'contrast-110 saturate-125 brightness-95'
                        },
                        {
                            title: 'Джокер',
                            description: 'Психологическая драма Тодда Филлипса о том, как одинокий комик Артур Флек превращается в символ хаоса для всего Готэма.',
                            posterTitleTop: '',
                            posterTitleMain: 'Joker',
                            image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80',
                            filter: 'contrast-125 grayscale-[.2] brightness-90'
                        },
                        {
                            title: 'Гладиатор II',
                            description: 'Продолжение исторической эпопеи Ридли Скотта: спустя годы в Рим возвращается Луций, и арена снова решает судьбу империи.',
                            posterTitleTop: 'Gladiator',
                            posterTitleMain: 'II',
                            image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=800&q=80',
                            filter: 'contrast-125 sepia-[.18] brightness-90'
                        },
                        {
                            title: 'Субстанция',
                            description: 'Боди-хоррор Коралии Фаржа о стареющей телезвезде, которая решается на загадочный препарат, обещающий вторую молодость.',
                            posterTitleTop: 'The',
                            posterTitleMain: 'Substance',
                            image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
                            filter: 'contrast-115 saturate-110 brightness-90'
                        }
                    ]
                },
                {
                    title: 'Новинки',
                    description: 'Главные кинопремьеры сезона, громкие эксклюзивные сериалы и долгожданные продолжения любимых историй, появившиеся в каталоге совсем недавно.',
                    posterTitleTop: 'Blade',
                    posterTitleMain: 'Runner 2049',
                    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 hue-rotate-15 brightness-90'
                },
                {
                    title: 'Классика',
                    description: 'Это культовый роман Марио Пьюзо (1969) и одноимённый фильм Фрэнсиса Форда Копполы (1972) о жизни и борьбе за власть нью-йоркского мафиозного клана Корлеоне в 1945–1955 годах.',
                    posterTitleTop: 'The',
                    posterTitleMain: 'Godfather',
                    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 sepia-[.18] brightness-90'
                },
                {
                    title: 'Топ',
                    description: 'Рейтинг лучших фильмов и сериалов по версии зрителей и кинокритиков: картины с высочайшими оценками, которые обязательно стоит посмотреть каждому.',
                    posterTitleTop: 'The Dark',
                    posterTitleMain: 'Knight',
                    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 grayscale-[.2] brightness-90'
                },
                {
                    title: 'Артхаус',
                    description: 'Авторское фестивальное кино из Канн, Венеции и Берлина — смелые визуальные эксперименты, глубокие драмы и нестандартный взгляд на мир.',
                    posterTitleTop: 'Grand',
                    posterTitleMain: 'Budapest',
                    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-115 saturate-110 brightness-90'
                }
            ]
        },
        // 1: Фильмы
        {
            initialCategoryIndex: 0,
            categories: [
                {
                    title: 'Боевики',
                    description: 'Динамичные блокбастеры, погони на пределе скорости, масштабные спецэффекты и герои, готовые бросить вызов любой опасности.',
                    posterTitleTop: 'Mad Max',
                    posterTitleMain: 'Fury Road',
                    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 sepia-[.2] brightness-90'
                },
                {
                    title: 'Фантастика',
                    description: 'Путешествия к далёким галактикам, киберпанк-мегаполисы будущего, параллельные вселенные и научные открытия за гранью воображения.',
                    posterTitleTop: 'Inter',
                    posterTitleMain: 'stellar',
                    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 brightness-90'
                },
                {
                    title: 'Триллеры',
                    description: 'Напряжённые психологические игры, запутанные расследования и неожиданные повороты сюжета, держащие в напряжении до последних титров.',
                    posterTitleTop: 'Shutter',
                    posterTitleMain: 'Island',
                    image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-130 grayscale-[.35] brightness-85'
                },
                {
                    title: 'Драмы',
                    description: 'Глубокие человеческие истории о выборе, любви, преодолении и судьбах, которые оставляют след в душе на долгие годы.',
                    posterTitleTop: 'Oppen',
                    posterTitleMain: 'heimer',
                    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-120 sepia-[.15] brightness-90'
                },
                {
                    title: 'Комедии',
                    description: 'Лёгкие и остроумные фильмы для отличного вечера: яркие характеры, искромётные диалоги и заряд хорошего настроения.',
                    posterTitleTop: 'Once Upon',
                    posterTitleMain: 'Hollywood',
                    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-110 saturate-125 brightness-95'
                }
            ]
        },
        // 2: Сериалы
        {
            initialCategoryIndex: 0,
            categories: [
                {
                    title: 'Зарубежные',
                    description: 'Культовые мировые многосерийные хиты с кинематографичным размахом, сложными персонажами и захватывающими сюжетными арками.',
                    posterTitleTop: 'True',
                    posterTitleMain: 'Detective',
                    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 sepia-[.2] brightness-85'
                },
                {
                    title: 'Русские',
                    description: 'Громкие отечественные сериалы последних лет: от остросюжетных криминальных драм до масштабных исторических саг.',
                    posterTitleTop: 'Метод',
                    posterTitleMain: 'Следствия',
                    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 grayscale-[.25] brightness-90'
                },
                {
                    title: 'Детективы',
                    description: 'Загадочные преступления, улики, скрытые мотивы и харизматичные сыщики, распутывающие самые безнадёжные дела.',
                    posterTitleTop: 'Sherlock',
                    posterTitleMain: 'Holmes',
                    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 hue-rotate-15 brightness-85'
                },
                {
                    title: 'Фэнтези',
                    description: 'Магические миры, древние пророчества, битвы королевств и эпические приключения на грани реальности и мифа.',
                    posterTitleTop: 'House of',
                    posterTitleMain: 'Dragon',
                    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 brightness-90'
                },
                {
                    title: 'Дорамы',
                    description: 'Популярные азиатские сериалы с эмоциональными историями, стильной эстетикой и неожиданными драматическими поворотами.',
                    posterTitleTop: 'Seoul',
                    posterTitleMain: 'Stories',
                    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-115 saturate-120 brightness-90'
                }
            ]
        },
        // 3: Детям
        {
            initialCategoryIndex: 0,
            categories: [
                {
                    title: 'Мультфильмы',
                    description: 'Красочные полнометражные анимационные приключения для всей семьи с добрым юмором и любимыми героями.',
                    posterTitleTop: 'Magic',
                    posterTitleMain: 'World',
                    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
                    filter: 'saturate-150 brightness-95'
                },
                {
                    title: 'Сказки',
                    description: 'Волшебные истории о чудесах, дружбе и смелости, которые переносят в мир сказочных королевств и добрых волшебников.',
                    posterTitleTop: 'Wonder',
                    posterTitleMain: 'Land',
                    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
                    filter: 'saturate-135 brightness-95'
                },
                {
                    title: 'Развивающие',
                    description: 'Познавательные мультсериалы и интерактивные выпуски, помогающие малышам открывать окружающий мир в игровой форме.',
                    posterTitleTop: 'Kids',
                    posterTitleMain: 'Discovery',
                    image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=800&q=80',
                    filter: 'saturate-130 brightness-95'
                },
                {
                    title: 'Семейное',
                    description: 'Добрые фильмы и анимация, которые одинаково интересно смотреть и детям, и родителям.',
                    posterTitleTop: 'Family',
                    posterTitleMain: 'Cinema',
                    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
                    filter: 'saturate-125 brightness-95'
                }
            ]
        },
        // 4: ТВ
        {
            initialCategoryIndex: 0,
            categories: [
                {
                    title: 'Федеральные',
                    description: 'Главные телеканалы страны в прямом эфире с возможностью паузы, перемотки и просмотра архива передач.',
                    posterTitleTop: 'Live',
                    posterTitleMain: 'Channel 1',
                    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-120 brightness-90'
                },
                {
                    title: 'Спорт',
                    description: 'Прямые трансляции футбольных матчей, хоккея, единоборств и главных мировых турниров в высоком разрешении.',
                    posterTitleTop: 'Match',
                    posterTitleMain: 'Arena',
                    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 saturate-115 brightness-90'
                },
                {
                    title: 'Киноканалы',
                    description: 'Круглосуточные тематические каналы с подборками лучших фильмов, культовых франшиз и сериальных марафонов.',
                    posterTitleTop: 'Cinema',
                    posterTitleMain: '24/7 HD',
                    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 brightness-90'
                },
                {
                    title: 'Наука',
                    description: 'Документальные каналы о космосе, природе, технологиях, истории цивилизаций и тайнах нашей планеты.',
                    posterTitleTop: 'Planet',
                    posterTitleMain: 'Science',
                    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-120 brightness-90'
                }
            ]
        },
        // 5: Шоу
        {
            initialCategoryIndex: 0,
            categories: [
                {
                    title: 'Стендап',
                    description: 'Сольные концерты лучших комиков, открытые микрофоны, импровизация и честный юмор без купюр.',
                    posterTitleTop: 'Stand Up',
                    posterTitleMain: 'Night',
                    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 sepia-[.15] brightness-90'
                },
                {
                    title: 'Реалити',
                    description: 'Экстремальные испытания на выживание, психологические игры и неожиданные союзы участников в борьбе за главный приз.',
                    posterTitleTop: 'Island',
                    posterTitleMain: 'Challenge',
                    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-120 saturate-115 brightness-90'
                },
                {
                    title: 'Музыкальные',
                    description: 'Вокальные баттлы, живые концерты, закулисье музыкальной индустрии и новые имена большой сцены.',
                    posterTitleTop: 'Sound',
                    posterTitleMain: 'Stage',
                    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 hue-rotate-15 brightness-90'
                },
                {
                    title: 'Кулинарные',
                    description: 'Битвы шеф-поваров, гастрономические путешествия и авторские рецепты со всего мира.',
                    posterTitleTop: 'Master',
                    posterTitleMain: 'Kitchen',
                    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-115 saturate-120 brightness-90'
                }
            ]
        },
        // 6: Блогеры
        {
            initialCategoryIndex: 0,
            categories: [
                {
                    title: 'Интервью',
                    description: 'Откровенные беседы с музыкантами, актёрами, режиссёрами и героями современной поп-культуры.',
                    posterTitleTop: 'Deep',
                    posterTitleMain: 'Talks',
                    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 grayscale-[.2] brightness-90'
                },
                {
                    title: 'Тревел',
                    description: 'Экспедиции в самые отдалённые уголки планеты, авторские маршруты и живые истории из путешествий.',
                    posterTitleTop: 'World',
                    posterTitleMain: 'Route',
                    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-115 saturate-115 brightness-90'
                },
                {
                    title: 'Технологии',
                    description: 'Обзоры главных гаджетов, искусственного интеллекта, электромобилей и трендов цифрового будущего.',
                    posterTitleTop: 'Future',
                    posterTitleMain: 'Tech Lab',
                    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-125 brightness-90'
                },
                {
                    title: 'Челленджи',
                    description: 'Масштабные эксперименты, командные соревнования и зрелищные проекты от популярных авторов.',
                    posterTitleTop: 'Creator',
                    posterTitleMain: 'Arena',
                    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
                    filter: 'contrast-120 saturate-120 brightness-90'
                }
            ]
        }
    ],

    // Производные структуры: сквозная лента категорий и границы разделов в ней
    rootCategories: [],
    sectionStarts: [],   // индекс первой категории каждого раздела в общей ленте
    sectionLengths: [],  // сколько категорий в каждом разделе

    init() {
        this.sections.forEach((section, sIdx) => {
            this.sectionStarts.push(this.rootCategories.length);
            this.sectionLengths.push(section.categories.length);
            section.categories.forEach(cat => this.rootCategories.push({ ...cat, sectionIdx: sIdx }));
        });
    }
};

CatalogData.init();
