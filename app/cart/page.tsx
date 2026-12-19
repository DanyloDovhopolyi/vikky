import type { Metadata } from "next";
import { PageShell } from "../components/layout";
import CartPage from "../components/pages/CartPage";

export const metadata: Metadata = {
  title: "Кошик",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <PageShell>
      <CartPage />
    </PageShell>
  );
}
