/* ==========================================================================
   Book Store — Kengaytirilgan Kitoblar Bazasi (17 ta kitob) + Buyurtmalar ombori
   Ertaklar (3D), Dasturlash, Ingliz tili, Shaxsiy rivojlanish, O'zbek adabiyoti
   Muallif: No'monjon Alisherov
   ========================================================================== */

window.BookStore = window.BookStore || {};

window.BookStore.STORAGE_KEY = 'bs_books_v4';
window.BookStore.ORDERS_KEY = 'bs_orders_v1';

window.BookStore.defaultBooks = [
  {
    id: 'book-qizil-qalpoqcha',
    genre: 'folk',
    scene: 'redhood',
    price: 36000,
    year: '2025',
    pages: 96,
    palette: 'crimson',
    coverImage: '',
    title: {
      uz: 'Qizil qalpoqcha',
      en: 'Little Red Riding Hood',
      ru: 'Красная Шапочка'
    },
    author: {
      uz: 'Jahon va xalq ertagi (3D nashr)',
      en: 'Classic Folk Tale (3D Edition)',
      ru: 'Классическая сказка (3D издание)'
    },
    description: {
      uz: 'Mehribon Qizil qalpoqchaning buvisinikiga savatcha olib borishi, o‘rmondagi uchrashuv va ziyraklik haqidagi 3D rasmli sevimli ertak.',
      en: 'The beloved 3D illustrated fairy tale of kind-hearted Little Red Riding Hood, her forest journey to Grandmother’s house, and the triumph of cleverness.',
      ru: 'Любимая 3D-иллюстрированная сказка о доброй Красной Шапочке, её пути через лес к бабушке и победе смекалки.'
    },
    excerpt: {
      uz: 'Bir bor ekan, bir yo‘q ekan, chiroyli qishloqda hamma yaxshi ko‘radigan qizcha yashagan ekan. Buvijonisi unga qizil baxmaldan qalpoqcha tikib bergani uchun uni Qizil qalpoqcha deb atashar ekan...',
      en: 'Once upon a time, in a cozy village near the green woods, lived a sweet girl who always wore the red velvet hood her grandmother made for her...',
      ru: 'Жила-была в одной деревне маленькая девочка, которую все называли Красной Шапочкой за нарядную красную шапочку, подаренную бабушкой...'
    },
    screenshots: [
      {
        heading: { uz: '1-bet: O‘rmon yo‘liga chiqish', en: 'Page 1: Entering the Forest', ru: 'Стр. 1: Путь через лес' },
        text: {
          uz: 'Onasi Qizil qalpoqchaga issiq somsa va asal solingan savatchani berib, buvisidan xabar olib kelishni tayinladi. Quyoshli o‘rmon yo‘lakchasi gullarga burkangan edi.',
          en: 'Her mother packed a warm basket of treats for Grandmother. The sunlit forest path was lined with bright wildflowers and singing birds.',
          ru: 'Мама собрала для бабушки корзинку с угощениями. Солнечная лесная тропинка была усыпана цветами и наполнена пением птиц.'
        }
      },
      {
        heading: { uz: '2-bet: O‘rmondagi uchrashuv', en: 'Page 2: Meeting in the Woods', ru: 'Стр. 2: Встреча в лесу' },
        text: {
          uz: 'Qizcha kapalaklar ortidan qarab ketayotganida, daraxtlar orasidan ayyor bo‘ri chiqib keldi va qayerga ketayotganini so‘radi...',
          en: 'As she admired the butterflies along the trail, a sly wolf stepped out from behind the tall pines and asked where she was heading...',
          ru: 'Пока девочка любовалась бабочками, из-за высоких деревьев вышел хитрый волк и спросил, куда она держит путь...'
        }
      },
      {
        heading: { uz: '3-bet: Baxtli yakun va saboq', en: 'Page 3: Happy Ending & Lesson', ru: 'Стр. 3: Счастливый финал' },
        text: {
          uz: 'O‘rmonchilar o‘z vaqtida yetib kelib, Qizil qalpoqcha va buvisini qutqarib qolishdi. Shundan beri qizcha onasining o‘gitlariga doim quloq soladigan bo‘ldi.',
          en: 'The brave woodsmen arrived just in time to save both Grandmother and Little Red Riding Hood, and everyone celebrated safely together.',
          ru: 'Храбрые лесорубы вовремя пришли на помощь и спасли бабушку с Красной Шапочкой. С тех пор девочка всегда слушалась советов мамы.'
        }
      }
    ]
  },
  {
    id: 'book-sariq-dev',
    genre: 'folk',
    scene: 'yellowgiant',
    price: 46000,
    year: '2025',
    pages: 268,
    palette: 'gold',
    coverImage: '',
    title: {
      uz: 'Sariq devni minib',
      en: 'Riding the Yellow Giant',
      ru: 'Верхом на жёлтом диве'
    },
    author: {
      uz: 'Xudoyberdi To‘xtaboyev',
      en: 'Khudoyberdi Tokhtaboyev',
      ru: 'Худайберды Тухтабаев'
    },
    description: {
      uz: 'Sehrli qalpoqcha topib olgan Hoshimjonning qiziqarli va kulgili sarguzashtlari orqali bilim olish va mehnatsevarlikning qadrini ko‘rsatuvchi mashhur 3D nashr.',
      en: 'The hilarious and magical adventures of young Hoshimjon and his magic cap, proving that real knowledge beats any shortcut.',
      ru: 'Весёлые и поучительные приключения озорного Хошимжона с волшебной шапкой-невидимкой, открывающие ценность знаний и труда.'
    },
    excerpt: {
      uz: 'Hoshimjon sehrli qalpoqchani boshiga kiyishi bilanoq hamma ish o‘z-o‘zidan bitib ketadi deb o‘ylagan edi. Lekin bilimsiz hatto sehr ham yordam bermasligini tez orada tushunib yetdi...',
      en: 'Hoshimjon believed his magic cap would solve every problem without studying—until his wild adventures taught him the true power of learning...',
      ru: 'Хошимжон думал, что стоит надеть волшебную шапку — и все дела решатся сами собой. Но вскоре он понял, что без знаний даже волшебство бессильно...'
    },
    screenshots: [
      {
        heading: { uz: '1-bet: Sehrli qalpoqcha topilishi', en: 'Page 1: Finding the Magic Cap', ru: 'Стр. 1: Находка волшебной шапки' },
        text: {
          uz: 'Hoshimjon chordoqdan eski, lekin sirli qalpoqchani topib oldi. Uni boshiga kiyishi bilan ko‘zdan g‘oyib bo‘ldi va ajoyib sarguzasht boshlandi!',
          en: 'Hoshimjon discovered an ancient, glowing cap in the attic. The moment he put it on, he turned invisible and his grand adventure began!',
          ru: 'Хошимжон нашёл на чердаке старинную волшебную шапку. Стоило её надеть — он стал невидимым, и начались удивительные приключения!'
        }
      },
      {
        heading: { uz: '2-bet: Sariq dev ustida parvoz', en: 'Page 2: Riding the Yellow Giant', ru: 'Стр. 2: Полёт на жёлтом диве' },
        text: {
          uz: 'Sariq devni bo‘ysundirish va haqiqiy qahramon bo‘lish uchun kuchning o‘zi kamlik qilar, aql va topqirlik zarur edi.',
          en: 'Taming the Yellow Giant required more than magic—it demanded quick thinking, courage, and honesty.',
          ru: 'Чтобы укротить Жёлтого дива и стать настоящим героем, одной магии было мало — требовались ум и находчивость.'
        }
      },
      {
        heading: { uz: '3-bet: Bilim — eng katta sehr', en: 'Page 3: Knowledge is True Magic', ru: 'Стр. 3: Знания — главная магия' },
        text: {
          uz: 'Sarguzashtlar yakunida Hoshimjon maktabga qaytib, a’lo o‘qishga va o‘z mehnati bilan ulkan yutuqlarga erishishga ahd qildi.',
          en: 'At the end of his journey, Hoshimjon returned to school determined to master real knowledge and achieve greatness through hard work.',
          ru: 'В конце приключений Хошимжон вернулся в школу с твёрдым решением отлично учиться и добиваться успеха своим трудом.'
        }
      }
    ]
  },
  {
    id: 'book-zumrad-qimmat',
    genre: 'folk',
    scene: 'zumrad',
    price: 38000,
    year: '2025',
    pages: 128,
    palette: 'emerald',
    coverImage: '',
    title: {
      uz: 'Zumrad va Qimmat',
      en: 'Zumrad and Qimmat',
      ru: 'Зумрад и Киммат'
    },
    author: {
      uz: 'O‘zbek xalq ertagi',
      en: 'Uzbek Folk Tale',
      ru: 'Узбекская народная сказка'
    },
    description: {
      uz: 'Mehnatsevar va kamtarin Zumrad bilan erka Qimmatning sarguzashtlari orqali ezgulik, odob va halollik ulug‘lanadigan mashhur o‘zbek xalq ertagi.',
      en: 'A beloved Uzbek folk tale celebrating kindness, humility, and hard work through the contrasting journeys of Zumrad and Qimmat.',
      ru: 'Знаменитая узбекская народная сказка о трудолюбивой Зумрад и избалованной Киммат, прославляющая доброту и честность.'
    },
    excerpt: {
      uz: 'Bir bor ekan, bir yo‘q ekan, qadim zamonda bir chol bilan kampir yashagan ekan. Cholning Zumrad ismli aqlli, odobli va mehnatsevar qizi bor ekan...',
      en: 'Once upon a time, there lived an old man with his kind-hearted daughter Zumrad, who greeted every morning with warmth and diligence...',
      ru: 'Жили-были в давние времена старик со старухой. Была у старика добрая, умная и трудолюбивая дочь Зумрад...'
    },
    screenshots: [
      {
        heading: { uz: '1-bet: O‘rmondagi sehrli uycha', en: 'Page 1: The Forest Cottage', ru: 'Стр. 1: Лесной домик' },
        text: {
          uz: 'Zumrad qalin o‘rmon ichidan chiroyli uycha topdi. Sehrgar kampirning barcha yumushlarini mehr va chiroyli odob bilan bajardi.',
          en: 'Deep in the forest, Zumrad found a glowing cottage and helped the wise old woman with kindness and grace.',
          ru: 'В глубине леса Зумрад нашла уютный домик и с добротой помогла мудрой хозяйке по всем делам.'
        }
      },
      {
        heading: { uz: '2-bet: Zumrad sandiq sovg‘asi', en: 'Page 2: The Emerald Chest', ru: 'Стр. 2: Изумрудный сундук' },
        text: {
          uz: 'Kampir Zumradning halolligini mukofotlab, unga qimmatbaho javohirlarga to‘la kichkina, ammo nur sochuvchi sandiqchani hadya qildi.',
          en: 'Rewarding her humility, the old woman gifted Zumrad a radiant emerald chest filled with sparkling treasures.',
          ru: 'За скромность и честность хозяйка подарила Зумрад сияющий сундучок, полный драгоценностей.'
        }
      },
      {
        heading: { uz: '3-bet: Odob va ezgulik g‘alabasi', en: 'Page 3: Triumph of Kindness', ru: 'Стр. 3: Торжество доброты' },
        text: {
          uz: 'Ertak barchaga saboq beradi: kamtarlik, mehnatsevarlik va shirin so‘z insonni doimo baxtga yetaklaydi.',
          en: 'The tale reminds every reader that humility, kindness, and honest effort always bring true happiness.',
          ru: 'Сказка учит каждого читателя: скромность, трудолюбие и доброе слово всегда ведут к счастью.'
        }
      }
    ]
  },
  {
    id: 'book-python-pro',
    genre: 'programming',
    scene: 'python',
    price: 95000,
    year: '2025',
    pages: 420,
    palette: 'indigo',
    coverImage: '',
    title: {
      uz: 'Python dasturlash asoslari',
      en: 'Python Programming Mastery',
      ru: 'Основы программирования на Python'
    },
    author: {
      uz: 'Anvar Narzullayev · IT Akademiya',
      en: 'Anvar Narzullayev · IT Academy',
      ru: 'Анвар Нарзуллаев · IT Академия'
    },
    description: {
      uz: 'Noldan boshlab real loyihalar, Telegram botlar, veb-backend va sun’iy intellekt asoslarigacha o‘rgatuvchi eng tushunarli amaliy qo‘llanma.',
      en: 'A practical hands-on guide taking you from absolute beginner to building real projects, Telegram bots, web backends, and AI scripts.',
      ru: 'Понятное практическое руководство от самых основ до создания реальных проектов, Telegram-ботов, бэкенда и скриптов ИИ.'
    },
    excerpt: {
      uz: 'Python — dunyodagi eng ommabop va o‘rganishga qulay dasturlash tili. Ushbu kitobda har bir mavzu hayotiy misollar va amaliy mashqlar bilan tushuntirilgan...',
      en: 'Python is the world’s most versatile and beginner-friendly programming language. Every chapter includes real-world examples and coding challenges...',
      ru: 'Python — самый популярный и понятный язык программирования в мире. Каждая глава сопровождается живыми примерами и практическими заданиями...'
    },
    screenshots: [
      {
        heading: { uz: '1-bob: O‘zgaruvchilar va ro‘yxatlar', en: 'Ch. 1: Variables & Lists', ru: 'Гл. 1: Переменные и списки' },
        text: {
          uz: 'print("Salom, Python!") buyrug‘idan boshlab, ma’lumot turlari, for sikllari va funksiyalarni sodda misollarda o‘zlashtirasiz.',
          en: 'Starting from print("Hello, Python!"), master data types, loops, dictionaries, and clean functions with clear diagrams.',
          ru: 'Начиная с print("Привет, Python!"), вы легко освоите типы данных, циклы, словари и чистые функции.'
        }
      },
      {
        heading: { uz: '2-bob: OOP va Fayllar bilan ishlash', en: 'Ch. 2: OOP & File Handling', ru: 'Гл. 2: ООП и работа с файлами' },
        text: {
          uz: 'Klasslar, obyektlar, JSON/CSV ma’lumotlar bazasi bilan ishlash va xatoliklarni (try/except) professional darajada boshqarish.',
          en: 'Learn classes, objects, JSON/CSV data pipelines, and professional error handling techniques.',
          ru: 'Изучите классы, объекты, работу с JSON/CSV и профессиональную обработку исключений.'
        }
      },
      {
        heading: { uz: '3-bob: Real Loyiha — Telegram Bot', en: 'Ch. 3: Real Project — Telegram Bot', ru: 'Гл. 3: Реальный проект — Telegram-бот' },
        text: {
          uz: 'Kitob yakunida noldan to‘liq ishlaydigan kitob do‘koni Telegram botini yozib, serverga joylashtirishni o‘rganasiz.',
          en: 'At the end of the book, build and deploy a complete bookstore Telegram bot from scratch.',
          ru: 'В финале книги вы с нуля создадите и запустите на сервере полноценного Telegram-бота.'
        }
      }
    ]
  },
  {
    id: 'book-js-web',
    genre: 'programming',
    scene: 'javascript',
    price: 89000,
    year: '2025',
    pages: 384,
    palette: 'violet',
    coverImage: '',
    title: {
      uz: 'JavaScript va Web Dasturlash',
      en: 'Modern JavaScript & Web Dev',
      ru: 'JavaScript и Веб-разработка'
    },
    author: {
      uz: 'Samar Badriddinov · Web Studio',
      en: 'Samar Badriddinov · Web Studio',
      ru: 'Самар Бадриддинов · Web Studio'
    },
    description: {
      uz: 'HTML5, CSS3, ES6+ JavaScript, DOM, Fetch API va zamonaviy interaktiv veb-saytlar yaratish bo‘yicha to‘liq amaliy darslik.',
      en: 'A complete practical textbook covering HTML5, CSS3, ES6+ JavaScript, DOM manipulation, Fetch API, and building interactive web apps.',
      ru: 'Полный практический учебник по HTML5, CSS3, ES6+ JavaScript, DOM, Fetch API и созданию современных интерактивных сайтов.'
    },
    excerpt: {
      uz: 'Zamonaviy veb-saytlarning yuragi — JavaScript. Ushbu qo‘llanma sizga chiroyli, tezkor va responsiv veb-ilovalarni mustaqil yaratishni o‘rgatadi...',
      en: 'JavaScript is the engine of the modern web. This guide equips you to build fast, responsive, and interactive web applications independently...',
      ru: 'JavaScript — сердце современного веба. Это руководство научит вас самостоятельно создавать быстрые и адаптивные веб-приложения...'
    },
    screenshots: [
      {
        heading: { uz: '1-bet: ES6+ va DOM Boshqaruvi', en: 'Page 1: ES6+ & DOM Mastery', ru: 'Стр. 1: ES6+ и управление DOM' },
        text: {
          uz: 'Arrow funksiyalar, destructuring, event listenerlar va sahifa elementlarini dinamik jonlantirish sirlari.',
          en: 'Master arrow functions, destructuring, event listeners, and dynamic UI rendering.',
          ru: 'Стрелочные функции, деструктуризация, обработчики событий и динамическое обновление интерфейса.'
        }
      },
      {
        heading: { uz: '2-bet: Async/Await va API bilan ishlash', en: 'Page 2: Async/Await & APIs', ru: 'Стр. 2: Async/Await и работа с API' },
        text: {
          uz: 'Serverdan real vaqtda ma’lumot olish, localStorage bilan sinxronlash va zamonaviy ilova arxitekturasini qurish.',
          en: 'Fetch live data from servers, sync with localStorage, and structure clean frontend architectures.',
          ru: 'Получение данных с серверов в реальном времени, работа с localStorage и чистая архитектура.'
        }
      },
      {
        heading: { uz: '3-bet: Portfolio uchun 5 ta Loyiha', en: 'Page 3: 5 Portfolio Projects', ru: 'Стр. 3: 5 проектов в портфолио' },
        text: {
          uz: 'Onlayn do‘kon, ob-havo ilovasi, vazifalar menejeri va admin panel yaratish bo‘yicha bosqichma-bosqich kodlar.',
          en: 'Step-by-step source code for building an online store, weather app, task manager, and admin dashboard.',
          ru: 'Пошаговый код для создания интернет-магазина, приложения погоды, таск-менеджера и админ-панели.'
        }
      }
    ]
  },
  {
    id: 'book-algorithms',
    genre: 'programming',
    scene: 'algorithms',
    price: 98000,
    year: '2025',
    pages: 356,
    palette: 'ocean',
    coverImage: '',
    title: {
      uz: 'Algoritmlar va Ma’lumotlar Tuzilmasi',
      en: 'Algorithms & Data Structures',
      ru: 'Алгоритмы и структуры данных'
    },
    author: {
      uz: 'Aditya Bhargava (O‘zbekcha nashr)',
      en: 'Aditya Bhargava (Illustrated Guide)',
      ru: 'Адитья Бхаргава (Иллюстрированное издание)'
    },
    description: {
      uz: 'Murakkab algoritmlar, Big O, saralash, graflar va dinamik dasturlashni 3D sxemalar va rasmlar yordamida oson tushuntiruvchi mashhur kitob.',
      en: 'Master Big O notation, sorting, graphs, trees, and dynamic programming effortlessly through clear visual diagrams.',
      ru: 'Знаменитая книга, наглядно объясняющая Big O, сортировки, графы, деревья и динамическое программирование.'
    },
    excerpt: {
      uz: 'Yaxshi dasturchini kuchli muhandisdan ajratib turadigan asosiy bilim — bu algoritmik fikrlashdir...',
      en: 'Algorithmic thinking is the core skill that transforms a coder into a great software engineer...',
      ru: 'Алгоритмическое мышление — главный навык, который отличает сильного инженера-разработчика...'
    },
    screenshots: [
      {
        heading: { uz: '1-bet: Binar Qidiruv va Big O', en: 'Page 1: Binary Search & Big O', ru: 'Стр. 1: Бинарный поиск и Big O' },
        text: {
          uz: '1 milliard element ichidan kerakli ma’lumotni atigi 30 ta qadamda qanday topish mumkin? Vizual tahlil.',
          en: 'How can you find any item among 1 billion records in just 30 steps? Visual breakdown included.',
          ru: 'Как найти нужный элемент среди 1 миллиарда записей всего за 30 шагов? Наглядный разбор.'
        }
      },
      {
        heading: { uz: '2-bet: Graflar va Eng Qisqa Yo‘l', en: 'Page 2: Graphs & Shortest Path', ru: 'Стр. 2: Графы и кратчайший путь' },
        text: {
          uz: 'BFS va Deykstra algoritmlari yordamida navigatorlar qanday qilib eng tezkor marshrutni hisoblashini bilib oling.',
          en: 'Discover how GPS navigators calculate the fastest route using BFS and Dijkstra’s algorithm.',
          ru: 'Узнайте, как навигаторы вычисляют самый быстрый маршрут с помощью BFS и алгоритма Дейкстры.'
        }
      },
      {
        heading: { uz: '3-bet: IT Suhbat Masalalari', en: 'Page 3: Tech Interview Prep', ru: 'Стр. 3: Задачи для собеседований' },
        text: {
          uz: 'Google, Meta va yirik IT kompaniyalar suhbatlarida tushadigan 50 ta sara masala va ularning optimal yechimlari.',
          en: '50 curated technical interview problems from top tech companies with optimal step-by-step solutions.',
          ru: '50 лучших задач с технических собеседований в ведущие IT-компании с оптимальными решениями.'
        }
      }
    ]
  },
  {
    id: 'book-english-grammar',
    genre: 'english',
    scene: 'english',
    price: 64000,
    year: '2025',
    pages: 340,
    palette: 'ocean',
    coverImage: '',
    title: {
      uz: 'English Grammar in Practice (A1–B2)',
      en: 'English Grammar in Practice (A1–B2)',
      ru: 'Практическая грамматика английского (A1–B2)'
    },
    author: {
      uz: 'Cambridge & O‘zbekcha izohli nashr',
      en: 'Cambridge Style · Bilingual Guide',
      ru: 'Учебное пособие с понятными пояснениями'
    },
    description: {
      uz: 'Ingliz tili grammatikasini noldan B2 darajagacha o‘zbek tilidagi sodda tushuntirishlar, jadvallar va 1000+ mashqlar bilan o‘rgatuvchi kitob.',
      en: 'Master English grammar from A1 to B2 with crystal-clear explanations, visual tables, and over 1,000 practical exercises.',
      ru: 'Освойте грамматику английского языка от A1 до B2 с наглядными таблицами и более чем 1000 практических упражнений.'
    },
    excerpt: {
      uz: 'Ingliz tilida ravon gapirish uchun 12 ta zamonni yodlash emas, ularni real vaziyatlarda qanday qo‘llashni tushunish muhim...',
      en: 'Fluent English comes not from memorizing dry rules, but from understanding how tenses work in everyday conversation...',
      ru: 'Свободный английский приходит не от зубрёжки правил, а от понимания их применения в живой речи...'
    },
    screenshots: [
      {
        heading: { uz: '1-bet: Zamonlar (Tenses) 3D Jadvali', en: 'Page 1: Visual Tenses Map', ru: 'Стр. 1: Наглядная карта времён' },
        text: {
          uz: 'Present, Past va Future zamonlarining barcha nozik farqlari bir sahifada rangli sxemalar orqali ko‘rsatilgan.',
          en: 'All key nuances of Present, Past, and Future tenses illustrated clearly on a single visual map.',
          ru: 'Все тонкости времён Present, Past и Future наглядно показаны на одной цветной схеме.'
        }
      },
      {
        heading: { uz: '2-bet: Kundalik Dialoglar va Ibora', en: 'Page 2: Daily Dialogues', ru: 'Стр. 2: Повседневные диалоги' },
        text: {
          uz: 'Sayohat, ish suhbati va kundalik muloqotda eng ko‘p ishlatiladigan 300 ta tayyor inglizcha ibora.',
          en: '300 essential everyday English expressions for travel, job interviews, and natural conversations.',
          ru: '300 самых полезных английских фраз для путешествий, собеседований и живого общения.'
        }
      },
      {
        heading: { uz: '3-bet: Testlar va Javoblar Kaliti', en: 'Page 3: Practice Tests & Keys', ru: 'Стр. 3: Тесты и ключи ответов' },
        text: {
          uz: 'Har bir mavzudan so‘ng bilimingizni mustahkamlash uchun darajali testlar va batafsil tahlil.',
          en: 'Self-check quizzes with detailed explanations at the end of every unit.',
          ru: 'Проверочные тесты с подробным разбором ответов после каждого раздела.'
        }
      }
    ]
  },
  {
    id: 'book-ielts-master',
    genre: 'english',
    scene: 'ielts',
    price: 82000,
    year: '2025',
    pages: 312,
    palette: 'indigo',
    coverImage: '',
    title: {
      uz: 'IELTS 8.0+ Mukammal Qo‘llanma',
      en: 'IELTS 8.0+ Complete Band Guide',
      ru: 'IELTS 8.0+ Полное руководство'
    },
    author: {
      uz: 'Oxford Prep · IELTS Ekspertlari',
      en: 'Oxford Prep · IELTS Experts',
      ru: 'Oxford Prep · Эксперты IELTS'
    },
    description: {
      uz: 'IELTS imtihonining barcha 4 bo‘limi (Listening, Reading, Writing, Speaking) bo‘yicha yuqori ball olish strategiyalari va tayyor shablonlar.',
      en: 'Proven Band 8.0+ strategies, high-scoring essay templates, and speaking frameworks for all four IELTS sections.',
      ru: 'Проверенные стратегии на Band 8.0+, шаблоны эссе и приёмы для всех четырёх секций экзамена IELTS.'
    },
    excerpt: {
      uz: 'Writing Task 2 da yuqori ball olishning siri — murakkab so‘zlarni ko‘r-ko‘rona ishlatish emas, balki mantiqiy tuzilma va aniq dalillardir...',
      en: 'The secret to a high Writing Task 2 score is clear coherence, well-developed arguments, and natural academic vocabulary...',
      ru: 'Секрет высокого балла в Writing Task 2 — чёткая структура, сильные аргументы и естественная академическая лексика...'
    },
    screenshots: [
      {
        heading: { uz: '1-bet: Reading va Vaqt Boshqaruvi', en: 'Page 1: Reading Time Mastery', ru: 'Стр. 1: Тайм-менеджмент в Reading' },
        text: {
          uz: 'True/False/Not Given va Matching Headings savollarini 60 daqiqa ichida xatosiz yechish texnikalari.',
          en: 'Step-by-step techniques to ace True/False/Not Given and Matching Headings within 60 minutes.',
          ru: 'Пошаговые техники безошибочного решения True/False/Not Given и Matching Headings за 60 минут.'
        }
      },
      {
        heading: { uz: '2-bet: Writing Task 1 & 2 Namunalari', en: 'Page 2: Band 8.5 Essay Samples', ru: 'Стр. 2: Примеры эссе на 8.5' },
        text: {
          uz: 'Imtihon oluvchilar tomonidan 8.5 ball bilan baholangan 25 ta insho va ularning izohli tahlili.',
          en: '25 authentic Band 8.5 essays with examiner commentary highlighting key scoring features.',
          ru: '25 образцовых эссе уровня Band 8.5 с комментариями экзаменаторов.'
        }
      },
      {
        heading: { uz: '3-bet: Speaking Part 1–3 Sirlari', en: 'Page 3: Speaking Confidence', ru: 'Стр. 3: Секреты Speaking' },
        text: {
          uz: 'Eng ko‘p tushadigan 100 ta Speaking mavzusi, tabiiy idiomalar va hayajonni yengish usullari.',
          en: 'Top 100 Speaking topics, natural idioms, and practical methods to speak fluently with confidence.',
          ru: 'Топ-100 тем для Speaking, естественные идиомы и приёмы уверенной речи.'
        }
      }
    ]
  },
  {
    id: 'book-selfdev-habits',
    genre: 'selfdev',
    scene: 'selfdev',
    price: 58000,
    year: '2025',
    pages: 288,
    palette: 'emerald',
    coverImage: '',
    title: {
      uz: 'Atom odatlar va Vaqtni boshqarish',
      en: 'Atomic Habits & Time Mastery',
      ru: 'Атомные привычки и управление временем'
    },
    author: {
      uz: 'Jeyms Klir (Ilhomlantiruvchi nashr)',
      en: 'James Clear (Inspired Edition)',
      ru: 'Джеймс Клир (Вдохновляющее издание)'
    },
    description: {
      uz: 'Har kuni bor-yo‘g‘i 1% yaxshilanish orqali hayotda ulkan natijalarga erishish, zararli odatlardan qutulish va intizom qurish bo‘yicha jahon bestselleri.',
      en: 'Discover how tiny 1% daily improvements compound into extraordinary results, stronger focus, and lasting discipline.',
      ru: 'Мировой бестселлер о том, как ежедневные улучшения всего на 1% приводят к выдающимся результатам и железной дисциплине.'
    },
    excerpt: {
      uz: 'Katta natijalar bir kunda sodir bo‘lmaydi — ular har kuni takrorlanadigan kichik, ammo to‘g‘ri odatlarning mevasidir...',
      en: 'Extraordinary results don’t happen overnight—they are the compound interest of small, consistent daily habits...',
      ru: 'Большие победы не случаются за один день — они являются результатом маленьких, но регулярных правильных привычек...'
    },
    screenshots: [
      {
        heading: { uz: '1-bet: 1% Qoidasi Kuchi', en: 'Page 1: Power of 1% Daily', ru: 'Стр. 1: Сила правила 1%' },
        text: {
          uz: 'Har kuni atigi 1% o‘sish bir yil ichida sizni 37 barobar kuchliroq qiladi. Grafik va amaliy reja.',
          en: 'Improving by just 1% each day makes you 37 times better in a single year. Includes action charts.',
          ru: 'Улучшаясь всего на 1% каждый день, за год вы станете в 37 раз эффективнее.'
        }
      },
      {
        heading: { uz: '2-bet: 2 Daqiqa Qoidasi', en: 'Page 2: The 2-Minute Rule', ru: 'Стр. 2: Правило двух минут' },
        text: {
          uz: 'Dangasalikni yengish va har qanday yangi foydali odatni (kitob o‘qish, sport, dasturlash) oson boshlash usuli.',
          en: 'Beat procrastination and start any positive habit—reading, coding, or fitness—in under two minutes.',
          ru: 'Как победить прокрастинацию и легко начать любую полезную привычку за две минуты.'
        }
      },
      {
        heading: { uz: '3-bet: Shaxsiy Haftalik Treker', en: 'Page 3: Weekly Habit Tracker', ru: 'Стр. 3: Трекер привычек' },
        text: {
          uz: 'Maqsadlaringizni kuzatib borish va kuningizni samarali rejalashtirish uchun tayyor amaliy jadval.',
          en: 'Ready-to-use practical framework for tracking daily goals and protecting deep focus time.',
          ru: 'Готовая практическая система для отслеживания целей и планирования продуктивного дня.'
        }
      }
    ]
  },
  {
    id: 'book-uch-ogayni',
    genre: 'folk',
    scene: 'brothers',
    price: 42000,
    year: '2024',
    pages: 164,
    palette: 'indigo',
    coverImage: '',
    title: {
      uz: 'Uch og‘ayni botirlar',
      en: 'Three Brave Brothers',
      ru: 'Три брата-богатыря'
    },
    author: {
      uz: 'O‘zbek xalq ertagi',
      en: 'Uzbek Folk Tale',
      ru: 'Узбекская народная сказка'
    },
    description: {
      uz: 'Otasining nasihatiga amal qilib, aql-zakovat, jasorat va birlik bilan barcha sinovlardan o‘tgan uch og‘ayni botirning hayajonli qissasi.',
      en: 'The inspiring adventure of three brave brothers who follow their father’s wisdom and overcome every trial through courage and unity.',
      ru: 'Увлекательная сказка о трёх братьях-богатырях, которые благодаря отцовскому наказу, мудрости и единству преодолевают все испытания.'
    },
    excerpt: {
      uz: 'Qadim o‘tgan zamonda bir donishmand ota uch o‘g‘lini yoniga chaqirib, ularga uchta oltin nasihat qoldiribdi: to‘g‘ri bo‘ling, qo‘rqmang va bir-biringizga suyanchiq bo‘ling...',
      en: 'Long ago, a wise father gathered his three sons and gave them three golden counsels: speak truth, fear nothing, and stand united...',
      ru: 'В давние времена мудрый отец позвал трёх сыновей и оставил им три золотых наставления: будьте честны, не бойтесь и держитесь вместе...'
    }
  },
  {
    id: 'book-suhrob-rustam',
    genre: 'folk',
    scene: 'rustam',
    price: 49000,
    year: '2024',
    pages: 210,
    palette: 'crimson',
    coverImage: '',
    title: {
      uz: 'Suhrob va Rustam',
      en: 'Suhrob and Rustam',
      ru: 'Сухроб и Рустам'
    },
    author: {
      uz: 'Sharq xalq dostoni',
      en: 'Eastern Heroic Epic',
      ru: 'Восточный народный эпос'
    },
    description: {
      uz: 'Mardlik, pahlavonlik va taqdir sinovlarini aks ettiruvchi, xalq og‘zaki ijodida chuqur iz qoldirgan ulug‘ epik doston.',
      en: 'A monumental heroic epic depicting valor, chivalry, and the dramatic twists of fate in Eastern oral tradition.',
      ru: 'Величественный героический эпос о мужестве, богатырской доблести и суровых испытаниях судьбы.'
    },
    excerpt: {
      uz: 'Bahodirlik dovrug‘i yetti iqlimga yoyilgan Rustami doston va yosh, kuch-quvvatga to‘la Suhrob maydonda yuzma-yuz kelganlarida...',
      en: 'When the legendary hero Rustam stood face to face with the young and fearless Suhrob on the battlefield...',
      ru: 'Когда прославленный богатырь Рустам и юный, полный сил Сухроб сошлись на поле боя...'
    }
  },
  {
    id: 'book-ur-toqmoq',
    genre: 'folk',
    scene: 'mallet',
    price: 35000,
    year: '2024',
    pages: 112,
    palette: 'gold',
    coverImage: '',
    title: {
      uz: 'Ur, to‘qmoq!',
      en: 'Strike, Little Mallet!',
      ru: 'Бей, дубинка!'
    },
    author: {
      uz: 'O‘zbek xalq ertagi',
      en: 'Uzbek Folk Tale',
      ru: 'Узбекская народная сказка'
    },
    description: {
      uz: 'Sodda va halol cholning sehrli sovg‘alari hamda ochko‘z boy ustidan adolat qozonishi haqidagi hazil-mutoyibaga boy xalq ertagi.',
      en: 'A witty and lively Uzbek folk tale about an honest old man, his magical gifts, and how justice prevails over greed.',
      ru: 'Остроумная народная сказка о простодушном старике, волшебных дарах и торжестве справедливости над жадностью.'
    },
    excerpt: {
      uz: 'Kambag‘al chol bir kuni daryo bo‘yida turnani qutqarib qolibdi. Turna unga "Ochil, dasturxon!" va "Ur, to‘qmoq!" hadyalarini beribdi...',
      en: 'One day, a kind old man rescued a crane by the riverside and received magical treasures in gratitude...',
      ru: 'Однажды бедный старик спас журавля на берегу реки и получил в благодарность волшебные дары...'
    }
  },
  {
    id: 'book-otkan-kunlar',
    genre: 'classic',
    scene: 'samarkand',
    price: 68000,
    year: '2024',
    pages: 416,
    palette: 'ocean',
    coverImage: '',
    title: {
      uz: 'O‘tkan kunlar',
      en: 'Bygone Days',
      ru: 'Минувшие дни'
    },
    author: {
      uz: 'Abdulla Qodiriy',
      en: 'Abdulla Qodiriy',
      ru: 'Абдулла Кадыри'
    },
    description: {
      uz: 'O‘zbek romanchiligining ilk durdonasi. Otabek va Kumushbibining pok muhabbati fonida XIX asr Turkiston hayoti mahorat bilan tasvirlangan.',
      en: 'The foundational masterpiece of Uzbek novels, portraying the pure love of Otabek and Kumush against 19th-century Turkestan.',
      ru: 'Первый шедевр узбекского романа. На фоне чистой любви Отабека и Кумуш раскрыта жизнь Туркестана XIX века.'
    },
    excerpt: {
      uz: '1264-inchi hijriy, dalv oyining o‘n yettinchisi, qishki kunlarning biri... Marg‘ilonning eng go‘zal bog‘larida tarixiy muhabbat qissasi boshlanar edi.',
      en: 'On the seventeenth day of the winter month of Dalv, a story of unforgettable devotion began in Margilan...',
      ru: 'Семнадцатого числа месяца дальв 1264 года хиджры в Маргилане зарождалась великая история любви...'
    }
  },
  {
    id: 'book-mehrobdan-chayon',
    genre: 'classic',
    scene: 'samarkand',
    price: 59000,
    year: '2024',
    pages: 320,
    palette: 'violet',
    coverImage: '',
    title: {
      uz: 'Mehrobdan chayon',
      en: 'Scorpion from the Altar',
      ru: 'Скорпион из алтаря'
    },
    author: {
      uz: 'Abdulla Qodiriy',
      en: 'Abdulla Qodiriy',
      ru: 'Абдулла Кадыри'
    },
    description: {
      uz: 'Anvar va Ra’noning sadoqatli sevgisi, ilm-ma’rifatga intilishi hamda adolatsizlikka qarshi matonati haqida tarixiy roman.',
      en: 'A compelling historical novel about Anvar and Rano’s steadfast love, pursuit of enlightenment, and courage.',
      ru: 'Глубокий исторический роман о преданной любви Анвара и Рано, стремлении к просвещению и стойкости.'
    },
    excerpt: {
      uz: 'Qo‘qon xonligi saroyidagi murakkab muhitda ham Anvar o‘z vijdonini, Ra’no esa o‘z pok qalbini asrab qolishga ahd qilgan edi...',
      en: 'Even amidst the intrigues of the Kokand court, Anvar remained true to his conscience and Rano guarded her devotion...',
      ru: 'Даже в сложной атмосфере дворца Кокандского ханства Анвар сохранил чистоту совести, а Рано проявила верность...'
    }
  },
  {
    id: 'book-xamsa-navoiy',
    genre: 'poetry',
    scene: 'poetry',
    price: 85000,
    year: '2024',
    pages: 480,
    palette: 'gold',
    coverImage: '',
    title: {
      uz: 'Xamsa: Farhod va Shirin',
      en: 'Khamsa: Farhod and Shirin',
      ru: 'Хамса: Фархад и Ширин'
    },
    author: {
      uz: 'Alisher Navoiy',
      en: 'Alisher Navoiy',
      ru: 'Алишер Навои'
    },
    description: {
      uz: 'Buyuk mutafakkir Alisher Navoiyning mashhur "Xamsa" asaridan o‘rin olgan, komil inson va fidoyilikni tarannum etuvchi doston.',
      en: 'A timeless poetic epic from Alisher Navoiy’s monumental Khamsa, celebrating human nobility and selfless love.',
      ru: 'Бессмертная поэма из великого цикла «Хамса» Алишера Навои, воспевающая благородство и возвышенную любовь.'
    },
    excerpt: {
      uz: 'Bihamdilloh ki, yor o‘ldi saodat, / Qalamga tushti ishq ichra ibodat...',
      en: 'With steadfast will that carved through granite mountains, Farhod’s legend continues to illuminate generations...',
      ru: 'Несокрушимая воля Фархада и чистота сердца Ширин веками вдохновляют читателей всего мира...'
    }
  },
  {
    id: 'book-yulduzli-tunlar',
    genre: 'historical',
    scene: 'stars',
    price: 74000,
    year: '2024',
    pages: 512,
    palette: 'indigo',
    coverImage: '',
    title: {
      uz: 'Yulduzli tunlar',
      en: 'Starry Nights',
      ru: 'Звёздные ночи'
    },
    author: {
      uz: 'Pirimqul Qodirov',
      en: 'Pirimqul Qodirov',
      ru: 'Пиримкул Кадыров'
    },
    description: {
      uz: 'Buyuk shoir va davlat arbobi Zahiriddin Muhammad Boburning murakkab hayot yo‘li va Vatan sog‘inchi haqidagi tarixiy roman.',
      en: 'An acclaimed historical novel chronicling the dramatic life and literary legacy of Zahiriddin Muhammad Babur.',
      ru: 'Знаменитый исторический роман о судьбе великого поэта и полководца Захириддина Мухаммада Бабура.'
    },
    excerpt: {
      uz: 'Andijonning moviy osmoni ostida o‘tgan bolalik xotiralari Bobur yuragida umrbod yulduzdek porlab turdi...',
      en: 'Memories of childhood beneath the clear skies of Andijan shone like stars in Babur’s heart forever...',
      ru: 'Воспоминания о детстве под ясным небом Андижана навсегда остались путеводными звёздами в сердце Бабура...'
    }
  },
  {
    id: 'book-dunyoning-ishlari',
    genre: 'modern',
    scene: 'mother',
    price: 52000,
    year: '2024',
    pages: 296,
    palette: 'emerald',
    coverImage: '',
    title: {
      uz: 'Dunyoning ishlari',
      en: 'Affairs of the World',
      ru: 'Дела земные'
    },
    author: {
      uz: 'O‘tkir Hoshimov',
      en: 'Otkir Hoshimov',
      ru: 'Уткир Хашимов'
    },
    description: {
      uz: 'Ona mehri, bolalik xotiralari va insoniy qadriyatlar haqida yurakni larzaga soluvchi samimiy hikoyalar to‘plami.',
      en: 'A deeply moving collection of stories celebrating a mother’s unconditional love and timeless human values.',
      ru: 'Проникновенная повесть в новеллах о безграничной материнской любви и светлых воспоминаниях детства.'
    },
    excerpt: {
      uz: 'Dunyoda hech bir chegarani bilmaydigan, hech qachon so‘nmaydigan bir mehr bor — bu onaning farzandiga bo‘lgan mehridir...',
      en: 'There is one love in this world that knows no boundaries and never fades—the quiet, boundless devotion of a mother...',
      ru: 'В этом мире есть одна любовь, не знающая границ и не угасающая с годами — материнская любовь...'
    }
  }
];

