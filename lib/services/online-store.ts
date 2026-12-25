import type { Service } from './types'

export const onlineStore: Service = {
  slug: 'online-store',
  priceFrom: 350000,
  text: {
    ru: {
      name: 'Интернет-магазин',
      title: 'Интернет-магазин на заказ по всему Казахстану, открытый круглосуточно',
      lead: 'Покупатель выбирает товар и оформляет заказ, когда ему удобно, даже ночью. А вы видите заказы в одном месте и сами управляете каталогом.',
      summary: 'Витрина, которая принимает заказы днём и ночью, а товары и цены вы меняете сами.',
      seo: {
        title: 'Создание интернет-магазина в Казахстане на заказ — Айбек Сейтжан',
        description: 'Интернет-магазин на заказ по всему Казахстану: каталог, корзина, оплата, панель управления. Что входит в работу, от чего зависит цена и с чего начать.',
      },
      suitsFor: ['заказы приходят в личные сообщения, и часть из них теряется', 'вы снова и снова отвечаете, сколько стоит и есть ли в наличии', 'у вас есть магазин или склад, и вы хотите продавать не только тем, кто рядом'],
      included: ['каталог с категориями, поиском и фильтрами, где легко найти нужное', 'карточка товара, корзина и понятное оформление заказа', 'панель, где вы сами меняете товары, цены и фото', 'уведомления о новых заказах, например в Telegram', 'удобные покупки с телефона', 'настройка страниц товаров для поисковиков'],
      priceFactors: ['сколько товаров и насколько сложны их варианты: размеры, цвета, комплекты', 'какие способы оплаты и доставки подключить', 'нужен ли обмен с складской программой или CRM', 'кто загружает товары, фото и описания'],
      faq: [
        { question: 'Можно ли подключить онлайн-оплату?', answer: 'Да, если платёжный сервис работает с вашим видом бизнеса и даёт возможность подключения. Договор с ним заключаете вы, а я выполняю техническую часть.' },
        { question: 'Можно начать с небольшого магазина?', answer: 'Да, и часто это лучший вариант. Сначала запускаем каталог и заказы, а сложные функции добавляем, когда станет видно, что они нужны покупателям.' },
        { question: 'Кто будет добавлять товары?', answer: 'Вы или ваш сотрудник через панель управления. Если товаров много и есть таблица, обсудим загрузку сразу списком.' },
      ],
    },
    kk: {
      name: 'Интернет-дүкен',
      title: 'Қазақстан бойынша тәулік бойы ашық интернет-дүкен жасау',
      lead: 'Сатып алушы тауарды өзіне ыңғайлы уақытта, тіпті түнде де таңдап, тапсырыс береді. Ал сіз тапсырыстарды бір жерден көріп, каталогты өзіңіз басқарасыз.',
      summary: 'Күндіз-түні тапсырыс қабылдайтын сөре, ал тауар мен бағаны өзіңіз өзгертесіз.',
      seo: {
        title: 'Қазақстанда интернет-дүкен жасау, тапсырыс беру — Айбек Сейтжан',
        description: 'Бүкіл Қазақстан бойынша интернет-дүкен жасау: каталог, себет, төлем, басқару панелі. Жұмысқа не кіреді, баға неге байланысты және неден бастау керек.',
      },
      suitsFor: ['тапсырыстар жеке хабарламаға түседі де, бір бөлігі жоғалып кетеді', 'бағасы қанша, бар ма деген сұрақтарға қайта-қайта жауап бересіз', 'дүкеніңіз немесе қоймаңыз бар және тек жақын маңдағыларға ғана сатқыңыз келмейді'],
      included: ['керегін оңай табатын санаттары, іздеуі және сүзгілері бар каталог', 'тауар беті, себет және түсінікті тапсырыс рәсімдеу', 'тауарларды, бағаны және фотоны өзіңіз өзгертетін панель', 'жаңа тапсырыс туралы хабарлама, мысалы Telegram арқылы', 'телефоннан ыңғайлы сатып алу', 'тауар беттерін іздеу жүйелеріне баптау'],
      priceFactors: ['тауар саны және нұсқаларының күрделілігі: өлшемдер, түстер, жинақтар', 'қандай төлем және жеткізу тәсілдерін қосу керек', 'қойма бағдарламасымен немесе CRM-мен дерек алмасу керек пе', 'тауарларды, фото мен сипаттамаларды кім жүктейді'],
      faq: [
        { question: 'Онлайн төлемді қосуға бола ма?', answer: 'Иә, егер төлем сервисі сіздің бизнес түріңізбен жұмыс істесе және қосылу мүмкіндігін берсе. Онымен шартты сіз жасайсыз, ал техникалық бөлігін мен орындаймын.' },
        { question: 'Шағын дүкеннен бастауға бола ма?', answer: 'Иә, көбіне бұл ең дұрыс жол. Алдымен каталог пен тапсырыстарды іске қосамыз, ал күрделі функцияларды сатып алушыларға керек екені көрінгенде қосамыз.' },
        { question: 'Тауарларды кім қосады?', answer: 'Сіз немесе қызметкеріңіз басқару панелі арқылы. Тауар көп болып, кестесі дайын болса, оларды тізіммен бірден жүктеуді талқылаймыз.' },
      ],
    },
    en: {
      name: 'Online store',
      title: 'A custom online store, open around the clock across Kazakhstan',
      lead: 'Customers choose and order whenever it suits them, even at night. You see every order in one place and manage the catalogue yourself.',
      summary: 'A storefront that takes orders day and night, while you update products and prices yourself.',
      seo: {
        title: 'Online Store Development in Kazakhstan — Aibek Seitzhan',
        description: 'Custom online stores across Kazakhstan: catalogue, cart, payments and admin panel. What is included, what affects the price and where to start.',
      },
      suitsFor: ['orders arrive in private messages, and some of them get lost', 'you keep answering how much it costs and whether it is in stock', 'you have a shop or warehouse and want to sell beyond your neighbourhood'],
      included: ['a catalogue with categories, search and filters, where things are easy to find', 'product pages, a cart and a clear checkout', 'a panel where you change products, prices and photos yourself', 'notifications about new orders, for example in Telegram', 'comfortable shopping from a phone', 'product pages set up for search engines'],
      priceFactors: ['the number of products and how complex their variants are: sizes, colours, bundles', 'which payment and delivery methods to connect', 'whether data must be exchanged with inventory software or a CRM', 'who uploads products, photos and descriptions'],
      faq: [
        { question: 'Can you connect online payments?', answer: 'Yes, if the payment service works with your type of business and offers a way to connect. You sign the contract with the provider, and I do the technical part.' },
        { question: 'Can we start with a small store?', answer: 'Yes, and it is often the best option. We launch the catalogue and orders first, then add complex features once it is clear that customers need them.' },
        { question: 'Who will add the products?', answer: 'You or your employee, through the admin panel. If you have many products in a spreadsheet, we can discuss importing them as a list.' },
      ],
    },
  },
}
