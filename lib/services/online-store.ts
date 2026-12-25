import type { Service } from './types'

export const onlineStore: Service = {
  slug: 'online-store',
  text: {
    ru: {
      name: 'Интернет-магазин',
      title: 'Интернет-магазин на заказ в Алматы',
      lead: 'Сделаю магазин, в котором легко найти товар и оформить заказ с телефона, а вам удобно управлять каталогом и заказами.',
      summary: 'Каталог, корзина, заказы и панель управления, где вы сами меняете товары и цены.',
      seo: {
        title: 'Создание интернет-магазина в Алматы на заказ — Айбек Сейтжан',
        description: 'Интернет-магазин на заказ в Алматы: каталог, корзина, оплата, панель управления. Что входит в работу, от чего зависит цена и с чего начать.',
      },
      suitsFor: ['магазинам, которые продают в соцсетях и устали принимать заказы вручную', 'офлайн-точкам, которым нужны продажи через интернет', 'оптовым компаниям, которым нужен каталог с заявками'],
      included: ['каталог с категориями, поиском и фильтрами', 'карточка товара, корзина и оформление заказа', 'панель, где вы сами меняете товары, цены и фото', 'уведомления о новых заказах, например в Telegram', 'удобная версия для телефона', 'настройка страниц товаров для поисковиков'],
      priceFactors: ['сколько товаров и насколько сложны их варианты: размеры, цвета, комплекты', 'какие способы оплаты и доставки подключить', 'нужен ли обмен с складской программой или CRM', 'кто загружает товары, фото и описания'],
      faq: [
        { question: 'Можно ли подключить онлайн-оплату?', answer: 'Да, если платёжный сервис работает с вашим видом бизнеса и даёт возможность подключения. Договор с ним заключаете вы, а я выполняю техническую часть.' },
        { question: 'Можно начать с небольшого магазина?', answer: 'Да, и часто это лучший вариант. Сначала запускаем каталог и заказы, а сложные функции добавляем, когда станет видно, что они нужны покупателям.' },
        { question: 'Кто будет добавлять товары?', answer: 'Вы или ваш сотрудник через панель управления. Если товаров много и есть таблица, обсудим загрузку сразу списком.' },
      ],
    },
    kk: {
      name: 'Интернет-дүкен',
      title: 'Алматыда интернет-дүкен жасау',
      lead: 'Телефоннан тауарды оңай тауып, тапсырыс беруге болатын, ал сізге каталог пен тапсырыстарды басқару ыңғайлы дүкен жасаймын.',
      summary: 'Каталог, себет, тапсырыстар және тауар мен бағаны өзіңіз өзгертетін басқару панелі.',
      seo: {
        title: 'Алматыда интернет-дүкен жасау, тапсырыс беру — Айбек Сейтжан',
        description: 'Алматыда интернет-дүкен жасау: каталог, себет, төлем, басқару панелі. Жұмысқа не кіреді, баға неге байланысты және неден бастау керек.',
      },
      suitsFor: ['әлеуметтік желіде сатып, тапсырысты қолмен қабылдаудан шаршаған дүкендерге', 'интернет арқылы сатқысы келетін офлайн дүкендерге', 'өтінім қабылдайтын каталог керек көтерме компанияларға'],
      included: ['санаттары, іздеуі және сүзгілері бар каталог', 'тауар беті, себет және тапсырысты рәсімдеу', 'тауарларды, бағаны және фотоны өзіңіз өзгертетін панель', 'жаңа тапсырыс туралы хабарлама, мысалы Telegram арқылы', 'телефонға ыңғайлы нұсқа', 'тауар беттерін іздеу жүйелеріне баптау'],
      priceFactors: ['тауар саны және нұсқаларының күрделілігі: өлшемдер, түстер, жинақтар', 'қандай төлем және жеткізу тәсілдерін қосу керек', 'қойма бағдарламасымен немесе CRM-мен дерек алмасу керек пе', 'тауарларды, фото мен сипаттамаларды кім жүктейді'],
      faq: [
        { question: 'Онлайн төлемді қосуға бола ма?', answer: 'Иә, егер төлем сервисі сіздің бизнес түріңізбен жұмыс істесе және қосылу мүмкіндігін берсе. Онымен шартты сіз жасайсыз, ал техникалық бөлігін мен орындаймын.' },
        { question: 'Шағын дүкеннен бастауға бола ма?', answer: 'Иә, көбіне бұл ең дұрыс жол. Алдымен каталог пен тапсырыстарды іске қосамыз, ал күрделі функцияларды сатып алушыларға керек екені көрінгенде қосамыз.' },
        { question: 'Тауарларды кім қосады?', answer: 'Сіз немесе қызметкеріңіз басқару панелі арқылы. Тауар көп болып, кестесі дайын болса, оларды тізіммен бірден жүктеуді талқылаймыз.' },
      ],
    },
    en: {
      name: 'Online store',
      title: 'Custom online store development in Almaty',
      lead: 'I build stores where customers easily find a product and order from a phone, and where you can comfortably manage the catalogue and orders.',
      summary: 'A catalogue, cart, orders and an admin panel where you change products and prices yourself.',
      seo: {
        title: 'Online Store Development in Almaty — Aibek Seitzhan',
        description: 'Custom online stores in Almaty: catalogue, cart, payments and admin panel. What is included, what affects the price and where to start.',
      },
      suitsFor: ['shops that sell on social media and are tired of taking orders by hand', 'physical stores that want to sell online', 'wholesale companies that need a catalogue with enquiries'],
      included: ['a catalogue with categories, search and filters', 'product pages, a cart and checkout', 'a panel where you change products, prices and photos yourself', 'notifications about new orders, for example in Telegram', 'a comfortable phone version', 'product pages set up for search engines'],
      priceFactors: ['the number of products and how complex their variants are: sizes, colours, bundles', 'which payment and delivery methods to connect', 'whether data must be exchanged with inventory software or a CRM', 'who uploads products, photos and descriptions'],
      faq: [
        { question: 'Can you connect online payments?', answer: 'Yes, if the payment service works with your type of business and offers a way to connect. You sign the contract with the provider, and I do the technical part.' },
        { question: 'Can we start with a small store?', answer: 'Yes, and it is often the best option. We launch the catalogue and orders first, then add complex features once it is clear that customers need them.' },
        { question: 'Who will add the products?', answer: 'You or your employee, through the admin panel. If you have many products in a spreadsheet, we can discuss importing them as a list.' },
      ],
    },
  },
}
