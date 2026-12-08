export type Flavor = {
  id: "jamaica" | "mango";
  index: string;
  word: string;
  name: string;
  short: string;
  tagline: string;
  can: string;
  canBack: string;
  label: string;
  bg: string;
  accent: string;
  soft: string;
  stats: { label: string; value: string }[];
  botanicals: { name: string; latin?: string; benefit: string; ink: string }[];
  ingredients: string;
  price: string;
};

export const flavors: Flavor[] = [
  {
    id: "jamaica",
    index: "01",
    word: "JAMAICA",
    name: "Jamaica & Maracuyá",
    short: "Jamaica",
    tagline: "Floral, ácida y profunda, con el perfume tropical del maracuyá.",
    can: "/img/can-jamaica.webp",
    canBack: "/img/can-jamaica-back.webp",
    label: "/img/label-jamaica.webp",
    bg: "#F4C9D7",
    accent: "#A0184E",
    soft: "#F9E1E8",
    stats: [
      { label: "Energía", value: "88 kcal" },
      { label: "Carbohidratos", value: "22 g" },
      { label: "Fermentación", value: "Viva" },
      { label: "Origen", value: "Tarrazú, CR" },
    ],
    botanicals: [
      { name: "Flor de jamaica", benefit: "Antioxidantes · Vitalidad", ink: "hibiscus" },
      { name: "Maracuyá", benefit: "Calma · Equilibrio", ink: "maracuya" },
      { name: "Juanilama", benefit: "Ligereza · Armonía", ink: "passionflower" },
      { name: "Cola de pavo", latin: "Trametes versicolor", benefit: "Defensas · Equilibrio", ink: "mushroom" },
      { name: "Kombucha", benefit: "Digestión · Bienestar", ink: "flower2" },
    ],
    ingredients:
      "Agua, flor de jamaica, mango, maracuyá, juanilama, hongo cola de pavo (Trametes versicolor), azúcar orgánica, cáscara de café, limón, inóculo de kombucha.",
    price: "₡2 500",
  },
  {
    id: "mango",
    index: "02",
    word: "MANGO",
    name: "Mango & Diente de León",
    short: "Mango",
    tagline: "Dulce, luminosa y herbal, con un final cálido de cardamomo.",
    can: "/img/can-mango.webp",
    canBack: "/img/can-mango-back.webp",
    label: "/img/label-mango.webp",
    bg: "#F8D7B4",
    accent: "#E07A3C",
    soft: "#FBE9D6",
    stats: [
      { label: "Energía", value: "78 kcal" },
      { label: "Carbohidratos", value: "19,5 g" },
      { label: "Fermentación", value: "Viva" },
      { label: "Origen", value: "Tarrazú, CR" },
    ],
    botanicals: [
      { name: "Diente de león", latin: "Taraxacum officinale", benefit: "Limpieza · Renovación", ink: "flower2" },
      { name: "Mango", benefit: "Vitalidad · Plenitud", ink: "maracuya" },
      { name: "Cardamomo", benefit: "Ligereza · Activación", ink: "cacao" },
      { name: "Melena de león", latin: "Hericium erinaceus", benefit: "Claridad · Enfoque", ink: "mushroom" },
      { name: "Kombucha", benefit: "Digestión · Bienestar", ink: "passionflower" },
    ],
    ingredients:
      "Agua, diente de león (Taraxacum officinale), jugo de limón, jugo de naranja, mango, azúcar orgánica, hongo melena de león (Hericium erinaceus), cáscara de café, inóculo de kombucha, cardamomo.",
    price: "₡2 500",
  },
];

export const nav = [
  { label: "Sabores", href: "#sabores" },
  { label: "Tienda", href: "#tienda" },
  { label: "Historia", href: "#proceso" },
  { label: "Dónde comprar", href: "#puntos" },
  { label: "Journal", href: "#journal" },
];

export const contact = {
  email: "hola@almapurakombucha.com",
  web: "almapurakombucha.com",
  phone: "+506 0000 0000",
  address: "100 m S y 50 m E de Coopetarrazú, San Marcos de Tarrazú",
  producer: "Producido por Agua Santa S.R.L. para Alma Pura Kombucha",
};
