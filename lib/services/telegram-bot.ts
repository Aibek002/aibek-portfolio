import type { Service } from './types'

export const telegramBot: Service = {
  slug: 'telegram-bot',
  text: {
    ru: {
      name: 'Telegram-бот',
      title: 'Telegram-бот для бизнеса на заказ',
      lead: 'Сделаю бота, который принимает заявки, записывает клиентов и отвечает на частые вопросы, пока вы заняты делом.',
      summary: 'Приём заявок, запись, напоминания и ответы на частые вопросы без участия менеджера.',
      seo: {
        title: 'Разработка Telegram-бота на заказ в Алматы — Айбек Сейтжан',
        description: 'Telegram-бот для бизнеса на заказ: заявки, запись, напоминания, ответы на вопросы. Что входит в работу, от чего зависит цена и как начать.',
      },
      suitsFor: ['салонам, клиникам и сервисам, которые ведут запись клиентов', 'магазинам и доставке, где много однотипных вопросов', 'командам, которым нужны внутренние уведомления и отчёты'],
      included: ['сценарий диалога: что бот спрашивает и что отвечает', 'кнопки и меню, чтобы клиенту не приходилось печатать', 'передача заявок вам в чат или таблицу', 'переход к живому человеку, когда бот не справляется', 'размещение на сервере и запуск', 'короткая инструкция для сотрудников'],
      priceFactors: ['сколько сценариев и шагов в диалоге', 'нужны ли запись по времени, оплата или рассылки', 'с чем связать бота: сайт, CRM, таблицы', 'нужна ли панель управления'],
      faq: [
        { question: 'Нужно ли клиенту что-то устанавливать?', answer: 'Нет, если у него уже есть Telegram. Он открывает бота по ссылке или QR-коду и сразу пользуется.' },
        { question: 'Бот заменит менеджера?', answer: 'Он возьмёт на себя повторяющиеся вопросы и приём заявок. Сложные случаи лучше оставить человеку, поэтому я всегда предусматриваю переход к менеджеру.' },
        { question: 'Есть ли постоянные расходы?', answer: 'Обычно да: боту нужен сервер, который работает круглосуточно. Сумма зависит от нагрузки, её мы обсудим до начала работы.' },
      ],
    },
    kk: {
      name: 'Telegram-бот',
      title: 'Бизнеске арналған Telegram-бот жасау',
      lead: 'Сіз іспен айналысып жүргенде өтінім қабылдайтын, клиенттерді жазатын және жиі сұрақтарға жауап беретін бот жасаймын.',
      summary: 'Менеджердің қатысуынсыз өтінім қабылдау, жазу, еске салу және жиі сұрақтарға жауап беру.',
      seo: {
        title: 'Алматыда Telegram-бот жасау, тапсырыс беру — Айбек Сейтжан',
        description: 'Бизнеске арналған Telegram-бот жасау: өтінімдер, жазылу, еске салу, сұрақтарға жауап. Жұмысқа не кіреді, баға неге байланысты және қалай бастау керек.',
      },
      suitsFor: ['клиенттерді алдын ала жазатын салондарға, клиникаларға және сервистерге', 'бірдей сұрақ көп түсетін дүкендер мен жеткізу қызметтеріне', 'ішкі хабарламалар мен есептер керек командаларға'],
      included: ['диалог сценарийі: бот не сұрайды және не жауап береді', 'клиент мәтін термеуі үшін батырмалар мен мәзір', 'өтінімдерді чатқа немесе кестеге жіберу', 'бот шеше алмағанда тірі адамға ауысу', 'серверге орналастыру және іске қосу', 'қызметкерлерге арналған қысқа нұсқаулық'],
      priceFactors: ['диалогта қанша сценарий мен қадам бар', 'уақытқа жазылу, төлем немесе хабарлама тарату керек пе', 'ботты немен байланыстыру керек: сайт, CRM, кестелер', 'басқару панелі керек пе'],
      faq: [
        { question: 'Клиентке бірдеңе орнату керек пе?', answer: 'Telegram бұрыннан бар болса, керек емес. Ол ботты сілтеме немесе QR-код арқылы ашып, бірден қолданады.' },
        { question: 'Бот менеджерді алмастыра ма?', answer: 'Ол қайталанатын сұрақтар мен өтінім қабылдауды өзіне алады. Күрделі жағдайларды адамға қалдырған дұрыс, сондықтан мен менеджерге ауысу жолын әрдайым қарастырамын.' },
        { question: 'Тұрақты шығын бола ма?', answer: 'Әдетте болады: ботқа тәулік бойы жұмыс істейтін сервер керек. Сомасы жүктемеге байланысты, оны жұмыс басталғанға дейін талқылаймыз.' },
      ],
    },
    en: {
      name: 'Telegram bot',
      title: 'Custom Telegram bots for business',
      lead: 'I build bots that take requests, book customers and answer common questions while you get on with your work.',
      summary: 'Requests, bookings, reminders and answers to common questions without a manager’s involvement.',
      seo: {
        title: 'Telegram Bot Development in Almaty — Aibek Seitzhan',
        description: 'Custom Telegram bots for business: requests, bookings, reminders and answers. What is included, what affects the price and how to start.',
      },
      suitsFor: ['salons, clinics and services that book customers', 'shops and delivery services that get many similar questions', 'teams that need internal notifications and reports'],
      included: ['a conversation script: what the bot asks and answers', 'buttons and menus, so customers do not have to type', 'requests delivered to your chat or spreadsheet', 'a handover to a real person when the bot cannot help', 'server setup and launch', 'a short guide for your staff'],
      priceFactors: ['how many scenarios and steps the conversation has', 'whether you need time slots, payments or mailings', 'what the bot connects to: a website, CRM or spreadsheets', 'whether you need an admin panel'],
      faq: [
        { question: 'Do customers have to install anything?', answer: 'Not if they already have Telegram. They open the bot from a link or QR code and use it right away.' },
        { question: 'Will the bot replace a manager?', answer: 'It takes over repeated questions and incoming requests. Complex cases are better left to a person, so I always include a way to reach a manager.' },
        { question: 'Are there ongoing costs?', answer: 'Usually yes: a bot needs a server that runs around the clock. The amount depends on the load, and we will discuss it before work starts.' },
      ],
    },
  },
}
