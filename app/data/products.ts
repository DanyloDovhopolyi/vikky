/**
 * PROTOTYPE catalogue data. Names, prices, sizes and stock below are sample
 * values for the design prototype, not real offers: replace them before the
 * catalogue is linked from the live site.
 *
 * Catalogue tree (all plain text until the last step):
 *   Section (Жіночий одяг)  ->  Category (Спортивні костюми)  ->  Products
 *
 * Model: a product has colour variants. Each variant has its own photos and
 * a list of sizes that are physically in stock (usually one piece per size).
 * Any size or colour that is not in stock can be ordered; it is made in
 * `leadTime`.
 */

export const SIZES = ["XS", "S", "M", "L", "XL"] as const;
export type Size = (typeof SIZES)[number];
/** Size value for accessories that come in one size. */
export const ONE_SIZE = "ONE" as const;

export type Variant = {
  id: string;
  name: string;
  /** Swatch colour, taken from the fabric. */
  hex: string;
  /** Photos of this colour; the first one is the cover. */
  images: string[];
  /** Sizes that are in stock right now (one piece each); ONE_SIZE for accessories. */
  inStock: (Size | typeof ONE_SIZE)[];
};

export type Section = {
  slug: string;
  name: string;
};

export type Category = {
  /** Slug of the section it belongs to. */
  section: string;
  slug: string;
  name: string;
};

export type Product = {
  slug: string;
  name: string;
  section: string;
  category: string;
  /** Price in UAH. */
  price: number;
  description: string;
  details: string[];
  /** Production time for anything that is not in stock. */
  leadTime: string;
  /** Accessories (scarf, belt): no size choice. */
  oneSize?: boolean;
  /** Shown with a "новинка" tag in the grid. */
  isNew?: boolean;
  variants: Variant[];
};

export const sections: Section[] = [
  { slug: "zhinochyi-odyag", name: "Жінкам" },
  { slug: "cholovichyi-odyag", name: "Чоловікам" },
  { slug: "dytiachyi-odyag", name: "Дітям" },
];

export const categories: Category[] = [
  { section: "zhinochyi-odyag", slug: "sukni", name: "Сукні" },
  { section: "zhinochyi-odyag", slug: "zhakety", name: "Жакети" },
  { section: "zhinochyi-odyag", slug: "bluzy", name: "Блузи" },
  { section: "zhinochyi-odyag", slug: "spidnytsi", name: "Спідниці" },
  { section: "zhinochyi-odyag", slug: "aksesuary", name: "Аксесуари" },
  {
    section: "zhinochyi-odyag",
    slug: "sportyvni-kostyumy",
    name: "Спортивні костюми",
  },
  { section: "zhinochyi-odyag", slug: "verkhniy-odyag", name: "Верхній одяг" },
  { section: "zhinochyi-odyag", slug: "pizhamy", name: "Піжами" },
  {
    section: "cholovichyi-odyag",
    slug: "sportyvni-kostyumy",
    name: "Спортивні костюми",
  },
  { section: "cholovichyi-odyag", slug: "verkhniy-odyag", name: "Верхній одяг" },
  {
    section: "dytiachyi-odyag",
    slug: "sportyvni-kostyumy",
    name: "Спортивні костюми",
  },
  { section: "dytiachyi-odyag", slug: "verkhniy-odyag", name: "Верхній одяг" },
];

