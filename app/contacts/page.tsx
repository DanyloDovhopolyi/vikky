import type { Metadata } from "next";
import { PageShell } from "../components/layout";
import ContactsPage from "../components/pages/ContactsPage";

export const metadata: Metadata = {
  title: "Контакти",
  description:
    "Ательє Vikky Doch у Кропивницькому: вул. Пашутінська, 57а. Пн–Пт 10:00–17:00. Телефон, Telegram, Instagram.",
  alternates: { canonical: "/contacts" },
};

export default function Page() {
  return (
    <PageShell>
      <ContactsPage />
    </PageShell>
  );
}
