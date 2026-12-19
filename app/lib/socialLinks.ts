export const INSTAGRAM_USERNAME = "vikky_doch";

// Official Meta short link that redirects into Instagram Direct (best cross-browser compatibility).
export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_USERNAME}`;

export const INSTAGRAM_PROFILE_URL = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;

// Telegram contact (works reliably inside Instagram in-app browser).
export const TELEGRAM_CHAT_URL = "https://t.me/+380998466361";


export const PHONE_TEL = "tel:+380998466361";

// Public address of the site. Replace with the own domain once it is connected.
export const SITE_URL = "https://vikkydoch.com";

/** Atelier details shown in the menu sheet, footer and /contacts. */
export const ADDRESS = "вул. Пашутінська, 57а, Кропивницький";
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=%D0%B2%D1%83%D0%BB.+%D0%9F%D0%B0%D1%88%D1%83%D1%82%D1%96%D0%BD%D1%81%D1%8C%D0%BA%D0%B0+57%D0%B0+%D0%9A%D1%80%D0%BE%D0%BF%D0%B8%D0%B2%D0%BD%D0%B8%D1%86%D1%8C%D0%BA%D0%B8%D0%B9";
export const HOURS = "Пн–Пт, 10:00–17:00";
export const PHONES = [
  { tel: "tel:+380998466361", label: "+38 099 846 63 61" },
  { tel: "tel:+380991424888", label: "+38 099 142 48 88" },
] as const;

/** Main menu, in the order of the Stitch user-flow map. */
export const MAIN_NAV = [
  { href: "/", label: "Головна" },
  { href: "/catalog", label: "Каталог" },
  { href: "/looks", label: "Образи" },
  { href: "/prices", label: "Прайс" },
  { href: "/sizes", label: "Розмірна сітка" },
  { href: "/delivery", label: "Доставка й оплата" },
  { href: "/contacts", label: "Контакти" },
] as const;
