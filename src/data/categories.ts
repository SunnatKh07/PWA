import { Category } from "../types";

export const categories: Category[] = [
  {
    id: "smartphones",
    name: "Смартфоны и гаджеты",
    nameUz: "Smartfonlar va gadjetlar",
    subcategories: [
      {
        id: "smartphones-list",
        name: "СМАРТФОНЫ",
        items: [
          "Samsung",
          "Xiaomi",
          "iPhone",
          "Huawei",
          "Vivo",
          "HONOR",
          "Infinix",
          "OPPO",
          "TECNO",
          "Nothing Phone",
          "Смартфоны с хорошей камерой",
        ],
      },
      {
        id: "phones",
        name: "ТЕЛЕФОНЫ",
        items: ["Кнопочные телефоны", "Радиотелефоны"],
      },
      {
        id: "tablets",
        name: "ПЛАНШЕТЫ",
        items: [
          "Samsung",
          "Xiaomi",
          "Huawei",
          "HONOR",
          "Infinix",
          "Apple",
          "Аксессуары для планшетов",
          "iPad",
        ],
      },
      {
        id: "phone-accessories",
        name: "АКСЕССУАРЫ ДЛЯ ТЕЛЕФОНОВ",
        items: [
          "Наушники и гарнитуры",
          "Зарядные устройства",
          "USB кабель для телефона",
          "Защитные стекла для телефона",
          "Внешние аккумуляторы",
          "Держатели для смартфонов",
          "Игровые аксессуары",
          "Карты памяти",
          "Моноподы для селфи",
          "AUX кабель",
          "SIM-карты",
        ],
      },
      {
        id: "gadgets",
        name: "ГАДЖЕТЫ",
        items: [
          "Смарт часы",
          "Фитнес браслеты",
          "Умные напольные весы",
          "Очки виртуальной реальности",
          "Рации и радиостанции",
        ],
      },
      {
        id: "apple",
        name: "APPLE",
        items: [],
      },
    ],
  },
  {
    id: "computers",
    name: "Компьютерная техника",
    nameUz: "Kompyuter texnikasi",
    subcategories: [
      {
        id: "laptops",
        name: "НОУТБУКИ",
        items: [
          "MacBook Pro",
          "MacBook Air",
          "ThinkPad X1",
          "Dell XPS",
          "HP Spectre",
          "ASUS ROG",
          "Acer Predator",
        ],
      },
      {
        id: "desktops",
        name: "НАСТОЛЬНЫЕ ПК",
        items: [
          "iMac",
          "Mac Studio",
          "Dell OptiPlex",
          "HP Pavilion",
          "Lenovo ThinkCentre",
        ],
      },
      {
        id: "monitors",
        name: "МОНИТОРЫ",
        items: [
          "LG UltraWide",
          "Dell UltraSharp",
          "Samsung Odyssey",
          "ASUS ProArt",
          "BenQ SW",
        ],
      },
      {
        id: "keyboards",
        name: "КЛАВИАТУРЫ",
        items: ["Mechanical RGB", "Wireless", "Gaming", "Ergonomic", "Compact"],
      },
      {
        id: "mice",
        name: "МЫШИ",
        items: ["Игровые мыши", "Офисные мыши", "Беспроводные мыши"],
      },
    ],
  },
  {
    id: "tv-audio",
    name: "Телевизоры и аудиотехника",
    nameUz: "Televizorlar va audio texnika",
    subcategories: [
      {
        id: "tvs",
        name: "ТЕЛЕВИЗОРЫ",
        items: [
          "Samsung",
          "LG",
          "Sony",
          "Xiaomi",
          "TCL",
          "Philips",
          "Smart TV",
        ],
      },
      {
        id: "headphones",
        name: "НАУШНИКИ",
        items: [
          "AirPods Pro",
          "Sony WH-1000XM5",
          "Bose QuietComfort",
          "Sennheiser HD",
          "JBL Tune",
        ],
      },
      {
        id: "speakers",
        name: "КОЛОНКИ",
        items: [
          "HomePod",
          "Sonos One",
          "JBL Charge",
          "Bose SoundLink",
          "Marshall Acton",
        ],
      },
    ],
  },
  {
    id: "climate",
    name: "Климатическая техника",
    nameUz: "Iqlim texnikasi",
    subcategories: [
      {
        id: "conditioners",
        name: "КОНДИЦИОНЕРЫ",
        items: ["Настенные", "Мобильные", "Мульти-сплит системы"],
      },
      {
        id: "heaters",
        name: "ОБОГРЕВАТЕЛИ",
        items: ["Масляные", "Конвекторы", "Инфракрасные"],
      },
      {
        id: "fans",
        name: "ВЕНТИЛЯТОРЫ",
        items: ["Напольные", "Настольные", "Потолочные"],
      },
    ],
  },
  {
    id: "home-appliances",
    name: "Техника для дома",
    nameUz: "Uy uchun texnika",
    subcategories: [
      {
        id: "vacuum",
        name: "ПЫЛЕСОСЫ",
        items: ["Роботы-пылесосы", "Вертикальные", "Моющие"],
      },
      {
        id: "washing",
        name: "СТИРАЛЬНЫЕ МАШИНЫ",
        items: ["Автоматические", "Полуавтоматические"],
      },
      {
        id: "ironing",
        name: "УТЮГИ",
        items: ["Паровые", "Беспроводные"],
      },
    ],
  },
  {
    id: "office",
    name: "Офисная техника",
    nameUz: "Ofis texnikasi",
    subcategories: [
      {
        id: "printers",
        name: "ПРИНТЕРЫ",
        items: ["Лазерные", "Струйные", "МФУ"],
      },
      {
        id: "scanners",
        name: "СКАНЕРЫ",
        items: ["Планшетные", "Протяжные"],
      },
    ],
  },
  {
    id: "kitchen",
    name: "Техника для кухни",
    nameUz: "Oshxona uchun texnika",
    subcategories: [
      {
        id: "refrigerators",
        name: "ХОЛОДИЛЬНИКИ",
        items: ["Однокамерные", "Двухкамерные", "Side-by-Side"],
      },
      {
        id: "stoves",
        name: "ПЛИТЫ",
        items: ["Газовые", "Электрические", "Индукционные"],
      },
      {
        id: "coffee",
        name: "КОФЕМАШИНЫ",
        items: ["Капсульные", "Рожковые", "Автоматические"],
      },
    ],
  },
];