export const products: Product[] = [
  {
    slug: "pidzhak-marta",
    name: "Піджак прямого крою",
    section: "zhinochyi-odyag",
    category: "zhakety",
    price: 2890,
    description:
      "Однобортний піджак із костюмної вовни, плечі з легкою посадкою. Довжина до середини стегна.",
    details: ["Костюмна вовна", "Віскозна підкладка", "Кишені з клапанами"],
    leadTime: "10–14 днів",
    isNew: true,
    variants: [
      {
        id: "chocolate",
        name: "Шоколадний",
        hex: "#3B2418",
        images: ["/images/products/marta-pidzhak-v2.jpg"],
        inStock: ["S", "M"],
      },
    ],
  },
  {
    slug: "bluza-marta",
    name: "Блуза з драпіруванням",
    section: "zhinochyi-odyag",
    category: "bluzy",
    price: 1350,
    description:
      "Шовковиста блуза з мʼякою драпіровкою біля горловини. Носиться навипуск і під пояс.",
    details: ["Віскозний шовк", "Драпірування «хомут»", "Вільна посадка"],
    leadTime: "5–7 днів",
    isNew: true,
    variants: [
      {
        id: "milk",
        name: "Молочний",
        hex: "#EFE3CF",
        images: ["/images/products/marta-bluza-v2.jpg"],
        inStock: ["XS", "S", "M", "L"],
      },
    ],
  },
  {
    slug: "spidnytsia-marta",
    name: "Спідниця-олівець",
    section: "zhinochyi-odyag",
    category: "spidnytsi",
    price: 1490,
    description:
      "Пряма спідниця до коліна з тієї ж вовни, що й піджак. Висока посадка, шліца ззаду.",
    details: ["Костюмна вовна", "Потайна блискавка", "Шліца ззаду"],
    leadTime: "7–10 днів",
    variants: [
      {
        id: "chocolate",
        name: "Шоколадний",
        hex: "#3B2418",
        images: ["/images/products/marta-spidnytsia-v2.jpg"],
        inStock: [],
      },
    ],
  },
  {
    slug: "khustynka-marta",
    name: "Шовкова хустинка",
    section: "zhinochyi-odyag",
    category: "aksesuary",
    price: 590,
    description:
      "Квадратна хустинка 70×70 см у смужку. Зав'язується на шиї, на сумці або в волоссі.",
    details: ["Шовк", "Ручна підрубка країв", "70×70 см"],
    leadTime: "3–5 днів",
    oneSize: true,
    variants: [
      {
        id: "stripe",
        name: "Шоколад у смужку",
        hex: "#7A4A32",
        images: ["/images/products/marta-khustynka-v2.jpg"],
        inStock: [ONE_SIZE],
      },
    ],
  },
  {
    slug: "vechirnya-sukniya",
    name: "Вечірня сукня",
    section: "zhinochyi-odyag",
    category: "sukni",
    price: 4800,
    description:
      "Силует, який сидить по фігурі. Шиється на вашу посадку, тому коригування довжини й розміру включені.",
    details: ["Щільна костюмна тканина", "Підкладка", "Потайна блискавка"],
    leadTime: "10–14 днів",
    variants: [
      {
        id: "black",
        name: "Чорний",
        hex: "#1f1b19",
        images: ["/images/works/black.jpg"],
        inStock: ["S", "M"],
      },
      {
        id: "white",
        name: "Молочний",
        hex: "#efe7da",
        images: ["/images/works/white.jpg"],
        inStock: ["M"],
      },
      {
        id: "red",
        name: "Червоний",
        hex: "#8e1b1f",
        images: ["/images/works/red.jpg"],
        inStock: [],
      },
    ],
  },
  {
    slug: "sportyvnyi-kostyum-uteplenyi",
    name: "Спортивний костюм утеплений",
    section: "zhinochyi-odyag",
    category: "sportyvni-kostyumy",
    price: 2900,
    description:
      "Худі й штани вільного крою з м'якого трикотажу з начосом. Тримає тепло й форму після прання.",
    details: ["Трикотаж із начосом", "Кишені в швах", "Вільний крій"],
    leadTime: "7–10 днів",
    variants: [
      {
        id: "burgundy",
        name: "Бордовий",
        hex: "#6b1220",
        images: ["/images/instagram/preview1.jpg"],
        inStock: ["S", "M"],
      },
    ],
  },
  {
    slug: "sportyvnyi-kostyum-svitshot",
    name: "Спортивний костюм зі свитшотом",
    section: "cholovichyi-odyag",
    category: "sportyvni-kostyumy",
    price: 3100,
    description:
      "Свитшот із контрастними смужками й прямі штани. Трикотаж із начосом, не втрачає форму.",
    details: ["Трикотаж із начосом", "Контрастна обробка горловини", "Прямий крій"],
    leadTime: "7–10 днів",
    variants: [
      {
        id: "yellow",
        name: "Жовтий",
        hex: "#e6b012",
        images: ["/images/instagram/preview6.jpg"],
        inStock: ["L"],
      },
    ],
  },
  {
    slug: "palto-vovnyane",
    name: "Пальто вовняне",
    section: "zhinochyi-odyag",
    category: "verkhniy-odyag",
    price: 7600,
    description:
      "Двобортне пальто прямого силуету. Кожне шиється з тканини, яку ви обираєте у нас в ательє.",
    details: ["Вовняна тканина", "Повна підкладка", "Двобортна застібка"],
    leadTime: "14 днів",
    variants: [
      {
        id: "beige",
        name: "Бежевий",
        hex: "#d9c6ab",
        images: ["/images/hero-coat.jpg"],
        inStock: ["S"],
      },
    ],
  },
];

export const getSection = (slug: string) =>
  sections.find((s) => s.slug === slug);

export const getCategory = (sectionSlug: string, slug: string) =>
  categories.find((c) => c.section === sectionSlug && c.slug === slug);

export const getCategoriesIn = (sectionSlug: string) =>
  categories.filter((c) => c.section === sectionSlug);

export const getProductsIn = (sectionSlug: string, categorySlug: string) =>
  products.filter(
    (p) => p.section === sectionSlug && p.category === categorySlug,
  );

export const countInSection = (sectionSlug: string) =>
  products.filter((p) => p.section === sectionSlug).length;

export const getProduct = (
  sectionSlug: string,
  categorySlug: string,
  slug: string,
) =>
  products.find(
    (p) =>
      p.section === sectionSlug &&
      p.category === categorySlug &&
      p.slug === slug,
  );

export const formatPrice = (uah: number) =>
  `${uah.toLocaleString("uk-UA")} грн`;

export const productHref = (p: Pick<Product, "section" | "category" | "slug">) =>
  `/catalog/${p.section}/${p.category}/${p.slug}`;

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Sizes a visitor can pick for this product. */
export const sizesOf = (p: Product): string[] =>
  p.oneSize ? [ONE_SIZE] : [...SIZES];

export const sizeLabel = (size: string) =>
  size === ONE_SIZE ? "Один розмір" : size === "custom" ? "За моїми мірками" : size;

export const isInStock = (v: Variant, size: string) =>
  (v.inStock as string[]).includes(size);

/** Sizes in stock in any colour, in size order («S, M»). */
export const stockSizes = (p: Product): string[] => {
  const have = new Set(p.variants.flatMap((v) => v.inStock as string[]));
  return sizesOf(p).filter((s) => have.has(s));
};

/** Something can be sent right away. */
export const hasStock = (p: Product) => stockSizes(p).length > 0;
