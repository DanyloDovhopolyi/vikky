"use client";

import { PageShell } from "./components/layout";
import {
  Hero,
  About,
  Course,
  Instagram,
  Services,
  Prices,
  Works,
  Faq,
  Contacts,
} from "./components/sections";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Services />
      <Course />
      <Prices />
      <Works />
      <About />
      <Faq />
      <Instagram />
      <Contacts />
    </PageShell>
  );
}
