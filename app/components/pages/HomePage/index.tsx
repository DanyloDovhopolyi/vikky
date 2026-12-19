"use client";

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { motion } from "motion/react";
import { theme } from "@/app/styles/theme";
import {
  Band,
  BandText,
  BandTitle,
  ButtonA,
  ButtonLink,
  LabelTile,
} from "@/app/components/ui/Atelier";
import { categories, products } from "@/app/data/products";
import { setBuyMode } from "@/app/lib/buyMode";
import {
  ADDRESS,
  HOURS,
  INSTAGRAM_DM_URL,
  MAP_URL,
  PHONES,
  TELEGRAM_CHAT_URL,
} from "@/app/lib/socialLinks";
import { InstagramIcon, TelegramIcon } from "@/app/images/icons";
import { LookSketch, NeedleSketch, TagSketch, TapeSketch } from "./Sketches";

/*
 * Home in the order of the reference atelier site: photo hero, what we do,
 * how it works (three steps with large numerals), catalog tiles, prices,
 * contacts on a dark photo band.
 */

/* ── Hero ── */

const Hero = styled.section`
  position: relative;
  height: 100svh;
  min-height: 560px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  color: ${theme.colors.brand.cream};
  background-color: ${theme.colors.brand.ink};
  text-align: center;
  overflow: hidden;

  img {
    object-fit: cover;
    object-position: 50% 30%;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
        to top,
        rgba(42, 27, 20, 0.78) 0%,
        rgba(42, 27, 20, 0.3) 50%,
        rgba(42, 27, 20, 0) 72%
      ),
      linear-gradient(to bottom, rgba(42, 27, 20, 0.35), rgba(42, 27, 20, 0) 18%);
  }
`;

const HeroContent = styled(motion.div)`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 640px;
  padding: 0 ${theme.spacing.lg}
    calc(${theme.spacing["3xl"]} + env(safe-area-inset-bottom));

  h1 {
    color: inherit;
    font-size: clamp(1.625rem, 1.2rem + 2.2vw, 2.75rem);
    line-height: 1.25;
  }

  p {
    max-width: 34ch;
    margin: ${theme.spacing.sm} auto ${theme.spacing.lg};
    color: ${theme.colors.brand.milk};
  }
`;

/*
 * The first choice, framed by what she wants rather than by our process:
 * speed («вже зараз») or fit («ідеально по фігурі»). Browsing stays one
 * quiet link away, so nobody is pushed.
 */
const Choices = styled.div`
  display: grid;
  gap: ${theme.spacing.sm};
  max-width: 420px;
  margin: 0 auto;
  text-align: left;
`;

const Choice = styled(Link)<{ $primary?: boolean }>`
  display: grid;
  gap: 2px;
  min-height: 72px;
  align-content: center;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  color: ${({ $primary }) =>
    $primary ? theme.colors.brand.chocolate : theme.colors.brand.cream};
  background-color: ${({ $primary }) =>
    $primary ? theme.colors.brand.cream : "rgba(42, 27, 20, 0.35)"};
  border: 1px solid ${theme.colors.brand.cream};
  transition: background-color ${theme.transitions.fast};

  &:hover {
    color: ${({ $primary }) =>
      $primary ? theme.colors.brand.chocolate : theme.colors.brand.cream};
    background-color: ${({ $primary }) =>
      $primary ? theme.colors.brand.milk : "rgba(42, 27, 20, 0.55)"};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.brand.cream};
    outline-offset: 3px;
  }

  strong {
    font-size: 1.125rem;
    font-weight: 600;
  }

  span {
    font-size: 0.9375rem;
    line-height: 1.35;
    opacity: 0.9;
  }
`;

const Browse = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: ${theme.touch.min};
  margin-top: ${theme.spacing.xs};
  color: ${theme.colors.brand.milk};
  text-decoration: underline;
  text-decoration-color: ${theme.colors.brand.rose};
  text-underline-offset: 6px;

  &:hover {
    color: ${theme.colors.brand.cream};
  }
