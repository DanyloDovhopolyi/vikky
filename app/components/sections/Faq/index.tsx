"use client";

import { useId, useState } from "react";
import styled from "styled-components";
import { motion } from "motion/react";
import { theme } from "@/app/styles/theme";
import { Container, Section } from "@/app/components/ui";
import { useTranslations } from "@/app/i18n";
import { JsonLd, faqJsonLd } from "@/app/lib/jsonLd";
import { Split, Aside, SectionTitle } from "../shared";

const FaqSection = styled(Section)`
  background-color: ${theme.colors.background.paper};
`;

const List = styled.div`
  border-top: 1px solid ${theme.colors.primary.main};
`;

const Item = styled.div`
  border-bottom: 1px solid ${theme.colors.secondary.dark};
`;

const Question = styled.button`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${theme.spacing.lg};
  width: 100%;
  padding: ${theme.spacing.lg} 0;
  background: none;
  border: 0;
  text-align: left;
  font-family: ${theme.typography.fontFamily.heading};
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  cursor: pointer;
  transition: color ${theme.transitions.fast};

  &:hover,
  &[aria-expanded="true"] {
    color: ${theme.colors.primary.main};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accent.main};
    outline-offset: 4px;
  }
`;

const Plus = styled(motion.span)`
  flex-shrink: 0;
  font-family: ${theme.typography.fontFamily.body};
  font-size: ${theme.typography.fontSize.xl};
  line-height: 1;
  color: ${theme.colors.primary.main};
`;

const Answer = styled(motion.div)`
  overflow: hidden;
  height: 0;
  opacity: 0;

  p {
    max-width: 62ch;
    padding-bottom: ${theme.spacing.lg};
    color: ${theme.colors.text.secondary};
    line-height: ${theme.typography.lineHeight.relaxed};
  }
`;

const ease = [0.22, 1, 0.36, 1] as const;

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <Item>
      <h3>
        <Question
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
        >
          {q}
          <Plus
            aria-hidden="true"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: "spring", bounce: 0.3, visualDuration: 0.3 }}
          >
            +
          </Plus>
        </Question>
      </h3>
      <Answer
        id={id}
        inert={!open}
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: {
            height: "auto",
            opacity: 1,
            transition: {
              height: { duration: 0.35, ease },
              opacity: { duration: 0.25, delay: 0.08 },
            },
          },
          closed: {
            height: 0,
            opacity: 0,
            transition: {
              height: { duration: 0.28, ease },
              opacity: { duration: 0.12 },
            },
          },
        }}
      >
        <p>{a}</p>
      </Answer>
    </Item>
  );
}

export default function Faq() {
  const t = useTranslations();

  return (
    <FaqSection id="faq">
      <JsonLd data={faqJsonLd(t.faq.items)} />
      <Container>
        <Split>
          <Aside>
            <SectionTitle>{t.faq.title}</SectionTitle>
          </Aside>
          <List>
            {t.faq.items.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </List>
        </Split>
      </Container>
    </FaqSection>
  );
}
