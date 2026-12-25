import type { Locale } from './locales'

type ProjectText = { type: string; description: string; result: string }

export type Project = {
  number: string
  title: string
  url?: string
  stack: string[]
  text: Record<Locale, ProjectText>
}

/** Shown on the projects page; each one is also a planet on the home page. */
export const projects: Project[] = [
  {
    number: '01',
    title: 'Buketov University',
    url: 'https://karnu-buketov.edu.kz/',
    stack: ['Laravel', 'Vue', 'MySQL'],
    text: {
      ru: { type: 'Веб-платформа', description: 'Цифровая платформа для образовательного процесса: удобный доступ к материалам, сервисам и взаимодействию студентов с университетом.', result: 'Система с нуля до запуска' },
      kk: { type: 'Веб-платформа', description: 'Оқу процесіне арналған цифрлық платформа: материалдар мен сервистерге ыңғайлы қолжетімділік және студенттердің университетпен өзара байланысы.', result: 'Нөлден іске қосуға дейін' },
      en: { type: 'Web platform', description: 'A digital platform for the learning process: easy access to materials and services, and communication between students and the university.', result: 'Built from scratch to launch' },
    },
  },
  {
    number: '02',
    title: 'GaMa Group',
    stack: ['Node.js', 'JavaScript', 'REST API'],
    text: {
      ru: { type: 'Корпоративный сервис', description: 'Надёжный веб-сервис для автоматизации внутренних процессов и управления рабочими задачами команды.', result: 'Меньше ручной работы' },
      kk: { type: 'Корпоративтік сервис', description: 'Ішкі процестерді автоматтандыруға және команданың жұмыс тапсырмаларын басқаруға арналған сенімді веб-сервис.', result: 'Қол жұмысы азайды' },
      en: { type: 'Corporate service', description: 'A reliable web service for automating internal processes and managing the team’s tasks.', result: 'Less manual work' },
    },
  },
  {
    number: '03',
    title: 'Ваш Домофон',
    stack: ['PHP', 'Laravel', 'MySQL'],
    text: {
      ru: { type: 'Сервис для клиентов', description: 'Связанный с реальным бизнесом продукт с интеграциями, базой данных и понятным пользовательским сценарием.', result: 'Стабильная работа сервиса' },
      kk: { type: 'Клиенттерге арналған сервис', description: 'Нақты бизнеске арналған өнім: интеграциялар, деректер базасы және пайдаланушыға түсінікті сценарий.', result: 'Сервис тұрақты жұмыс істейді' },
      en: { type: 'Customer service', description: 'A product for a real business, with integrations, a database and a clear user flow.', result: 'Stable service operation' },
    },
  },
  {
    number: '04',
    title: 'Bastau Filters',
    url: 'https://bastaufilters.kz',
    stack: ['Next.js', 'React', 'bastaufilters.kz'],
    text: {
      ru: { type: 'Сайт компании', description: 'Сайт компании по продаже, установке и обслуживанию фильтров для воды в Казахстане: каталог для розницы и опта, версии на русском и казахском языках.', result: 'Запущен в продакшене' },
      kk: { type: 'Компания сайты', description: 'Қазақстанда су сүзгілерін сататын, орнататын және күтіп ұстайтын компанияның сайты: бөлшек және көтерме саудаға арналған каталог, қазақ және орыс тіліндегі нұсқалар.', result: 'Іске қосылды' },
      en: { type: 'Company website', description: 'Website of a company that sells, installs and services water filters in Kazakhstan: a retail and wholesale catalogue in Russian and Kazakh.', result: 'Live in production' },
    },
  },
]
