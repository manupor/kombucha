export type Flavor = {
  id: "jamaica" | "mango";
  slug: string;
  index: string;
  word: string;
  name: string;
  descriptors: string;
  summary: string;
  can: string;
  canBack: string;
  label: string;
  bg: string;
  accent: string;
  soft: string;
  icon: string;
  scene: string;
  heroes: { name: string; attrs: string; text: string; ink: string }[];
  ingredients: string;
  nutrition: { label: string; value: string }[];
  registry: string;
};

export const flavors: Flavor[] = [
  {
    id: "jamaica",
    slug: "jamaica-maracuya",
    index: "01",
    word: "JAMAICA",
    name: "Jamaica & Maracuyá",
    descriptors: "Vitalidad · Equilibrio · Armonía",
    summary:
      "La riqueza antioxidante de la jamaica, el maracuyá, la tradición digestiva de la juanilama y las cualidades naturales del hongo cola de pavo.",
    can: "/img/can-jamaica.webp",
    canBack: "/img/can-jamaica-back.webp",
    label: "/img/label-jamaica.webp",
    bg: "#F4C9D7",
    accent: "#A0184E",
    soft: "#F9E1E8",
    icon: "jaguar",
    scene: "/img/scene-jaguar.jpg",
    heroes: [
      { name: "Jamaica", attrs: "Antioxidantes · Vitalidad", text: "Rica en antioxidantes naturales, asociados al cuidado de las células y la salud del corazón.", ink: "hibiscus" },
      { name: "Maracuyá", attrs: "Calma · Equilibrio", text: "Una fuente natural de vitaminas y antioxidantes que complementan una alimentación equilibrada.", ink: "maracuya" },
      { name: "Juanilama", attrs: "Ligereza · Armonía", text: "Tradicionalmente utilizada para favorecer la digestión y el bienestar estomacal.", ink: "passionflower" },
      { name: "Cola de pavo", attrs: "Defensas · Equilibrio", text: "Un hongo valorado por sus compuestos naturales vinculados al bienestar del sistema inmunitario.", ink: "mushroom" },
      { name: "Kombucha", attrs: "Digestión · Bienestar", text: "Una fermentación viva con microorganismos y ácidos naturales asociados al bienestar intestinal.", ink: "flower2" },
    ],
    ingredients:
      "Agua, flor de jamaica, mango, maracuyá, juanilama, hongo cola de pavo (Trametes versicolor), azúcar orgánica, cáscara de café, limón, inóculo de kombucha.",
    nutrition: [
      { label: "Energía", value: "88 kcal" },
      { label: "Grasas totales", value: "0 g" },
      { label: "Carbohidratos totales", value: "22 g" },
      { label: "Proteínas", value: "0,2 g" },
      { label: "Sodio", value: "6,2 mg" },
    ],
    registry: "AS-CR-26-27954",
  },
  {
    id: "mango",
    slug: "mango-diente-de-leon",
    index: "02",
    word: "MANGO",
    name: "Mango & Diente de León",
    descriptors: "Renovación · Vitalidad · Claridad",
    summary:
      "La riqueza nutricional del mango, las cualidades digestivas del diente de león y el cardamomo, y la singularidad del hongo melena de león.",
    can: "/img/can-mango.webp",
    canBack: "/img/can-mango-back.webp",
    label: "/img/label-mango.webp",
    bg: "#F8D7B4",
    accent: "#E07A3C",
    soft: "#FBE9D6",
    icon: "hummingbird",
    scene: "/img/scene-toucan.jpg",
    heroes: [
      { name: "Diente de león", attrs: "Limpieza · Renovación", text: "Una planta tradicionalmente utilizada para favorecer la digestión y el bienestar del hígado.", ink: "flower2" },
      { name: "Mango", attrs: "Vitalidad · Plenitud", text: "Rico en vitaminas y antioxidantes que contribuyen al cuidado de las células y las defensas naturales.", ink: "maracuya" },
      { name: "Cardamomo", attrs: "Ligereza · Activación", text: "Una especia tradicionalmente utilizada para facilitar la digestión y aliviar la sensación de pesadez.", ink: "cacao" },
      { name: "Melena de león", attrs: "Claridad · Enfoque", text: "Un hongo de especial interés por sus cualidades relacionadas con la memoria y el bienestar mental.", ink: "mushroom" },
      { name: "Kombucha", attrs: "Digestión · Bienestar", text: "Una fermentación viva con microorganismos y ácidos naturales asociados al bienestar intestinal.", ink: "passionflower" },
    ],
    ingredients:
      "Agua, diente de león (Taraxacum officinale), jugo de limón, jugo de naranja, mango, azúcar orgánica, hongo melena de león (Hericium erinaceus), cáscara de café, inóculo de kombucha, cardamomo.",
    nutrition: [
      { label: "Energía", value: "78 kcal" },
      { label: "Grasas totales", value: "0 g" },
      { label: "Carbohidratos totales", value: "19,5 g" },
      { label: "Proteínas", value: "0 g" },
      { label: "Sodio", value: "4 mg" },
    ],
    registry: "AS-CR-26-27950",
  },
];

