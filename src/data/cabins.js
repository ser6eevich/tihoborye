import { assetPath } from "../utils/paths.js";

export const cabins = [
  {
    id: "duo",
    name: "A-frame «Тихий»",
    shortName: "«Тихий»",
    tag: "Для двоих",
    description: "Для двух дней без расписания — панорамное окно, камин и личный чан среди сосен.",
    longDescription: "Небольшой отдельный A-frame для тех, кто хочет исчезнуть из города вдвоём. На первом этаже — кухня, камин и гостиная с панорамным окном, на антресоли — кровать с видом на сосны. Чан стоит прямо у террасы и скрыт от соседних домов.",
    image: assetPath("assets/cabin-duo-v3.jpg"),
    imageWidth: 560,
    imageHeight: 700,
    capacity: 2,
    capacityLabel: "2 гостя",
    bedrooms: 1,
    beds: "1 спальня",
    area: "42 м²",
    price: 8900,
    location: "Сосновый бор · участок 0,4 га",
    availableDates: ["20", "21", "22", "23", "27", "28"],
    blockedDates: ["2026-08-24", "2026-08-25", "2026-08-29", "2026-08-30"],
  },
  {
    id: "pine",
    name: "Дом «Сосны»",
    shortName: "«Сосны»",
    tag: "С семьёй",
    description: "Светлый дом с длинной террасой, сауной и местом для неспешного общего ужина.",
    longDescription: "Одноэтажный дом, где всем удобно быть рядом: две изолированные спальни, большая кухня-гостиная и длинная крытая терраса. В отдельном тёплом модуле — сауна, а за домом начинается короткая лесная тропа.",
    image: assetPath("assets/cabin-pine.jpg"),
    imageWidth: 1122,
    imageHeight: 1402,
    capacity: 4,
    capacityLabel: "до 4 гостей",
    bedrooms: 2,
    beds: "2 спальни",
    area: "78 м²",
    price: 13900,
    location: "У лесной тропы · участок 0,7 га",
    availableDates: ["20", "21", "25", "26", "27", "30"],
    blockedDates: ["2026-08-26", "2026-08-27", "2026-08-28", "2026-08-31"],
  },
  {
    id: "gathering",
    name: "Дом «Вместе»",
    shortName: "«Вместе»",
    tag: "Для компании",
    description: "Большая гостиная, общий стол и отдельные спальни — чтобы собраться компанией и не тесниться.",
    longDescription: "Дом для длинных разговоров и больших ужинов: двусветная гостиная, четыре спальни, два санузла и стол на восемь человек. На террасе — костровая чаша, чан и место, где можно провести весь вечер.",
    image: assetPath("assets/cabin-gathering.jpg"),
    imageWidth: 1122,
    imageHeight: 1402,
    capacity: 8,
    capacityLabel: "до 8 гостей",
    bedrooms: 4,
    beds: "4 спальни",
    area: "146 м²",
    price: 21900,
    location: "На краю поляны · участок 1,1 га",
    availableDates: ["20", "24", "25", "26", "30", "31"],
    blockedDates: ["2026-08-24", "2026-08-25", "2026-08-29", "2026-08-31"],
  },
];

export const includedExperiences = [
  {
    number: "01",
    title: "Горячий чан",
    copy: "Растопим к вашему приезду. Дрова, полотенца и повторный нагрев уже включены.",
    image: assetPath("assets/included-hot-tub.jpg"),
    imageWidth: 1536,
    imageHeight: 1024,
  },
  {
    number: "02",
    title: "Свой кусочек леса",
    copy: "У каждого дома отдельный участок без общих дорожек и соседей за забором.",
    image: assetPath("assets/included-forest.jpg"),
    imageWidth: 1536,
    imageHeight: 1024,
  },
  {
    number: "03",
    title: "Всё для завтрака",
    copy: "Хлеб, яйца, варенье и кофе ждут внутри. На кухне есть посуда и всё для ужина.",
    image: assetPath("assets/included-breakfast.jpg"),
    imageWidth: 1536,
    imageHeight: 1024,
  },
];

export const formatPrice = (price) => new Intl.NumberFormat("ru-RU").format(price);

export function daysBetween(start, end) {
  const from = new Date(`${start}T12:00:00`);
  const to = new Date(`${end}T12:00:00`);
  return Math.max(1, Math.round((to - from) / 86400000));
}
