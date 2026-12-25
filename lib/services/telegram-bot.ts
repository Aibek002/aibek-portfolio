import type { Service } from './types'

export const telegramBot: Service = {
  slug: 'telegram-bot',
  priceFrom: 80000,
  text: {
    ru: {
      name: 'Telegram-бот',
      title: 'Telegram-бот на заказ, который отвечает клиентам за вас',
      lead: 'Клиент пишет вечером или в выходной и сразу получает ответ. Бот примет заявку, запишет на удобное время и ответит на частые вопросы, пока вы заняты делом.',
      summary: 'Отвечает сразу, принимает заявки и записывает клиентов, даже когда вы заняты.',
      seo: {
        title: 'Разработка Telegram-бота на заказ в Казахстане — Айбек Сейтжан',
        description: 'Telegram-бот для бизнеса на заказ: заявки, запись, напоминания, ответы на вопросы. Что входит в работу, от чего зависит цена и как начать.',
      },
      suitsFor: ['клиенты долго ждут ответа и уходят к тем, кто ответил быстрее', 'запись ведётся в тетради или переписке, и в ней легко запутаться', 'вы или сотрудники каждый день отвечаете на одни и те же вопросы'],
      included: ['сценарий диалога, в котором клиенту всё понятно', 'кнопки и меню, чтобы клиенту не приходилось печатать', 'передача заявок вам в чат или таблицу', 'переход к живому человеку, когда бот не справляется', 'размещение на сервере и запуск', 'короткая инструкция для сотрудников'],
      priceFactors: ['сколько сценариев и шагов в диалоге', 'нужны ли запись по времени, оплата или рассылки', 'с чем связать бота: сайт, CRM, таблицы', 'нужна ли панель управления'],
      faq: [
        { question: 'Нужно ли клиенту что-то устанавливать?', answer: 'Нет, если у него уже есть Telegram. Он открывает бота по ссылке или QR-коду и сразу пользуется.' },
        { question: 'Бот заменит менеджера?', answer: 'Он возьмёт на себя повторяющиеся вопросы и приём заявок. Сложные случаи лучше оставить человеку, поэтому я всегда предусматриваю переход к менеджеру.' },
        { question: 'Есть ли постоянные расходы?', answer: 'Обычно да: боту нужен сервер, который работает круглосуточно. Сумма зависит от нагрузки, её мы обсудим до начала работы.' },
      ],
    },
    kk: {
      name: 'Telegram-бот',
      title: 'Клиенттерге сіз үшін жауап беретін Telegram-бот жасау',
      lead: 'Клиент кешке немесе демалыс күні жазса да, бірден жауап алады. Сіз іспен айналысып жүргенде бот өтінім қабылдап, ыңғайлы уақытқа жазып, жиі сұрақтарға жауап береді.',
      summary: 'Сіз бос емес кезде де бірден жауап беріп, өтінім қабылдап, клиенттерді жазады.',
      seo: {
        title: 'Қазақстанда Telegram-бот жасау, тапсырыс беру — Айбек Сейтжан',
        description: 'Бизнеске арналған Telegram-бот жасау: өтінімдер, жазылу, еске салу, сұрақтарға жауап. Жұмысқа не кіреді, баға неге байланысты және қалай бастау керек.',
      },
      suitsFor: ['клиенттер жауапты ұзақ күтіп, тезірек жауап бергенге кетіп қалады', 'жазылу дәптерде немесе хат алмасуда жүреді, одан шатасу оңай', 'сіз немесе қызметкерлер күн сайын бірдей сұрақтарға жауап бересіздер'],
      included: ['клиентке бәрі түсінікті диалог сценарийі', 'клиент мәтін термеуі үшін батырмалар мен мәзір', 'өтінімдерді чатқа немесе кестеге жіберу', 'бот шеше алмағанда тірі адамға ауысу', 'серверге орналастыру және іске қосу', 'қызметкерлерге арналған қысқа нұсқаулық'],
      priceFactors: ['диалогта қанша сценарий мен қадам бар', 'уақытқа жазылу, төлем немесе хабарлама тарату керек пе', 'ботты немен байланыстыру керек: сайт, CRM, кестелер', 'басқару панелі керек пе'],
      faq: [
        { question: 'Клиентке бірдеңе орнату керек пе?', answer: 'Telegram бұрыннан бар болса, керек емес. Ол ботты сілтеме немесе QR-код арқылы ашып, бірден қолданады.' },
        { question: 'Бот менеджерді алмастыра ма?', answer: 'Ол қайталанатын сұрақтар мен өтінім қабылдауды өзіне алады. Күрделі жағдайларды адамға қалдырған дұрыс, сондықтан мен менеджерге ауысу жолын әрдайым қарастырамын.' },
        { question: 'Тұрақты шығын бола ма?', answer: 'Әдетте болады: ботқа тәулік бойы жұмыс істейтін сервер керек. Сомасы жүктемеге байланысты, оны жұмыс басталғанға дейін талқылаймыз.' },
      ],
    },
    en: {
      name: 'Telegram bot',
      title: 'A custom Telegram bot that answers customers for you',
      lead: 'A customer writes in the evening or at the weekend and gets a reply right away. The bot takes requests, books a convenient time and answers common questions while you get on with your work.',
      summary: 'Replies at once, takes requests and books customers, even when you are busy.',
      seo: {
        title: 'Telegram Bot Development in Kazakhstan — Aibek Seitzhan',
        description: 'Custom Telegram bots for business: requests, bookings, reminders and answers. What is included, what affects the price and how to start.',
      },
      suitsFor: ['customers wait too long for a reply and go to whoever answered first', 'bookings live in a notebook or chat history, where it is easy to get lost', 'you or your staff answer the same questions every day'],
      included: ['a conversation script that is clear to the customer', 'buttons and menus, so customers do not have to type', 'requests delivered to your chat or spreadsheet', 'a handover to a real person when the bot cannot help', 'server setup and launch', 'a short guide for your staff'],
      priceFactors: ['how many scenarios and steps the conversation has', 'whether you need time slots, payments or mailings', 'what the bot connects to: a website, CRM or spreadsheets', 'whether you need an admin panel'],
      faq: [
        { question: 'Do customers have to install anything?', answer: 'Not if they already have Telegram. They open the bot from a link or QR code and use it right away.' },
        { question: 'Will the bot replace a manager?', answer: 'It takes over repeated questions and incoming requests. Complex cases are better left to a person, so I always include a way to reach a manager.' },
        { question: 'Are there ongoing costs?', answer: 'Usually yes: a bot needs a server that runs around the clock. The amount depends on the load, and we will discuss it before work starts.' },
      ],
    },
  },
}