`;

/* ── What we do ── */

const Benefits = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${theme.spacing.xl} ${theme.spacing.md};
  max-width: 880px;
  margin: ${theme.spacing["2xl"]} auto 0;

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${theme.spacing.md};
    transition: translate 200ms ease-out;
  }

  /* As on the reference site: each benefit lifts a little under the mouse. */
  @media (hover: hover) and (min-width: ${theme.breakpoints.lg}) and (prefers-reduced-motion: no-preference) {
    li:hover {
      translate: 0 -5px;
    }
  }

  svg {
    width: 100%;
    max-width: 168px;
    height: auto;
    color: ${theme.colors.brand.chocolate};
  }
`;

/* ── How it works ── */

const Steps = styled.ol`
  max-width: 1100px;
  margin: 0 auto;
  border-top: 1px solid ${theme.colors.brand.powder};
  text-align: left;

  @media (min-width: ${theme.breakpoints.lg}) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const Step = styled.li`
  display: grid;
  grid-template-columns: 7.5rem 1fr;
  grid-template-rows: auto auto 1fr;
  align-items: start;
  gap: 0 ${theme.spacing.lg};
  padding: ${theme.spacing.lg} 0;
  border-bottom: 1px solid ${theme.colors.brand.powder};

  > figure {
    grid-row: 1 / -1;
    position: relative;
    aspect-ratio: 4 / 5;
    margin: 0;
    overflow: hidden;
    background-color: ${theme.colors.brand.powder};

    /* Real atelier shots in bright orange: warm them into the palette. */
    img {
      filter: sepia(0.45) saturate(0.7) contrast(1.02);
    }
  }

  > span {
    font-size: 3.25rem;
    font-weight: 200;
    line-height: 0.9;
    color: ${theme.colors.brand.chocolate};
    margin-bottom: ${theme.spacing.sm};
  }

  h3 {
    font-size: 1.0625rem;
    font-weight: 500;
    line-height: 1.35;
    color: ${theme.colors.brand.chocolate};
  }

  p {
    margin: ${theme.spacing.xs} 0 0;
    color: ${theme.colors.text.secondary};
  }

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    grid-template-rows: none;
    align-content: start;
    padding: ${theme.spacing.xl};
    border-bottom: 0;

    & + & {
      border-left: 1px solid ${theme.colors.brand.powder};
    }

    > figure {
      grid-row: auto;
      margin-bottom: ${theme.spacing.lg};
    }

    > span {
      font-size: 4.5rem;
    }
  }
`;

const StepsCta = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${theme.spacing.xl};
`;

/* ── Catalog ── */

/* Flex, not grid: a short last row sits in the middle instead of leaving
   an empty cell on the right. */
const Tiles = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${theme.spacing.md};
  max-width: 1200px;
  margin: 0 auto;

  li {
    flex: 0 0 100%;
  }

  @media (min-width: ${theme.breakpoints.sm}) {
    li {
      flex-basis: calc((100% - ${theme.spacing.md}) / 2);
    }
  }

  @media (min-width: ${theme.breakpoints.lg}) {
    li {
      flex-basis: calc((100% - 3 * ${theme.spacing.md}) / 4);
    }
  }
`;

/* ── Prices ── */

const PriceRow = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${theme.spacing.xl} ${theme.spacing.lg};
  max-width: 900px;
  margin: 0 auto ${theme.spacing.xl};

  li {
    flex: 0 1 140px;
  }

  /* Two-line names keep their underline level with one-line ones. */
  b {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    min-height: calc(2lh + 4px);
    padding-bottom: ${theme.spacing.xs};
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    border-bottom: 1px solid ${theme.colors.brand.chocolate};
  }

  span {
    display: block;
    margin-top: ${theme.spacing.sm};
    color: ${theme.colors.text.secondary};
  }
`;

const Note = styled.p`
  max-width: 44ch;
  margin: 0 auto ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
`;

