/**
 * Looks (образи): a dressed mannequin photo plus the catalogue items on it.
 * PROTOTYPE data: one real look («Марта»), the other categories are empty
 * until the atelier photographs them.
 *
 * The photo is clean (no printed labels): callouts, garment highlights and
 * the "taken off" state are drawn over it by LookStage from the geometry on
 * each item.
 */

import { findProduct, type Product } from "./products";

export type LookCategory = {
  slug: string;
  name: string;
  /** One line under the name on the category tile. */
  blurb: string;
};

export type LookItem = {
  /** Product slug from data/products.ts. */
  product: string;
  /** Short name for the callout: «Піджак», not the full product name. */
  short: string;
  /**
   * Everything below is in pixels of the look photo.
   * shape: outline(s) of the garment on the form, "x,y x,y …" polygons;
   * dot: where the callout touches the garment;
   * leader: the callout line from the dot out to the label, as points;
   * label: the outer end of the leader (the name sits on it, the price under
   *        it); side says which edge of the photo the label hangs from.
   */
  shape: string[];
  dot: [number, number];
  leader: [number, number][];
  label: { x: number; y: number; side: "left" | "right" };
};

export type Look = {
  slug: string;
  category: string;
  name: string;
  description: string;
  photo: { src: string; width: number; height: number; alt: string };
  /** Bundle discount when every in-stock item of the look is bought, in %. */
  discount: number;
  items: LookItem[];
};

export const lookCategories: LookCategory[] = [
  { slug: "klasychni", name: "Класичні", blurb: "Костюми й жакети для роботи та зустрічей" },
  { slug: "povsiakdenni", name: "Повсякденні", blurb: "Зручні речі, які легко поєднувати" },
  { slug: "sviatkovi", name: "Святкові", blurb: "Для свят, фотосесій і подій" },
  { slug: "vechirni-sukni", name: "Вечірні сукні", blurb: "Сукні по фігурі для вечора" },
];

export const looks: Look[] = [
  {
    slug: "marta",
    category: "klasychni",
    name: "Марта",
    description:
      "Шоколадний костюм із піджака й спідниці-олівця, молочна блуза з драпіруванням і шовкова хустинка. Кожну річ можна взяти окремо або підігнати під ваші мірки.",
    photo: {
      src: "/images/looks/marta-look.jpg",
      width: 853,
      height: 1150,
      alt: "Манекен в образі «Марта»: шоколадний піджак і спідниця, молочна блуза, хустинка в смужку",
    },
    discount: 5,
    items: [
      {
        product: "khustynka-marta",
        short: "Хустинка",
        shape: ["371,158 397,168 419,177 456,187 480,190 509,200 528,195 552,212 563,254 576,318 589,398 579,424 563,401 544,350 522,296 509,257 488,236 448,225 408,214 379,200 368,177"],
        dot: [536, 201],
        leader: [[536, 201], [548, 190], [556, 183], [565, 175], [575, 169], [590, 162], [605, 159], [838, 159]],
        label: { x: 838, y: 159, side: "right" },
      },
      {
        product: "bluza-marta",
        short: "Блуза",
        shape: ["379,200 408,214 448,225 488,236 509,257 490,289 487,350 482,430 479,526 355,526 352,446 342,350 336,289 349,241 365,209"],
        dot: [342, 411],
        leader: [[342, 411], [336, 402], [328, 392], [315, 377], [300, 362], [285, 348], [270, 337], [250, 326], [230, 319], [215, 317], [15, 316]],
        label: { x: 15, y: 316, side: "left" },
      },
      {
        product: "pidzhak-marta",
        short: "Піджак",
        shape: [
          "346,195 320,212 256,241 237,289 224,398 205,542 179,702 152,790 147,814 189,827 240,817 272,838 339,843 349,766 355,622 355,526 352,446 342,350 336,289 349,241 365,209",
          "509,257 528,241 552,230 579,241 605,264 613,350 624,510 640,622 669,766 688,814 656,830 616,827 592,846 552,849 552,766 552,622 509,574 480,529 482,430 487,350 490,289",
        ],
        dot: [606, 538],
        leader: [[606, 538], [612, 528], [620, 516], [630, 502], [640, 490], [650, 479], [660, 471], [672, 464], [685, 461], [838, 461]],
        label: { x: 838, y: 461, side: "right" },
      },
      {
        product: "spidnytsia-marta",
        short: "Спідниця",
        shape: ["349,526 480,526 509,574 549,622 552,766 552,849 563,894 576,990 509,998 416,1003 328,998 264,990 272,838 339,843 349,766 355,622"],
        dot: [303, 894],
        leader: [[303, 894], [298, 896], [290, 899], [280, 903], [270, 906], [260, 908], [250, 910], [240, 912], [15, 913]],
        label: { x: 15, y: 913, side: "left" },
      },
    ],
  },
];

export const getLookCategory = (slug: string) =>
  lookCategories.find((c) => c.slug === slug);

export const getLooksIn = (category: string) =>
  looks.filter((l) => l.category === category);

export const getLook = (category: string, slug: string) =>
  looks.find((l) => l.category === category && l.slug === slug);

export const lookHref = (l: Pick<Look, "category" | "slug">) =>
  `/looks/${l.category}/${l.slug}`;

/* ── Pricing shared by the look page and the cart ── */


export const lookProducts = (look: Look) =>
  look.items
    .map((i) => ({ item: i, product: findProduct(i.product) }))
    .filter((x): x is { item: LookItem; product: Product } => !!x.product);

/** Items that can be bought right now (some size in stock). */
export const availableSlugs = (look: Look) =>
  lookProducts(look)
    .filter(({ product }) => product.variants[0].inStock.length > 0)
    .map(({ product }) => product.slug);

/**
 * The bundle discount applies when the chosen items cover every item of the
 * look that is in stock (at least two of them).
 */
export const bundleApplies = (look: Look, chosenSlugs: string[]) => {
  const need = availableSlugs(look);
  return need.length >= 2 && need.every((s) => chosenSlugs.includes(s));
};

export const discounted = (sum: number, percent: number) =>
  Math.round((sum * (100 - percent)) / 100);