window.BookStore.loadBooks = function () {
  try {
    const raw = localStorage.getItem(window.BookStore.STORAGE_KEY);
    if (!raw) {
      window.BookStore.saveBooks(window.BookStore.defaultBooks);
      return JSON.parse(JSON.stringify(window.BookStore.defaultBooks));
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return JSON.parse(JSON.stringify(window.BookStore.defaultBooks));
  } catch (e) {
    return JSON.parse(JSON.stringify(window.BookStore.defaultBooks));
  }
};

window.BookStore.saveBooks = function (books) {
  try {
    localStorage.setItem(window.BookStore.STORAGE_KEY, JSON.stringify(books));
  } catch (e) {
    console.warn('localStorage saqlashda xatolik:', e);
  }
};

window.BookStore.resetBooks = function () {
  const copy = JSON.parse(JSON.stringify(window.BookStore.defaultBooks));
  window.BookStore.saveBooks(copy);
  return copy;
};

/* ==========================================================================
   BUYURTMALAR (ORDERS) OMBORI — Admin panelga yetib boradi
   ========================================================================== */
window.BookStore.loadOrders = function () {
  try {
    const raw = localStorage.getItem(window.BookStore.ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
};

window.BookStore.saveOrders = function (orders) {
  try {
    localStorage.setItem(window.BookStore.ORDERS_KEY, JSON.stringify(orders));
  } catch (e) {
    console.warn('Orders saqlashda xatolik:', e);
  }
};

window.BookStore.addOrder = function (orderData) {
  const orders = window.BookStore.loadOrders();
  const newOrder = {
    id: 'ORD-' + Date.now().toString().slice(-6),
    createdAt: new Date().toLocaleString(),
    status: 'new',
    firstName: orderData.firstName,
    lastName: orderData.lastName,
    phone: orderData.phone,
    gmail: orderData.gmail || '',
    items: orderData.items || [],
    total: orderData.total || 0
  };
  orders.unshift(newOrder);
  window.BookStore.saveOrders(orders);
  return newOrder;
};
