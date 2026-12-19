"use client";

import { useState } from "react";
import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { PageFrame, PageTitle, Lede, SizeChips } from "@/app/components/ui";
import MeasureForm, { MEASURES, type MeasureId } from "./MeasureForm";
import Crumbs from "../CatalogPage/Crumbs";
import { useTranslations } from "@/app/i18n";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";

/* Table scrolls sideways on narrow screens with the size column pinned. */
const TableWrap = styled.div`
  margin-top: ${theme.spacing.lg};
  overflow-x: auto;
  border-top: 1px solid ${theme.colors.brand.chocolate};

  &:focus-visible {
    outline: 2px solid ${theme.colors.brand.chocolate};
    outline-offset: 2px;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-variant-numeric: tabular-nums;

  caption {
    padding: ${theme.spacing.md} 0 ${theme.spacing.sm};
    text-align: left;
    font-family: ${theme.typography.fontFamily.heading};
    font-size: 1.25rem;
  }

  th,
  td {
    padding: ${theme.spacing.sm} ${theme.spacing.sm};
    text-align: left;
    white-space: nowrap;
    border-bottom: 1px solid ${theme.colors.brand.powder};
  }

  thead th {
    font-weight: 500;
    color: ${theme.colors.text.secondary};
  }

  tbody th {
    position: sticky;
    left: 0;
    padding-left: 0;
    font-weight: 500;
    color: ${theme.colors.brand.chocolate};
    background-color: ${theme.colors.brand.cream};
  }

  thead th:first-child {
    padding-left: 0;
  }

  /* Active measurement column and the chosen size row. */
  [data-col] {
    background-color: ${theme.colors.brand.milk};
  }

  thead [data-col] {
    color: ${theme.colors.brand.chocolate};
  }

  tr[data-row] th,
  tr[data-row] td {
    font-weight: 600;
    color: ${theme.colors.brand.chocolate};
    border-bottom-color: ${theme.colors.brand.chocolate};
  }
`;

const Small = styled.p`
  margin-top: ${theme.spacing.md};
  color: ${theme.colors.text.secondary};
`;

const Measure = styled.section`
  margin-top: ${theme.spacing["2xl"]};

  h2 {
    margin-bottom: ${theme.spacing.md};
  }
`;

const Pick = styled.fieldset`
  border: 0;
  padding: 0;
  margin: 0 0 ${theme.spacing.lg};

  legend {
    margin-bottom: ${theme.spacing.sm};
    color: ${theme.colors.text.secondary};
  }
`;

/* Same tone as the wall in the photo, so the form sits in one picture. */
const Stage = styled.div`
  margin: 0 -${theme.spacing.md};
  background-color: #c7b4a5;

  @media (min-width: ${theme.breakpoints.sm}) {
    margin: 0;
  }
`;

const Panel = styled.div`
  margin-top: ${theme.spacing.lg};
  padding-left: ${theme.spacing.md};
  border-left: 2px solid ${theme.colors.brand.rose};

  h3 {
    display: flex;
    justify-content: space-between;
    gap: ${theme.spacing.md};
  }

  h3 span {
    font-family: ${theme.typography.fontFamily.body};
    font-size: 1.125rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    color: ${theme.colors.brand.chocolate};
  }

  p {
    margin-top: ${theme.spacing.xs};
    color: ${theme.colors.text.secondary};
  }
`;

const Cta = styled.a`
  min-height: ${theme.touch.control};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: ${theme.spacing.xl};
  font-weight: 500;
  color: ${theme.colors.brand.cream};
  background-color: ${theme.colors.brand.chocolate};
  border-radius: ${theme.borderRadius.sm};

  &:hover {
    color: ${theme.colors.brand.cream};
  }
`;

/** Table column of each measurement (0 is the size). */
const COLUMN: Record<MeasureId, number> = { chest: 2, waist: 3, hips: 4 };
const HEIGHT_HOW =
  "Зріст: станьте без взуття спиною до стіни й виміряйте від підлоги до маківки.";

export default function SizesPage() {
  const sc = useTranslations().prices.sizeChart;
  const [measure, setMeasure] = useState<MeasureId>("chest");
  const [size, setSize] = useState<string | null>(null);
  const row = sc.rows.find((r) => r[0] === size);
  const valueOf = (id: MeasureId) => (row ? `${row[COLUMN[id]]} см` : undefined);
  const active = MEASURES.find((m) => m.id === measure)!;
  const col = COLUMN[measure];
  const ask = `${TELEGRAM_CHAT_URL}?text=${encodeURIComponent(
    "Вітаю! Не знаю свій розмір. Мої мірки: груди … см, талія … см, стегна … см, зріст … см.",
  )}`;

  return (
    <PageFrame>
      <Crumbs items={[{ label: "Розмірна сітка" }]} />
      <PageTitle>Розмірна сітка</PageTitle>
      <Lede>{sc.lead}</Lede>

      <TableWrap tabIndex={0} role="region" aria-labelledby="size-caption">
        <Table>
          <caption id="size-caption">Жіночий одяг, см</caption>
          <thead>
            <tr>
              {sc.headers.map((h, i) => (
                <th key={h} scope="col" data-col={i === col ? "" : undefined}>
                  {h.replace(", см", "")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sc.rows.map(([name, ...cells]) => (
              <tr key={name} data-row={name === size ? "" : undefined}>
                <th scope="row">{name}</th>
                {cells.map((c, j) => (
                  <td key={j} data-col={j + 1 === col ? "" : undefined}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </TableWrap>
      <Small>
        {sc.note} Сітки для чоловічого й дитячого одягу додамо згодом, а поки
        надішліть нам свої мірки.
      </Small>

      <Measure id="measure" aria-labelledby="measure-title">
        <h2 id="measure-title">Як зняти мірки</h2>
        <Pick>
          <legend>Ваш розмір, щоб побачити сантиметри</legend>
          <SizeChips
            name="measure-size"
            sizes={sc.rows.map((r) => r[0])}
            value={size}
            onChange={setSize}
            available={() => true}
            wrap
          />
        </Pick>

        <Stage>
          <MeasureForm active={measure} onPick={setMeasure} valueOf={valueOf} />
        </Stage>

        <Panel aria-live="polite">
          <h3>
            {active.name}
            {row && <span>{valueOf(measure)}</span>}
          </h3>
          <p>{active.how}</p>
          <p>{HEIGHT_HOW}</p>
        </Panel>
        <Cta href={ask} target="_blank" rel="noopener noreferrer">
          Не знаю свій розмір: написати нам
        </Cta>
      </Measure>
    </PageFrame>
  );
}
