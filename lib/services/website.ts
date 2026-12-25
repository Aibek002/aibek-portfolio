import type { Service } from './types'

export const website: Service = {
  slug: 'website-development',
  exampleProject: '04',
  text: {
    ru: {
      name: 'Создание сайта',
      title: 'Сайт для бизнеса в Алматы на заказ',
      lead: 'Сделаю сайт, который понятно рассказывает о вашей компании, быстро открывается на телефоне и ведёт посетителя к заявке.',
      summary: 'Лендинг, сайт компании или каталог: быстрый, удобный на телефоне и готовый к поиску.',
      seo: {
        title: 'Заказать сайт в Алматы: лендинг, сайт компании — Айбек Сейтжан',
        description: 'Сайт для бизнеса на заказ в Алматы: лендинг, сайт компании или каталог. Что входит в работу, от чего зависит цена и как проходит разработка.',
      },
      suitsFor: ['компаниям, которым нужны заявки из поиска и рекламы', 'специалистам и небольшим командам, которые продают услуги', 'тем, у кого сайт устарел, медленно работает или неудобен на телефоне'],
      included: ['структура страниц и помощь с текстами', 'дизайн в стиле вашей компании', 'версия для телефона, планшета и компьютера', 'форма заявки или кнопка мессенджера', 'заголовки, описания и карта сайта для поисковиков', 'подключение домена и запуск'],
      priceFactors: ['сколько страниц нужно и готовы ли тексты и фото', 'нужны ли несколько языков', 'нужен ли каталог или панель, чтобы менять содержимое самому', 'с какими системами сайт должен обмениваться данными'],
      faq: [
        { question: 'Что нужно от меня для начала?', answer: 'Достаточно рассказать, чем занимается компания и чего вы ждёте от сайта. Логотип, фото и примеры сайтов, которые вам нравятся, ускорят работу, но начать можно и без них.' },
        { question: 'Смогу ли я сам менять тексты и фото?', answer: 'Да, если это предусмотреть заранее. Скажите до начала работы, что вы планируете обновлять, и я предложу подходящий вариант.' },
        { question: 'Сайт сразу появится в Google?', answer: 'Я подготовлю сайт к индексации, но место в поиске зависит от конкуренции, содержания и времени. Первые места никто честно гарантировать не может.' },
      ],
    },
    kk: {
      name: 'Сайт жасау',
      title: 'Алматыда бизнеске арналған сайт',
      lead: 'Компанияңыз туралы түсінікті айтатын, телефонда жылдам ашылатын және келушіні өтінім қалдыруға жетелейтін сайт жасаймын.',
      summary: 'Лендинг, компания сайты немесе каталог: жылдам, телефонда ыңғайлы және іздеуге дайын.',
      seo: {
        title: 'Алматыда сайтқа тапсырыс беру: лендинг, компания сайты — Айбек Сейтжан',
        description: 'Алматыда бизнеске арналған сайт жасау: лендинг, компания сайты немесе каталог. Жұмысқа не кіреді, баға неге байланысты және әзірлеу қалай өтеді.',
      },
      suitsFor: ['іздеу мен жарнамадан өтінім алғысы келетін компанияларға', 'қызмет көрсететін мамандар мен шағын командаларға', 'сайты ескірген, баяу немесе телефонда ыңғайсыз болғандарға'],
      included: ['беттердің құрылымы және мәтінге көмек', 'компанияңыздың стиліндегі дизайн', 'телефонға, планшетке және компьютерге арналған нұсқа', 'өтінім формасы немесе мессенджер батырмасы', 'іздеу жүйелеріне арналған тақырыптар, сипаттамалар және сайт картасы', 'доменді қосу және іске қосу'],
      priceFactors: ['қанша бет керек, мәтіндер мен фотолар дайын ба', 'бірнеше тіл керек пе', 'каталог немесе мазмұнды өзіңіз өзгертетін панель керек пе', 'сайт қандай жүйелермен дерек алмасуы керек'],
      faq: [
        { question: 'Бастау үшін менен не керек?', answer: 'Компанияңыздың немен айналысатынын және сайттан не күтетініңізді айтып берсеңіз жеткілікті. Логотип, фотолар және ұнайтын сайттардың мысалдары жұмысты жылдамдатады, бірақ оларсыз да бастауға болады.' },
        { question: 'Мәтіндер мен фотоларды өзім өзгерте аламын ба?', answer: 'Иә, егер мұны алдын ала ескерсек. Нені жаңартып отырғыңыз келетінін жұмыс басталғанға дейін айтыңыз, мен лайықты нұсқаны ұсынамын.' },
        { question: 'Сайт Google-да бірден шыға ма?', answer: 'Мен сайтты индекстеуге дайындаймын, бірақ іздеудегі орын бәсекеге, мазмұнға және уақытқа байланысты. Бірінші орынға ешкім адал кепілдік бере алмайды.' },
      ],
    },
    en: {
      name: 'Website development',
      title: 'A business website, built in Almaty',
      lead: 'I build websites that explain your company clearly, open quickly on a phone and lead visitors to an enquiry.',
      summary: 'A landing page, company website or catalogue: fast, comfortable on a phone and ready for search.',
      seo: {
        title: 'Order a Business Website in Almaty — Aibek Seitzhan',
        description: 'Custom business websites in Almaty: landing pages, company sites and catalogues. What is included, what affects the price and how the work goes.',
      },
      suitsFor: ['companies that want enquiries from search and advertising', 'specialists and small teams who sell services', 'anyone whose current site is outdated, slow or awkward on a phone'],
      included: ['page structure and help with the copy', 'a design that matches your company’s style', 'layouts for phone, tablet and desktop', 'an enquiry form or messenger button', 'titles, descriptions and a sitemap for search engines', 'domain setup and launch'],
      priceFactors: ['how many pages you need, and whether text and photos are ready', 'whether you need several languages', 'whether you need a catalogue or a panel to edit content yourself', 'which systems the site has to exchange data with'],
      faq: [
        { question: 'What do you need from me to start?', answer: 'It is enough to tell me what your company does and what you expect from the site. A logo, photos and examples of sites you like will speed things up, but we can start without them.' },
        { question: 'Can I change text and photos myself?', answer: 'Yes, if we plan for it. Tell me before work starts what you intend to update, and I will suggest a suitable option.' },
        { question: 'Will the site appear in Google right away?', answer: 'I will prepare the site for indexing, but its position depends on competition, content and time. Nobody can honestly guarantee first place.' },
      ],
    },
  },
}
