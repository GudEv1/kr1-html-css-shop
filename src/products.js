export const products = [
  {
    id: "orbit",
    name: "Орбита",
    series: "Геометрия",
    price: 1000,
    title: "ORBIT",
    year: "01",
    color: "Киноварь",
    description:
      "Алый диск и строгая сетка. Тёплая охра бумаги смягчает контраст и подчёркивает тонкие линии.",
  },
  {
    id: "wave",
    name: "Частота",
    series: "Ритм",
    price: 1500,
    title: "FREQ.",
    year: "02",
    color: "Кобальт",
    description:
      "Ряды кобальтовых полос меняют направление в центре листа. Рисунок напоминает след звуковой волны.",
  },
  {
    id: "arc",
    name: "Полукруг",
    series: "Геометрия",
    price: 2000,
    title: "ARCO",
    year: "03",
    color: "Шалфей",
    description:
      "Две встречные арки складываются в спокойный силуэт. Глубокий зелёный оттенок соседствует с мягким цветом шалфея.",
  },
];
export const money = (value) =>
  new Intl.NumberFormat("ru-RU").format(value) + " ₽";