export const flavorHref = (f: Flavor) => `/coleccion/${f.slug}`;

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Colección", href: "/coleccion" },
  { label: "Nuestra esencia", href: "/nuestra-esencia" },
  { label: "Encuéntranos", href: "/encuentranos" },
  { label: "Contacto", href: "/contacto" },
];

export const pillars = [
  { t: "Frutas tropicales", d: "Vitaminas, antioxidantes y vitalidad.", bg: "#F7E0A0", ink: "maracuya" },
  { t: "Botánicos funcionales", d: "Sabiduría ancestral y bienestar natural.", bg: "#CFE3D3", ink: "passionflower" },
  { t: "Hongos funcionales", d: "Cualidades naturales que enriquecen nuestro bienestar.", bg: "#F2C2A8", ink: "mushroom" },
  { t: "Fermentación viva", d: "Cultivos vivos y riqueza natural.", bg: "#D9E4EC", ink: "flower2" },
];

export const expressions = [
  { t: "Frutas", k: "Creación y abundancia", d: "Cada semilla guarda la promesa de una nueva vida.", img: "/img/scene-fruits.jpg", alt: "Maracuyá, flor de pasión y frutas tropicales" },
  { t: "Botánicos", k: "Inteligencia y equilibrio", d: "La sabiduría de las plantas y su ancestral conexión con nuestro bienestar.", img: "/img/scene-hummingbird.jpg", alt: "Colibrí entre hojas y flores" },
  { t: "Hongos", k: "Sabiduría y conexión", d: "La sabiduría de la tierra que conecta y regenera la vida.", img: "/img/scene-mushroom.jpg", alt: "Hongos y vegetación del bosque" },
  { t: "Fermentación", k: "Vida y transformación", d: "La extraordinaria capacidad de la naturaleza de transformar y renovar la vida.", img: "", alt: "" },
  { t: "Intención", k: "Amor y creación consciente", d: "El amor que da sentido a todo lo que creamos.", img: "/img/scene-volcano.jpg", alt: "Volcán, tucán y perezoso entre la vegetación de Costa Rica" },
];

export const origin = [
  { img: "/img/scene-jaguar.jpg", alt: "Jaguar entre flores de jamaica" },
  { img: "/img/scene-toucan.jpg", alt: "Tucán sobre una rama tropical" },
  { img: "/img/scene-sloth.jpg", alt: "Perezoso y colibrí entre hojas" },
  { img: "/img/scene-cacao.jpg", alt: "Cacao, naranja y flores tropicales" },
  { img: "/img/scene-volcano.jpg", alt: "Volcán costarricense rodeado de vegetación" },
];

export const faqs = [
  { q: "¿Qué es la kombucha?", a: "Una bebida fermentada que adquiere su carácter refrescante gracias a la transformación natural de sus ingredientes mediante cultivos vivos." },
  { q: "¿Qué hace diferente a Alma Pura?", a: "Combinamos frutas tropicales, botánicos y hongos funcionales seleccionados por sus cualidades naturales. Cada receta reúne ingredientes con una identidad propia, inspirada en diferentes dimensiones del bienestar." },
  { q: "¿Está pasteurizada?", a: "No. Nuestra kombucha es artesanal y no pasteurizada." },
  { q: "¿Cómo debo conservarla?", a: "Mantener refrigerada a 4 °C." },
  { q: "¿Dónde puedo encontrar Alma Pura?", a: "Descubre los establecimientos donde estamos presentes en la sección Encuéntranos.", link: "/encuentranos" },
];

export type Stockist = { name: string; location: string; zone: string; category: string; maps?: string; waze?: string; formats?: string };
export const stockists: Stockist[] = [];

export const contact = {
  email: "hola@almapurakombucha.com",
  whatsapp: "",
  socials: [] as { label: string; href: string }[],
  address: "100 m S y 50 m E de Coopetarrazú, San Marcos de Tarrazú",
  producer: "Producido por Agua Santa S.R.L. para Alma Pura Kombucha",
};
