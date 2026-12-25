import type { Post } from './types'

export const fastBackendArchitecture: Post = {
  slug: 'fast-backend-architecture',
  date: '2026-12-25',
  text: {
    ru: {
      tag: 'Node.js',
      title: 'Почему быстрый бэкенд начинается с архитектуры',
      excerpt: 'О базовых решениях, которые делают проект готовым к росту: база данных, индексы, кеш, очереди и измерения вместо догадок.',
      intro: [
        'Когда сайт начинает тормозить, первым делом хочется купить сервер мощнее или переписать всё на другом языке. Чаще причина в другом: в том, как приложение хранит данные и сколько лишней работы делает на каждый запрос.',
        'Вот решения, которые стоит принять в начале проекта. Они недорогие, пока кода мало, и дорогие, когда им уже пользуются клиенты.',
      ],
      sections: [
        {
          heading: 'Разделите ответственность',
          paragraphs: [
            'Удобное правило: обработчик запроса только принимает данные и отдаёт ответ, бизнес-логика живёт отдельно, работа с базой — тоже отдельно. Тогда правило расчёта скидки можно изменить в одном месте и проверить тестом без запуска всего сервера.',
            'Начинать с микросервисов при этом не нужно. Одно приложение с понятными модулями проще разрабатывать и обслуживать, а выделить модуль в отдельный сервис можно, когда для этого появится причина.',
          ],
        },
        {
          heading: 'Продумайте базу данных',
          paragraphs: ['Медленная страница часто означает медленный запрос к базе. На старте проверьте три вещи:'],
          list: [
            'индексы есть на полях, по которым вы ищете, сортируете и связываете таблицы;',
            'список не делает отдельный запрос для каждой строки. Это известная проблема N+1: 50 заказов превращаются в 51 запрос;',
            'большие списки отдаются страницами, а не целиком.',
          ],
        },
        {
          heading: 'Не блокируйте Node.js',
          paragraphs: [
            'Node.js выполняет ваш JavaScript в одном основном потоке. Пока он ждёт ответа базы, он спокойно обслуживает других. Но если в обработчике запроса считать тяжёлый отчёт или сжимать большое изображение, ждать будут все пользователи сразу.',
            'Тяжёлые вычисления выносите в отдельный процесс или рабочий поток, а независимые запросы к внешним сервисам отправляйте одновременно, а не по очереди.',
          ],
        },
        {
          heading: 'Отложите то, чего клиент не ждёт',
          paragraphs: ['После оформления заказа человеку нужно увидеть «Заказ принят». Письмо, уведомление менеджеру и запись в CRM могут выполниться через секунду. Поставьте их в очередь: ответ станет быстрее, а если почтовый сервис временно недоступен, задача повторится и заказ не потеряется.'],
        },
        {
          heading: 'Кешируйте осознанно',
          paragraphs: ['Кеш хорош для данных, которые читают часто, а меняют редко: каталог, категории, настройки. До его включения решите, когда данные устареют и кто их обновит. И не прячьте за кешем плохой запрос: сначала исправьте запрос.'],
        },
        {
          heading: 'Измеряйте, а не угадывайте',
          paragraphs: ['Записывайте время ответа и медленные запросы с первого дня. Смотрите не только на среднее время, но и на самые медленные 5% ответов: именно их замечают клиенты. Перед оптимизацией запишите цифру «до», иначе не узнаете, помогло ли изменение.'],
        },
        {
          heading: 'Чек-лист для старта',
          list: ['модули с понятными границами;', 'индексы и постраничная выдача;', 'никаких тяжёлых вычислений в обработчике запроса;', 'очередь для писем и интеграций;', 'таймауты для всех внешних сервисов;', 'логи, время ответа и список медленных запросов.'],
        },
      ],
    },
    kk: {
      tag: 'Node.js',
      title: 'Жылдам бэкенд неге архитектурадан басталады',
      excerpt: 'Жобаны өсуге дайын ететін негізгі шешімдер туралы: деректер базасы, индекстер, кэш, кезектер және болжамның орнына өлшеу.',
      intro: [
        'Сайт баяулай бастағанда, бірінші кезекте қуаттырақ сервер сатып алғың немесе бәрін басқа тілде қайта жазғың келеді. Көбіне себеп басқада: қосымшаның деректерді қалай сақтайтынында және әр сұрауға қанша артық жұмыс жасайтынында.',
        'Жобаның басында қабылдаған жөн шешімдер мыналар. Код аз кезде олар арзан, ал клиенттер қолдана бастағанда қымбатқа түседі.',
      ],
      sections: [
        {
          heading: 'Жауапкершілікті бөліңіз',
          paragraphs: [
            'Ыңғайлы ереже: сұрау өңдегіші тек деректерді қабылдап, жауап қайтарады, бизнес-логика бөлек, базамен жұмыс та бөлек тұрады. Сонда жеңілдікті есептеу ережесін бір жерден өзгертіп, бүкіл серверді іске қоспай-ақ тестпен тексеруге болады.',
            'Бұл үшін микросервистерден бастаудың қажеті жоқ. Модульдері түсінікті бір қосымшаны әзірлеу де, қолдау да оңай, ал себеп пайда болғанда модульді бөлек сервиске шығаруға болады.',
          ],
        },
        {
          heading: 'Деректер базасын ойластырыңыз',
          paragraphs: ['Баяу бет көбіне базаға баяу сұрауды білдіреді. Бастапқыда үш нәрсені тексеріңіз:'],
          list: [
            'іздейтін, сұрыптайтын және кестелерді байланыстыратын өрістерде индекс бар;',
            'тізім әр жол үшін бөлек сұрау жасамайды. Бұл — белгілі N+1 мәселесі: 50 тапсырыс 51 сұрауға айналады;',
            'үлкен тізімдер тұтас емес, бет-бетімен беріледі.',
          ],
        },
        {
          heading: 'Node.js-ті бұғаттамаңыз',
          paragraphs: [
            'Node.js сіздің JavaScript кодыңызды бір негізгі ағында орындайды. Базаның жауабын күтіп тұрғанда, ол басқаларға еркін қызмет көрсетеді. Бірақ сұрау өңдегішінде ауыр есепті есептесеңіз немесе үлкен суретті сықсаңыз, барлық пайдаланушы бірден күтіп қалады.',
            'Ауыр есептеулерді бөлек процеске немесе жұмыс ағынына шығарыңыз, ал бір-біріне тәуелсіз сыртқы сұрауларды кезекпен емес, қатар жіберіңіз.',
          ],
        },
        {
          heading: 'Клиент күтпейтін жұмысты кейінге қалдырыңыз',
          paragraphs: ['Тапсырыс бергеннен кейін адамға «Тапсырыс қабылданды» деген жазуды көру керек. Хат, менеджерге хабарлама және CRM-ге жазу бір секундтан кейін де орындала алады. Оларды кезекке қойыңыз: жауап жылдамдайды, ал пошта сервисі уақытша қолжетімсіз болса, тапсырма қайталанады да, тапсырыс жоғалмайды.'],
        },
        {
          heading: 'Кэшті саналы түрде қолданыңыз',
          paragraphs: ['Кэш жиі оқылатын, бірақ сирек өзгеретін деректерге жақсы: каталог, санаттар, баптаулар. Оны қоспас бұрын деректердің қашан ескіретінін және оларды кім жаңартатынын шешіп алыңыз. Нашар сұрауды кэштің артына жасырмаңыз: алдымен сұраудың өзін түзетіңіз.'],
        },
        {
          heading: 'Болжамаңыз, өлшеңіз',
          paragraphs: ['Жауап беру уақытын және баяу сұрауларды алғашқы күннен бастап жазып отырыңыз. Тек орташа уақытқа емес, ең баяу 5% жауапқа да қараңыз: клиенттер дәл соларды байқайды. Оңтайландырмас бұрын «дейінгі» санды жазып алыңыз, әйтпесе өзгерістің көмектескенін білмейсіз.'],
        },
        {
          heading: 'Бастауға арналған тізім',
          list: ['шекарасы түсінікті модульдер;', 'индекстер және бет-бетімен беру;', 'сұрау өңдегішінде ауыр есептеулер жоқ;', 'хаттар мен интеграцияларға арналған кезек;', 'барлық сыртқы сервиске күту шегі (таймаут);', 'логтар, жауап беру уақыты және баяу сұраулар тізімі.'],
        },
      ],
    },
    en: {
      tag: 'Node.js',
      title: 'Why a fast backend starts with architecture',
      excerpt: 'The basic decisions that make a project ready to grow: database design, indexes, caching, queues, and measuring instead of guessing.',
      intro: [
        'When a site starts to slow down, the first impulse is to buy a bigger server or rewrite everything in another language. More often the cause lies elsewhere: in how the application stores data and how much unnecessary work it does for each request.',
        'These are decisions worth making at the start of a project. They are cheap while there is little code, and expensive once customers depend on it.',
      ],
      sections: [
        {
          heading: 'Separate responsibilities',
          paragraphs: [
            'A handy rule: the request handler only accepts data and returns a response, business logic lives separately, and so does database access. Then a discount rule can be changed in one place and tested without starting the whole server.',
            'This does not mean starting with microservices. One application with clear modules is easier to build and maintain, and a module can become a separate service once there is a reason for it.',
          ],
        },
        {
          heading: 'Think the database through',
          paragraphs: ['A slow page often means a slow database query. Check three things early on:'],
          list: [
            'there are indexes on the fields you search, sort and join by;',
            'a list does not run a separate query for every row. This is the well-known N+1 problem: 50 orders turn into 51 queries;',
            'long lists are returned page by page, not all at once.',
          ],
        },
        {
          heading: 'Do not block Node.js',
          paragraphs: [
            'Node.js runs your JavaScript on a single main thread. While it waits for the database, it happily serves other users. But if a request handler calculates a heavy report or compresses a large image, everyone waits at once.',
            'Move heavy computation to a separate process or worker thread, and send independent requests to external services at the same time rather than one after another.',
          ],
        },
        {
          heading: 'Postpone what the customer is not waiting for',
          paragraphs: ['After placing an order, a person needs to see “Order received”. The email, the notification to a manager and the CRM record can happen a second later. Put them in a queue: the response gets faster, and if the email service is temporarily down, the job is retried and the order is not lost.'],
        },
        {
          heading: 'Cache deliberately',
          paragraphs: ['Caching suits data that is read often and changed rarely: a catalogue, categories, settings. Before turning it on, decide when the data becomes stale and what refreshes it. And do not hide a bad query behind a cache: fix the query first.'],
        },
        {
          heading: 'Measure instead of guessing',
          paragraphs: ['Record response times and slow queries from day one. Look beyond the average at the slowest 5% of responses, because those are the ones customers notice. Write down the “before” number prior to optimizing, or you will not know whether the change helped.'],
        },
        {
          heading: 'Starter checklist',
          list: ['modules with clear boundaries;', 'indexes and pagination;', 'no heavy computation in request handlers;', 'a queue for emails and integrations;', 'timeouts for every external service;', 'logs, response times and a list of slow queries.'],
        },
      ],
    },
  },
}
