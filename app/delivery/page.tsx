import type { Metadata } from "next";
import { PageShell } from "../components/layout";
import DeliveryPage from "../components/pages/DeliveryPage";

export const metadata: Metadata = {
  title: "Доставка й оплата",
  description:
    "Доставка Новою поштою по Україні та за кордон, оплата, самовивіз і примірка в ательє Vikky Doch у Кропивницькому.",
  alternates: { canonical: "/delivery" },
};

export default function Page() {
  return (
    <PageShell>
      <DeliveryPage />
    </PageShell>
  );
}
