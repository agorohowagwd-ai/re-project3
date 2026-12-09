// Портфолио для работодателей (скрытая страница, не индексируется).
// Все проекты анонимны: без фамилий заказчиков, адресов и шифров объектов.
// Чтобы добавить лист: положите картинку в /public/portfolio/<id>/ и допишите её в sheets.

export type PortfolioSheet = { src: string; caption: string };

export type PortfolioCase = {
  id: string;
  num: string;
  section: string;
  title: string;
  object: string;
  role: string;
  scope: string[];
  note?: string;
  photos?: boolean;
  sheets: PortfolioSheet[];
};

export const portfolioOwner = {
  name: 'Анастасия Горохова',
  role: 'Архитектор-проектировщик',
  since: '2018',
  summary:
    'Архитектор-дизайнер с 2018 года. Проектирую частные дома и интерьеры: от планировочных решений по анкете заказчика до рабочей документации, по которой строят. Опыт с жилыми комплексами, бизнес-центрами и общественными пространствами; внедряла BIM-процессы. В компании GOOD WOOD выполнила и реализовала 300 проектов отделки домов и запустила направление проектирования отделки, которое выросло в отдел. С 2026 года развиваю собственную школу дизайна интерьера.',
  facts: [
    { value: '8 лет', label: 'в проектировании, с 2018 года', img: '/portfolio/facts/years.jpg' },
    { value: '300', label: 'проектов отделки выполнено и реализовано', img: '/portfolio/facts/finish.jpg' },
    { value: 'BIM', label: 'ArchiCAD, Revit, Navisworks', img: '/portfolio/facts/bim.jpg' },
    { value: '5+', label: 'домов построено по моему типовому проекту', img: '/portfolio/facts/houses.jpg' },
    { value: 'с 2026', label: 'развиваю школу дизайна интерьера', img: '/portfolio/facts/school.jpg' },
  ],
  programs: ['ArchiCAD', 'Revit', 'AutoCAD', 'Navisworks', '3ds Max + Corona', 'SketchUp', 'Twinmotion', 'Lumion', 'Photoshop', 'InDesign', 'Figma'],
  skills: [
    'Планировочные решения по анкете и ТЗ заказчика',
    'Рабочая документация: планы, развёртки, узлы, спецификации',
    'Электрика (ЭОМ): свет, розетки, выключатели, тёплые полы',
    'Ведомости и чертежи отделки',
    'Узлы каркасных и брусовых домов',
    'Типовые проекты домов и их адаптация',
    'Координация смежных разделов: инженерия, электрика, вентиляция, конструктив',
    'Авторский надзор на объекте',
    'Визуализации и презентация проекта',
  ],
};

