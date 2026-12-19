/*
 * Delivery, payment and fit terms: one source for the product page, the
 * cart and /delivery.
 *
 * DRAFT: written in general terms until the atelier confirms the real ones
 * (carrier for abroad, prepayment share, returns). Do not add numbers or
 * promises here that the owner has not confirmed.
 */

export type DeliveryTerm = {
  id: "delivery" | "abroad" | "payment" | "pickup" | "fit";
  /** Short key shown in the compact block. */
  title: string;
  /** One line for the compact block on product and cart. */
  short: string;
  /** Full text for /delivery. */
  text: string;
};

export const DELIVERY_TERMS: DeliveryTerm[] = [
  {
    id: "delivery",
    title: "Доставка",
    short: "Новою поштою по всій Україні",
    text: "Відправляємо Новою поштою у відділення, поштомат або кур'єром. Готові речі надсилаємо після підтвердження замовлення, пошиті — одразу як будуть готові. Доставку оплачуєте за тарифами перевізника.",
  },
  {
    id: "abroad",
    title: "За кордон",
    short: "Відправляємо й за кордон",
    text: "Надсилаємо замовлення за кордон. Вартість і термін доставки порахуємо перед відправкою, залежно від країни.",
  },
  {
    id: "payment",
    title: "Оплата",
    short: "Узгоджуємо в месенджері перед відправкою",
    text: "Після замовлення ми напишемо вам, підтвердимо розмір і наявність та надішлемо реквізити. Для речей, які шиємо під вас, потрібна передоплата.",
  },
  {
    id: "pickup",
    title: "Самовивіз і примірка",
    short: "Можна забрати й приміряти в ательє",
    text: "У Кропивницькому можна забрати замовлення в ательє й одразу приміряти. Якщо потрібно, підженемо на місці.",
  },
  {
    id: "fit",
    title: "Якщо не сяде",
    short: "Підженемо по вашій фігурі",
    text: "Ми шиємо самі, тому можемо підігнати річ під вашу фігуру. Напишіть нам, що не так, і ми підкажемо, як це виправити.",
  },
];

/** The three lines shown next to the buy button. */
export const DELIVERY_SHORT = DELIVERY_TERMS.filter((t) =>
  (["delivery", "payment", "fit"] as const).includes(
    t.id as "delivery" | "payment" | "fit",
  ),
);
