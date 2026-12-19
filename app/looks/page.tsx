import type { Metadata } from "next";
import { PageShell } from "../components/layout";
import { LooksIndex } from "../components/pages/LooksPage";

export const metadata: Metadata = {
  title: "Образи",
  description:
    "Готові образи від ательє Vikky Doch: класичні, повсякденні, святкові та вечірні. Беріть увесь образ зі знижкою або окремі речі.",
};

export default function Page() {
  return (
    <PageShell>
      <LooksIndex />
    </PageShell>
  );
}
