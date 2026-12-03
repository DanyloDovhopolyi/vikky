"use client";

import { Container } from "@/app/components/ui";
import { useTranslations } from "@/app/i18n";
import {
  AboutSection,
  AboutContainer,
  PrinciplesTitle,
  Principles,
  Principle,
} from "./styles";
import { AboutImage, AboutContent } from "./components";

export default function About() {
  const t = useTranslations();
  const p = t.philosophy;

  return (
    <AboutSection id="about">
      <Container>
        <AboutContainer>
          <AboutImage />
          <AboutContent />
        </AboutContainer>

        <PrinciplesTitle>{p.title}</PrinciplesTitle>
        <Principles>
          {p.items.map((item) => (
            <Principle key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </Principle>
          ))}
        </Principles>
      </Container>
    </AboutSection>
  );
}
