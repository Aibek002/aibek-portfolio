import type { Service } from './types'

export const website: Service = {
  slug: 'website-development',
  priceFrom: 150000,
  exampleProject: '04',
  text: {
    ru: {
      name: 'Создание сайта',
      title: 'Сайт на заказ по всему Казахстану, который работает на ваш бизнес',
      lead: 'Первое впечатление о компании часто складывается по сайту. Сделаю его таким, чтобы клиент сразу понял, почему стоит выбрать вас, и легко оставил заявку.',
      summary: 'Покажет вашу компанию с лучшей стороны и поможет клиенту сделать первый шаг.',
      seo: {
        title: 'Заказать сайт в Казахстане: лендинг, сайт компании — Айбек Сейтжан',
        description: 'Сайт для бизнеса на заказ по всему Казахстану: лендинг, сайт компании или каталог. Что входит в работу, от чего зависит цена и как проходит разработка.',
      },
      suitsFor: ['клиенты спрашивают, есть ли у вас сайт, а показать нечего', 'сайт есть, но он устарел, медленно открывается или неудобен на телефоне', 'вы готовы запустить рекламу, но вести людей пока некуда'],
      included: ['понятная структура страниц и помощь с текстами', 'дизайн, в котором узнают именно вашу компанию', 'удобный просмотр на телефоне, планшете и компьютере', 'форма заявки или кнопка мессенджера, чтобы написать вам было просто', 'заголовки, описания и карта сайта, чтобы поисковики поняли, о чём вы', 'подключение домена и запуск, чтобы вам не разбираться в технике'],
      priceFactors: ['сколько страниц нужно и готовы ли тексты и фото', 'нужны ли несколько языков', 'нужен ли каталог или панель, чтобы менять содержимое самому', 'с какими системами сайт должен обмениваться данными'],
      faq: [
        { question: 'Что нужно от меня для начала?', answer: 'Достаточно рассказать, чем занимается компания и чего вы ждёте от сайта. Логотип, фото и примеры сайтов, которые вам нравятся, ускорят работу, но начать можно и без них.' },
        { question: 'Смогу ли я сам менять тексты и фото?', answer: 'Да, если это предусмотреть заранее. Скажите до начала работы, что вы планируете обновлять, и я предложу подходящий вариант.' },
        { question: 'Сайт сразу появится в Google?', answer: 'Я подготовлю сайт к индексации, но место в поиске зависит от конкуренции, содержания и времени. Первые места никто честно гарантировать не может.' },
      ],
    },
    kk: {
      name: 'Сайт жасау',
      title: 'Қазақстан бойынша бизнесіңіз үшін жұмыс істейтін сайт жасау',
      lead: 'Компания туралы алғашқы әсер көбіне сайттан басталады. Клиент неге сізді таңдау керегін бірден түсініп, өтінімді оңай қалдыратын сайт жасаймын.',
      summary: 'Компанияңызды ең жақсы қырынан көрсетіп, клиентке алғашқы қадам жасауға көмектеседі.',
      seo: {
        title: 'Қазақстанда сайтқа тапсырыс беру: лендинг, компания сайты — Айбек Сейтжан',
        description: 'Бүкіл Қазақстан бойынша бизнеске арналған сайт жасау: лендинг, компания сайты немесе каталог. Жұмысқа не кіреді, баға неге байланысты және әзірлеу қалай өтеді.',
      },
      suitsFor: ['клиенттер сайтыңыз бар ма деп сұрайды, ал көрсететін ештеңе жоқ', 'сайт бар, бірақ ескірген, баяу ашылады немесе телефонда ыңғайсыз', 'жарнама қосуға дайынсыз, бірақ адамдарды бағыттайтын жер жоқ'],
      included: ['беттердің түсінікті құрылымы және мәтінге көмек', 'дәл сіздің компанияңызды танытатын дизайн', 'телефонда, планшетте және компьютерде ыңғайлы көрініс', 'сізге оңай жазу үшін өтінім формасы немесе мессенджер батырмасы', 'іздеу жүйелері сізді түсінуі үшін тақырыптар, сипаттамалар және сайт картасы', 'техникасын ойламауыңыз үшін доменді қосу және іске қосу'],
      priceFactors: ['қанша бет керек, мәтіндер мен фотолар дайын ба', 'бірнеше тіл керек пе', 'каталог немесе мазмұнды өзіңіз өзгертетін панель керек пе', 'сайт қандай жүйелермен дерек алмасуы керек'],
      faq: [
        { question: 'Бастау үшін менен не керек?', answer: 'Компанияңыздың немен айналысатынын және сайттан не күтетініңізді айтып берсеңіз жеткілікті. Логотип, фотолар және ұнайтын сайттардың мысалдары жұмысты жылдамдатады, бірақ оларсыз да бастауға болады.' },
        { question: 'Мәтіндер мен фотоларды өзім өзгерте аламын ба?', answer: 'Иә, егер мұны алдын ала ескерсек. Нені жаңартып отырғыңыз келетінін жұмыс басталғанға дейін айтыңыз, мен лайықты нұсқаны ұсынамын.' },
        { question: 'Сайт Google-да бірден шыға ма?', answer: 'Мен сайтты индекстеуге дайындаймын, бірақ іздеудегі орын бәсекеге, мазмұнға және уақытқа байланысты. Бірінші орынға ешкім адал кепілдік бере алмайды.' },
      ],
    },
    en: {
      name: 'Website development',
      title: 'A business website that works for you, anywhere in Kazakhstan',
      lead: 'People often form their first impression of a company from its website. I will build yours so that customers quickly see why to choose you and can easily get in touch.',
      summary: 'Shows your company at its best and helps customers take the first step.',
      seo: {
        title: 'Order a Business Website in Kazakhstan — Aibek Seitzhan',
        description: 'Custom business websites across Kazakhstan: landing pages, company sites and catalogues. What is included, what affects the price and how the work goes.',
      },
      suitsFor: ['customers ask whether you have a website, and there is nothing to show', 'you have a site, but it is outdated, slow or awkward on a phone', 'you are ready to advertise, but have nowhere to send people'],
      included: ['a clear page structure and help with the copy', 'a design people will recognise as yours', 'comfortable viewing on phone, tablet and desktop', 'an enquiry form or messenger button, so contacting you is easy', 'titles, descriptions and a sitemap, so search engines understand what you do', 'domain setup and launch, so you do not have to deal with the technical side'],
      priceFactors: ['how many pages you need, and whether text and photos are ready', 'whether you need several languages', 'whether you need a catalogue or a panel to edit content yourself', 'which systems the site has to exchange data with'],
      faq: [
        { question: 'What do you need from me to start?', answer: 'It is enough to tell me what your company does and what you expect from the site. A logo, photos and examples of sites you like will speed things up, but we can start without them.' },
        { question: 'Can I change text and photos myself?', answer: 'Yes, if we plan for it. Tell me before work starts what you intend to update, and I will suggest a suitable option.' },
        { question: 'Will the site appear in Google right away?', answer: 'I will prepare the site for indexing, but its position depends on competition, content and time. Nobody can honestly guarantee first place.' },
      ],
    },
  },
}