export const portfolioCases: PortfolioCase[] = [
  {
    id: "typical-houses",
    num: "01",
    section: "Архитектура",
    title: "Серия типовых одноэтажных домов",
    object: "Загородные дома, 1 этаж, ~140 м²",
    role: "Автор проекта",
    scope: ["архитектура", "планировочные решения", "конструктив", "электрика", "водоснабжение", "интерьер"],
    note: "По первому проекту серии построено более пяти домов.",
    sheets: [{"src": "/projects/re-project-1/exterior.png", "caption": "Дом 1 – визуализация"}, {"src": "/projects/re-project-1/plan.jpg", "caption": "Дом 1 – план"}, {"src": "/projects/re-project-2/exterior.png", "caption": "Дом 2 – визуализация"}, {"src": "/projects/re-project-2/plan.jpg", "caption": "Дом 2 – план с зонированием"}, {"src": "/projects/re-project-3/exterior.png", "caption": "Дом 3 – визуализация"}],
  },
  {
    id: "built",
    num: "02",
    section: "Реализация",
    title: "Реализованные каркасные дома",
    object: "Частные каркасные дома на свайном фундаменте",
    role: "Автор проекта",
    scope: ["архитектура и планировки", "рабочая документация", "авторский надзор", "стройка по этапам: фундамент, каркас, кровля"],
    note: "Визуализация проекта и фото с объекта на разных этапах строительства.",
    photos: true,
    sheets: [{"src": "/portfolio/built/01.jpg", "caption": "Дом 1 – визуализация"}, {"src": "/portfolio/built/02.jpg", "caption": "Дом 1 – обвязка на свайном фундаменте"}, {"src": "/portfolio/built/03.jpg", "caption": "Дом 1 – каркас стен"}, {"src": "/portfolio/built/04.jpg", "caption": "Дом 1 – каркас, перекрытия и ветрозащита"}, {"src": "/portfolio/built/05.jpg", "caption": "Дом 2 – визуализация"}, {"src": "/portfolio/built/06.jpg", "caption": "Дом 2 – терраса, визуализация"}, {"src": "/portfolio/built/07.jpg", "caption": "Дом 2 – обвязка на сваях"}, {"src": "/portfolio/built/08.jpg", "caption": "Дом 2 – каркас стен"}, {"src": "/portfolio/built/09.jpg", "caption": "Дом 3 – визуализация"}, {"src": "/portfolio/built/10.jpg", "caption": "Дом 3 – каркас стен"}, {"src": "/portfolio/built/11.jpg", "caption": "Дом 3 – стропильная система"}, {"src": "/portfolio/built/12.jpg", "caption": "Дом 3 – построенный дом"}, {"src": "/portfolio/built/13.jpg", "caption": "Дом 4 – визуализация"}],
  },
  {
    id: "house-2fl",
    num: "03",
    section: "Рабочая документация",
    title: "Технический проект двухэтажного дома из бруса",
    object: "Частный дом из бруса, 1 этаж + мансарда",
    role: "Автор проекта",
    scope: ["планировочное решение", "мебель и оборудование с размерами", "светильники", "розетки и выключатели", "тёплые полы", "напольные покрытия", "спецификации"],
    note: "Комплект из 20 листов; показана часть.",
    sheets: [{"src": "/portfolio/house-2fl/01.jpg", "caption": "Планировочное решение 1 этажа"}, {"src": "/portfolio/house-2fl/02.jpg", "caption": "План мебели и оборудования с размерами, 1 этаж"}, {"src": "/portfolio/house-2fl/03.jpg", "caption": "План мебели и оборудования с размерами, мансарда"}, {"src": "/portfolio/house-2fl/04.jpg", "caption": "План расположения светильников, 1 этаж"}, {"src": "/portfolio/house-2fl/05.jpg", "caption": "План розеток и выключателей, 1 этаж"}, {"src": "/portfolio/house-2fl/06.jpg", "caption": "План тёплого пола, 1 этаж"}, {"src": "/portfolio/house-2fl/07.jpg", "caption": "План напольного покрытия, мансарда"}],
  },
  {
    id: "house-1fl",
    num: "04",
    section: "Рабочая документация",
    title: "Технический проект одноэтажного дома из бруса",
    object: "Частный дом из бруса, 1 этаж",
    role: "Автор проекта",
    scope: ["планировочное решение", "мебель с размерами", "розетки и выключатели", "световые группы", "напольное покрытие", "тёплый пол"],
    note: "Комплект используется командой как образец оформления для следующих проектов.",
    sheets: [{"src": "/portfolio/brus-1fl/01.jpg", "caption": "Планировочное решение с экспликацией"}, {"src": "/portfolio/brus-1fl/02.jpg", "caption": "План мебели и оборудования с размерами"}, {"src": "/portfolio/brus-1fl/03.jpg", "caption": "План розеток и выключателей"}, {"src": "/portfolio/brus-1fl/04.jpg", "caption": "План световых групп"}, {"src": "/portfolio/brus-1fl/05.jpg", "caption": "План напольного покрытия"}, {"src": "/portfolio/brus-1fl/06.jpg", "caption": "План тёплого пола"}],
  },
  {
    id: "lobby",
    num: "05",
    section: "Интерьер",
    title: "Интерьер общественных зон жилого комплекса",
    object: "Вестибюль, тамбур и лифтовой холл 1 этажа",
    role: "Архитектор, раздел АИ (архитектурные интерьеры)",
    scope: ["экспликация", "план полов", "план потолков и светильников", "развёртки стен", "узлы", "раскладка керамогранита"],
    note: "Последний лист – фотографии реализованного интерьера.",
    sheets: [{"src": "/portfolio/lobby/01.jpg", "caption": "Экспликация помещений"}, {"src": "/portfolio/lobby/02.jpg", "caption": "План полов и ведомость отделки"}, {"src": "/portfolio/lobby/03.jpg", "caption": "План потолков и спецификация светильников"}, {"src": "/portfolio/lobby/04.jpg", "caption": "Развёртки стен вестибюля"}, {"src": "/portfolio/lobby/05.jpg", "caption": "Развёртки тамбура и лифтового холла"}, {"src": "/portfolio/lobby/06.jpg", "caption": "Узлы"}, {"src": "/portfolio/lobby/07.jpg", "caption": "Раскладка керамогранита"}, {"src": "/portfolio/lobby/08.jpg", "caption": "Реализация – фото объекта"}],
  },
  {
    id: "finish-demo",
    num: "06",
    section: "Отделка",
    title: "Проект отделки дома для выставочного посёлка",
    object: "Одноэтажный частный дом",
    role: "Автор проекта",
    scope: ["план с мебелью", "размерный план", "узлы и укрупнённые схемы санузлов", "план стяжки", "план отделки", "разрезы"],
    sheets: [{"src": "/portfolio/finish-demo/01.jpg", "caption": "План этажа с мебелью"}, {"src": "/portfolio/finish-demo/02.jpg", "caption": "Размерный план этажа"}, {"src": "/portfolio/finish-demo/03.jpg", "caption": "Узлы с укрупнёнными схемами помещений"}, {"src": "/portfolio/finish-demo/04.jpg", "caption": "План стяжки"}, {"src": "/portfolio/finish-demo/05.jpg", "caption": "План этажа с указанием отделки"}, {"src": "/portfolio/finish-demo/06.jpg", "caption": "Разрез 1-1"}],
  },
  {
    id: "finish-ceramic",
    num: "07",
    section: "Отделка",
    title: "Проект отделки дома из керамических блоков",
    object: "Двухэтажный дом из крупноформатных керамических блоков",
    role: "Автор проекта",
    scope: ["размерный план", "размеры по гипсокартону", "укрупнённые виды", "чердачное перекрытие", "разрезы"],
    sheets: [{"src": "/portfolio/finish-ceramic/01.jpg", "caption": "Размерный план 1 этажа"}, {"src": "/portfolio/finish-ceramic/02.jpg", "caption": "План 1 этажа с размерами по гипсокартону"}, {"src": "/portfolio/finish-ceramic/03.jpg", "caption": "План 1 этажа с укрупнёнными видами"}, {"src": "/portfolio/finish-ceramic/04.jpg", "caption": "План чердачного перекрытия"}, {"src": "/portfolio/finish-ceramic/05.jpg", "caption": "Разрез 1-1"}],
  },
  {
    id: "electrical",
    num: "08",
    section: "Электрика",
    title: "Проект ЭОМ одноэтажного дома",
    object: "Частный дом, 1 этаж",
    role: "Автор проекта",
    scope: ["силовая и розеточная сеть", "сеть освещения", "система уравнивания потенциалов", "ведомости и примечания"],
    sheets: [{"src": "/portfolio/eom/01.jpg", "caption": "Силовая и розеточная сеть"}, {"src": "/portfolio/eom/02.jpg", "caption": "Сеть освещения"}, {"src": "/portfolio/eom/03.jpg", "caption": "Дополнительная система уравнивания потенциалов"}],
  },
  {
    id: "electrical-2fl",
    num: "09",
    section: "Электрика",
    title: "Проект ЭОМ двухэтажного дома",
    object: "Частный дом, 2 этажа",
    role: "Автор проекта",
    scope: ["силовая и розеточная сеть по этажам", "сеть освещения по этажам"],
    sheets: [{"src": "/portfolio/eom-2fl/01.jpg", "caption": "Силовая и розеточная сеть, 1 этаж"}, {"src": "/portfolio/eom-2fl/02.jpg", "caption": "Силовая и розеточная сеть, 2 этаж"}, {"src": "/portfolio/eom-2fl/03.jpg", "caption": "Сеть освещения, 1 этаж"}, {"src": "/portfolio/eom-2fl/04.jpg", "caption": "Сеть освещения, 2 этаж"}],
  },
  {
    id: "nodes",
    num: "10",
    section: "Узлы",
    title: "Альбом конструктивных узлов",
    object: "Деревянные дома: брус и каркас",
    role: "Автор проекта",
    scope: ["скользящий каркас", "перегородки ГКЛВ + фанера", "контрбрус под прогоном", "каркас потолка по лагам и стропилам", "мансардные окна"],
    sheets: [{"src": "/portfolio/nodes/01.jpg", "caption": "Скользящий каркас по брусовым стенам"}, {"src": "/portfolio/nodes/02.jpg", "caption": "Обшивка деревянных перегородок ГКЛВ"}, {"src": "/portfolio/nodes/03.jpg", "caption": "Монтаж контрбруса перегородки под прогоном"}, {"src": "/portfolio/nodes/04.jpg", "caption": "Каркас потолка и обшивка ГКЛВ по лагам"}, {"src": "/portfolio/nodes/05.jpg", "caption": "Каркас потолка и обшивка ГКЛВ по стропилам"}, {"src": "/portfolio/nodes/06.jpg", "caption": "Откос мансардного окна из вагонки"}],
  },
  {
    id: "layouts-brus",
    num: "11",
    section: "Планировочные решения",
    title: "Планировка дома из клеёного бруса",
    object: "Одноэтажный дом, клеёный брус",
    role: "Автор проекта",
    scope: ["планировочное решение", "экспликация", "мебель и оборудование с размерами", "привязка к печи и дымоходу по АР"],
    sheets: [{"src": "/portfolio/brus-layout/01.jpg", "caption": "Планировочное решение с экспликацией"}, {"src": "/portfolio/brus-layout/02.jpg", "caption": "План мебели и оборудования с размерами"}],
  },
  {
    id: "layouts-variants",
    num: "12",
    section: "Планировочные решения",
    title: "Два варианта планировки по анкете заказчика",
    object: "Одноэтажный дом",
    role: "Автор проекта",
    scope: ["2 варианта планировки", "мебель и оборудование", "подготовка к рабочей документации"],
    sheets: [{"src": "/portfolio/variants/01.jpg", "caption": "Вариант 1 – планировочное решение"}, {"src": "/portfolio/variants/02.jpg", "caption": "Вариант 1 – мебель и оборудование с размерами"}, {"src": "/portfolio/variants/03.jpg", "caption": "Вариант 2 – планировочное решение"}, {"src": "/portfolio/variants/04.jpg", "caption": "Вариант 2 – мебель и оборудование с размерами"}],
  },
  {
    id: "layouts-mansard",
    num: "13",
    section: "Планировочные решения",
    title: "Планировки дома с мансардой",
    object: "Дом, 1 этаж + мансарда",
    role: "Автор проекта",
    scope: ["планировка 1 этажа и мансарды", "экспликации", "мебель с размерами"],
    sheets: [{"src": "/portfolio/mansard/01.jpg", "caption": "1 этаж – планировочное решение"}, {"src": "/portfolio/mansard/02.jpg", "caption": "1 этаж – мебель и оборудование с размерами"}, {"src": "/portfolio/mansard/03.jpg", "caption": "Мансарда – планировочное решение"}, {"src": "/portfolio/mansard/04.jpg", "caption": "Мансарда – мебель и оборудование с размерами"}],
  },
  {
    id: "concepts",
    num: "14",
    section: "Архитектура",
    title: "Архитектурные концепции",
    object: "Общественные и жилые здания",
    role: "Автор проекта",
    scope: ["объёмно-планировочные решения", "аксонометрии", "планы", "визуализации"],
    sheets: [{"src": "/portfolio/concepts/01.jpg", "caption": "Аксонометрии объектов"}, {"src": "/portfolio/concepts/02.jpg", "caption": "Круглое общественное здание – планы и схемы"}, {"src": "/portfolio/concepts/03.jpg", "caption": "Круглое общественное здание – визуализация"}, {"src": "/portfolio/concepts/04.jpg", "caption": "Частный дом – планы и аксонометрии"}, {"src": "/portfolio/concepts/05.jpg", "caption": "Частный дом – визуализация"}, {"src": "/portfolio/concepts/06.jpg", "caption": "Жилой дом – визуализация"}, {"src": "/portfolio/concepts/07.jpg", "caption": "Общественное пространство – визуализации"}],
  },
];