/* ── Contacts ── */

const Contacts = styled.section`
  position: relative;
  padding: ${theme.spacing["3xl"]} ${theme.spacing.lg};
  color: ${theme.colors.brand.cream};
  background-color: ${theme.colors.brand.ink};
  text-align: center;
  overflow: hidden;

  > div:last-child {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${theme.spacing.md};
  }

  /* The atelier photo is portrait: behind the text on phones, as its own
     half on wide screens so it is never stretched or cropped through faces. */
  @media (min-width: ${theme.breakpoints.lg}) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    padding: 0;
    background-color: ${theme.colors.brand.chocolate};

    > div:last-child {
      justify-content: center;
      padding: ${theme.spacing["3xl"]} ${theme.spacing["2xl"]};
    }
  }

  h2 {
    color: inherit;
    margin-bottom: ${theme.spacing.sm};
  }

  p {
    margin: 0;
  }

  a:not([class]) {
    color: inherit;
  }
`;

const ContactsPhoto = styled.div`
  position: absolute;
  inset: 0;

  img {
    object-fit: cover;
    object-position: 50% 30%;
    opacity: 0.35;
  }

  @media (min-width: ${theme.breakpoints.lg}) {
    position: relative;
    min-height: 680px;

    img {
      object-position: 50% 25%;
      opacity: 1;
    }
  }
`;

const Phone = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: ${theme.touch.min};
  font-size: 1.5rem;
  font-weight: 400;
  letter-spacing: 0.02em;
  color: inherit;

  &:hover {
    color: inherit;
  }
`;

const Icons = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};

  a {
    display: grid;
    place-items: center;
    width: ${theme.touch.min};
    height: ${theme.touch.min};
    color: inherit;
  }

  a:hover {
    color: ${theme.colors.brand.powder};
  }

  svg {
    width: 24px;
    height: 24px;
  }
`;

const PRICES = [
  { name: "Сукня", from: 800 },
  { name: "Блуза", from: 650 },
  { name: "Штани", from: 800 },
  { name: "Вечірня сукня", from: 1000 },
  { name: "Весільна сукня", from: 2500 },
];

const STEPS = [
  {
    photo: "/images/course-logo1.jpg",
    alt: "Майстриня малює ескіз моделі",
    title: "Оберіть річ або цілий образ",
    text: "За образ цілком знижка 5%.",
  },
  {
    photo: "/images/course-details2.jpg",
    alt: "Шов на швейній машині в ательє",
    title: "Вкажіть розмір або мірки",
    text: "Готовий розмір надішлемо одразу, за мірками пошиємо за 10–14 днів.",
  },
  {
    photo: "/images/course-logo.jpg",
    alt: "Бирка Vikky Doch на готовій речі",
    title: "Примірка в ательє або доставка",
    text: "Якщо щось не сяде, підженемо під вас.",
  },
];

function coverOf(section: string, category: string) {
  return products.find((p) => p.section === section && p.category === category)
    ?.variants[0].images[0];
}

