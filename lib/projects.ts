export type Project = {
  number: string
  title: string
  url?: string
  type: string
  description: string
  stack: string[]
  result: string
}

/** Shown on the projects page; each one is also a planet on the home page. */
export const projects: Project[] = [
  { number: '01', title: 'Buketov University', url: 'https://karnu-buketov.edu.kz/', type: 'Веб-платформа', description: 'Цифровая платформа для образовательного процесса: удобный доступ к материалам, сервисам и взаимодействию студентов с университетом.', stack: ['Laravel', 'Vue', 'MySQL'], result: 'Система с нуля до запуска' },
  { number: '02', title: 'GaMa Group', type: 'Корпоративный сервис', description: 'Надёжный веб-сервис для автоматизации внутренних процессов и управления рабочими задачами команды.', stack: ['Node.js', 'JavaScript', 'REST API'], result: 'Меньше ручной работы' },
  { number: '03', title: 'Ваш Домофон', type: 'Сервис для клиентов', description: 'Связанный с реальным бизнесом продукт с интеграциями, базой данных и понятным пользовательским сценарием.', stack: ['PHP', 'Laravel', 'MySQL'], result: 'Стабильная работа сервиса' },
  { number: '04', title: 'Bastau Filters', url: 'https://bastaufilters.kz', type: 'Сайт компании', description: 'Сайт компании по продаже, установке и обслуживанию фильтров для воды в Казахстане: каталог для розницы и опта, версии на русском и казахском языках.', stack: ['Next.js', 'React', 'bastaufilters.kz'], result: 'Запущен в продакшене' },
]
