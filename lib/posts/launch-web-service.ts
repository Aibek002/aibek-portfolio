import type { Post } from './types'

export const launchWebService: Post = {
  slug: 'launch-web-service',
  date: '2026-12-25',
  text: {
    ru: {
      tag: 'Разработка',
      title: 'Как запустить веб-сервис с нуля и не потерять фокус',
      excerpt: 'Практический разбор пути от идеи и первых экранов до стабильного продукта: что делать сначала, что отложить и как подготовиться к запуску.',
      intro: [
        'Веб-сервис редко останавливается из-за сложного кода. Чаще проект просто расползается: к простой идее добавляют личный кабинет, потом чат, потом мобильное приложение, и через полгода показать клиентам всё ещё нечего.',
        'Ниже — порядок действий, который помогает дойти до работающей версии и не распылиться по дороге.',
      ],
      sections: [
        {
          heading: 'Начните с одной задачи одного человека',
          paragraphs: [
            'Опишите сервис одним предложением: кто им пользуется и какую проблему решает. Например: «Клиент автосервиса записывается на ремонт без звонка». Если предложение не получается коротким, значит, внутри спрятано несколько продуктов.',
            'Это предложение станет фильтром. Каждую новую идею проверяйте вопросом: помогает ли она этому человеку решить именно эту задачу? Если нет, записывайте её в список «потом».',
          ],
        },
        {
          heading: 'Определите первую версию',
          paragraphs: ['Первая версия — это не плохой продукт, а маленький. Она проходит одну дорожку от начала до конца, зато делает это надёжно. Для записи в автосервис хватит такого набора:'],
          list: ['список услуг с ценами;', 'выбор свободного времени;', 'имя и телефон клиента;', 'уведомление владельцу, например в Telegram.'],
        },
        {
          heading: 'Сначала экраны, потом код',
          paragraphs: [
            'Нарисуйте основные экраны до начала разработки, хотя бы на бумаге. Переставить кнопку на рисунке — минута, а переделать готовую страницу вместе с базой данных — уже дни.',
            'Покажите рисунки двум-трём будущим пользователям и попросите вслух рассказать, что они нажмут. Места, где человек задумался, и есть ваши главные ошибки. Исправить их сейчас дешевле всего.',
          ],
        },
        {
          heading: 'Берите проверенные технологии',
          paragraphs: [
            'Для запуска важнее не модный инструмент, а тот, который разработчик хорошо знает. Laravel, Next.js или Node.js с обычной базой MySQL спокойно справятся с задачами большинства небольших сервисов.',
            'Готовые решения тоже экономят недели. Оплату, рассылку писем и карты почти всегда выгоднее подключить, чем писать самому.',
          ],
        },
        {
          heading: 'Показывайте результат каждую неделю',
          paragraphs: ['Договоритесь, что в конце каждой недели есть ссылка, которую можно открыть и потрогать. Так заказчик видит реальный прогресс, а неверно понятое требование всплывает через несколько дней, а не через три месяца.'],
        },
        {
          heading: 'Подготовьтесь к запуску',
          paragraphs: ['Перед тем как звать первых клиентов, пройдите короткий список:'],
          list: [
            'сайт открывается по HTTPS и удобен на телефоне;',
            'резервная копия базы создаётся автоматически, и вы пробовали из неё восстановиться;',
            'об ошибках вы узнаёте раньше клиентов: подключён сбор ошибок и проверка доступности;',
            'формы понятно объясняют, что заполнено неверно;',
            'подключена аналитика, чтобы видеть, где люди уходят.',
          ],
        },
        {
          heading: 'После запуска слушайте, а не гадайте',
          paragraphs: [
            'Первые недели важнее всего разговоры с пользователями и цифры. Вернитесь к списку «потом» и посмотрите, о чём из него люди действительно просят. Обычно половина идей оказывается не нужна никому.',
            'Дальше двигайтесь теми же маленькими шагами: одна проблема, одно улучшение, проверка результата.',
          ],
        },
        {
          heading: 'Коротко',
          list: ['одна задача и один пользователь;', 'маленькая, но законченная первая версия;', 'экраны до кода;', 'знакомые технологии;', 'показ каждую неделю;', 'копии, контроль ошибок и аналитика до первых клиентов.'],
        },
      ],
    },
    kk: {
      tag: 'Әзірлеу',
      title: 'Веб-сервисті нөлден қалай іске қосып, назарды жоғалтпауға болады',
      excerpt: 'Идея мен алғашқы экрандардан тұрақты өнімге дейінгі жол: неден бастау керек, нені кейінге қалдыруға болады және іске қосуға қалай дайындалу керек.',
      intro: [
        'Веб-сервистердің көбі күрделі кодтың кесірінен тоқтап қалмайды. Көбіне жоба шашырап кетеді: қарапайым идеяға жеке кабинет, кейін чат, одан соң мобильді қосымша қосылады да, жарты жылдан кейін де клиентке көрсететін ештеңе болмайды.',
        'Төменде жұмыс істейтін нұсқаға жетуге және жолда шашырап кетпеуге көмектесетін қадамдар берілген.',
      ],
      sections: [
        {
          heading: 'Бір адамның бір міндетінен бастаңыз',
          paragraphs: [
            'Сервисті бір сөйлеммен сипаттаңыз: оны кім қолданады және ол қандай мәселені шешеді. Мысалы: «Автосервис клиенті қоңырау шалмай-ақ жөндеуге жазылады». Сөйлем қысқа шықпаса, оның ішінде бірнеше өнім жасырынып тұр деген сөз.',
            'Бұл сөйлем сүзгі қызметін атқарады. Әр жаңа идеяны мына сұрақпен тексеріңіз: ол дәл осы адамға дәл осы міндетті шешуге көмектесе ме? Көмектеспесе, оны «кейін» тізіміне жазып қойыңыз.',
          ],
        },
        {
          heading: 'Алғашқы нұсқаны анықтаңыз',
          paragraphs: ['Алғашқы нұсқа — нашар өнім емес, шағын өнім. Ол бір жолды басынан аяғына дейін өтеді, бірақ сенімді жұмыс істейді. Автосервиске жазылу үшін мынаның өзі жеткілікті:'],
          list: ['бағасы көрсетілген қызметтер тізімі;', 'бос уақытты таңдау;', 'клиенттің аты мен телефоны;', 'иесіне хабарлама, мысалы Telegram арқылы.'],
        },
        {
          heading: 'Алдымен экрандар, содан кейін код',
          paragraphs: [
            'Әзірлеуді бастамас бұрын негізгі экрандарды, тым болмаса қағазға, салып алыңыз. Суреттегі батырманы жылжыту — бір минуттық іс, ал дайын бетті деректер базасымен бірге қайта жасауға бірнеше күн кетеді.',
            'Суреттерді болашақ екі-үш пайдаланушыға көрсетіп, нені басатынын дауыстап айтуын сұраңыз. Адам ойланып қалған жер — сіздің басты қатеңіз. Оны дәл қазір түзету ең арзан.',
          ],
        },
        {
          heading: 'Сыналған технологияларды алыңыз',
          paragraphs: [
            'Іске қосу үшін сәнді құрал емес, әзірлеуші жақсы білетін құрал маңызды. Laravel, Next.js немесе Node.js кәдімгі MySQL базасымен бірге шағын сервистердің көбіне еркін жетеді.',
            'Дайын шешімдер де апталап уақыт үнемдейді. Төлемді, хат жіберуді және картаны өзіңіз жазғаннан гөрі дайынын қосқан әрдайым дерлік тиімді.',
          ],
        },
        {
          heading: 'Нәтижені апта сайын көрсетіңіз',
          paragraphs: ['Әр аптаның соңында ашып көруге болатын сілтеме болсын деп келісіңіз. Сонда тапсырыс беруші нақты ілгерілеуді көреді, ал қате түсінілген талап үш айдан кейін емес, бірнеше күннен кейін анықталады.'],
        },
        {
          heading: 'Іске қосуға дайындалыңыз',
          paragraphs: ['Алғашқы клиенттерді шақырмас бұрын қысқа тізімді тексеріп шығыңыз:'],
          list: [
            'сайт HTTPS арқылы ашылады және телефонда ыңғайлы;',
            'базаның сақтық көшірмесі автоматты түрде жасалады және сіз одан қалпына келтіріп көрдіңіз;',
            'қателер туралы клиенттен бұрын білесіз: қателерді жинау және қолжетімділікті тексеру қосылған;',
            'формалар ненің қате толтырылғанын түсінікті етіп айтады;',
            'адамдардың қай жерде кетіп қалатынын көру үшін аналитика қосылған.',
          ],
        },
        {
          heading: 'Іске қосқаннан кейін болжамаңыз, тыңдаңыз',
          paragraphs: [
            'Алғашқы апталарда ең маңыздысы — пайдаланушылармен әңгіме және сандар. «Кейін» тізіміне қайта оралып, адамдар оның қайсысын шынымен сұрайтынын қараңыз. Әдетте идеялардың жартысы ешкімге керек болмай шығады.',
            'Әрі қарай да сол шағын қадамдармен жүріңіз: бір мәселе, бір жақсарту, нәтижені тексеру.',
          ],
        },
        {
          heading: 'Қысқаша',
          list: ['бір міндет және бір пайдаланушы;', 'шағын, бірақ аяқталған алғашқы нұсқа;', 'кодтан бұрын экрандар;', 'таныс технологиялар;', 'апта сайын көрсету;', 'алғашқы клиенттерге дейін сақтық көшірме, қателерді бақылау және аналитика.'],
        },
      ],
    },
    en: {
      tag: 'Development',
      title: 'How to launch a web service from scratch without losing focus',
      excerpt: 'A practical path from an idea and first screens to a stable product: what to do first, what to postpone and how to prepare for launch.',
      intro: [
        'Most web services that never launch are not stopped by difficult code. The project simply spreads out: a simple idea gains a user account area, then a chat, then a mobile app, and six months later there is still nothing to show to customers.',
        'Here is an order of work that helps you reach a working version without getting scattered along the way.',
      ],
      sections: [
        {
          heading: 'Start with one task for one person',
          paragraphs: [
            'Describe the service in one sentence: who uses it and what problem it solves. For example: “A car repair customer books a visit without calling.” If the sentence will not stay short, there are several products hiding inside it.',
            'That sentence becomes your filter. Check every new idea against it: does it help this person with this task? If not, put it on a “later” list.',
          ],
        },
        {
          heading: 'Define the first version',
          paragraphs: ['A first version is not a bad product, it is a small one. It covers a single path from start to finish, but does it reliably. For car repair bookings this is enough:'],
          list: ['a list of services with prices;', 'a choice of available times;', 'the customer’s name and phone number;', 'a notification to the owner, for example in Telegram.'],
        },
        {
          heading: 'Screens first, code second',
          paragraphs: [
            'Sketch the main screens before development starts, even if only on paper. Moving a button in a sketch takes a minute. Rebuilding a finished page together with its database takes days.',
            'Show the sketches to two or three future users and ask them to say out loud what they would press. The places where they hesitate are your biggest mistakes, and now is the cheapest time to fix them.',
          ],
        },
        {
          heading: 'Choose proven technology',
          paragraphs: [
            'For a launch, a tool your developer knows well matters more than a fashionable one. Laravel, Next.js or Node.js with an ordinary MySQL database will comfortably handle most small services.',
            'Ready-made solutions save weeks too. Payments, email delivery and maps are almost always better connected than written from scratch.',
          ],
        },
        {
          heading: 'Show progress every week',
          paragraphs: ['Agree that every week ends with a link you can open and try. The client sees real progress, and a misunderstood requirement comes up within days rather than three months later.'],
        },
        {
          heading: 'Prepare for launch',
          paragraphs: ['Before inviting your first customers, go through a short checklist:'],
          list: [
            'the site opens over HTTPS and is comfortable to use on a phone;',
            'the database is backed up automatically, and you have tried restoring it;',
            'you learn about errors before customers do: error tracking and uptime checks are on;',
            'forms explain clearly what was filled in incorrectly;',
            'analytics are connected, so you can see where people leave.',
          ],
        },
        {
          heading: 'After launch, listen instead of guessing',
          paragraphs: [
            'In the first weeks, conversations with users and real numbers matter most. Go back to the “later” list and see which items people actually ask for. Often half of the ideas turn out to be needed by no one.',
            'Then keep moving in the same small steps: one problem, one improvement, one check of the result.',
          ],
        },
        {
          heading: 'In short',
          list: ['one task and one user;', 'a small but complete first version;', 'screens before code;', 'familiar technology;', 'a demo every week;', 'backups, error tracking and analytics before the first customers.'],
        },
      ],
    },
  },
}