export default function HomePage() {
  const tiles = categories
    .filter((c) => c.section === "zhinochyi-odyag")
    .map((c) => ({ ...c, cover: coverOf(c.section, c.slug) }))
    .filter((c): c is typeof c & { cover: string } => Boolean(c.cover));

  return (
    <>
      <Hero aria-labelledby="home-title">
        <Image
          src="/images/hero-coat.jpg"
          alt="Модель у вовняному пальті кольору молока, пошитому в ательє"
          fill
          priority
          sizes="100vw"
        />
        <HeroContent
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <h1 id="home-title">Одяг, який сяде саме на вас</h1>
          <p>Сімейне ательє в Кропивницькому</p>
          <Choices>
            <Choice href="/catalog" $primary onClick={() => setBuyMode("ready")}>
              <strong>Хочу вже зараз</strong>
              <span>Ваш розмір уже пошитий і чекає на вас.</span>
            </Choice>
            <Choice href="/catalog" onClick={() => setBuyMode("custom")}>
              <strong>Хочу ідеально по фігурі</strong>
              <span>Пошиємо за вашими мірками.</span>
            </Choice>
          </Choices>
          <Browse href="/catalog" onClick={() => setBuyMode("all")}>
            Ще не знаєте? Подивитись усі речі
          </Browse>
        </HeroContent>
      </Hero>

      <Band aria-labelledby="what-title">
        <BandTitle id="what-title">Що ми робимо</BandTitle>
        <BandText>
          <p>
            Vikky Doch це <b>сімейне ательє</b>, де одяг шиють ті ж руки, що
            його й підганяють. У каталозі <b>готові речі в наявності</b>, а
            кожну модель ми <b>пошиємо у вашому розмірі й кольорі</b>. Речі
            зібрані в образи: беріть цілий комплект зі знижкою або одну річ.
          </p>
        </BandText>
        <Benefits>
          <li>
            <TapeSketch />
            Посадка за вашими мірками
          </li>
          <li>
            <LookSketch />
            Готові образи на манекені
          </li>
          <li>
            <NeedleSketch />
            Ручна робота в ательє
          </li>
          <li>
            <TagSketch />
            −5% на весь образ
          </li>
        </Benefits>
      </Band>

      <Band $tone="milk" aria-labelledby="how-title">
        <BandTitle id="how-title">Як це працює</BandTitle>
        <Steps>
          {STEPS.map((s, i) => (
            <Step key={s.title}>
              <figure>
                <Image
                  src={s.photo}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 120px"
                  style={{ objectFit: "cover" }}
                />
              </figure>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Step>
          ))}
        </Steps>
        <StepsCta>
          <ButtonLink href="/catalog">Перейти в каталог</ButtonLink>
        </StepsCta>
      </Band>

      <Band aria-labelledby="catalog-title">
        <BandTitle id="catalog-title">Каталог</BandTitle>
        <Tiles>
          {tiles.map((t) => (
            <li key={t.slug}>
              <LabelTile href={`/catalog/${t.section}/${t.slug}`}>
                <Image
                  src={t.cover}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <span>{t.name}</span>
              </LabelTile>
            </li>
          ))}
        </Tiles>
      </Band>

      <Band $tone="milk" aria-labelledby="price-title">
        <BandTitle id="price-title">Скільки коштує пошиття</BandTitle>
        <PriceRow>
          {PRICES.map((p) => (
            <li key={p.name}>
              <b>{p.name}</b>
              <span>від {p.from.toLocaleString("uk-UA")} грн</span>
            </li>
          ))}
        </PriceRow>
        <Note>
          Ціна залежить від моделі й тканини. Порахуємо точно за фото
          або на примірці.
        </Note>
        <ButtonLink href="/prices">Повний прайс</ButtonLink>
      </Band>

      <Contacts aria-labelledby="contacts-title">
        <ContactsPhoto>
          <Image
            src="/images/family.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </ContactsPhoto>
        <div>
          <h2 id="contacts-title">Контакти</h2>
          {PHONES.map((p) => (
            <Phone key={p.tel} href={p.tel}>
              {p.label}
            </Phone>
          ))}
          <Icons>
            <a href={INSTAGRAM_DM_URL} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
            </a>
            <a href={TELEGRAM_CHAT_URL} aria-label="Telegram" target="_blank" rel="noopener noreferrer">
              <TelegramIcon />
            </a>
          </Icons>
          <p>Адреса: {ADDRESS}</p>
          <ButtonA href={MAP_URL} target="_blank" rel="noopener noreferrer" $tone="outline-light">
            Показати на мапі
          </ButtonA>
          <p>Працюємо за записом: {HOURS}</p>
          <ButtonA href={TELEGRAM_CHAT_URL} target="_blank" rel="noopener noreferrer" $tone="light">
            Записатися на примірку
          </ButtonA>
        </div>
      </Contacts>
    </>
  );
}
