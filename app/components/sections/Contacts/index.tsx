"use client";

import styled from "styled-components";
import { theme } from "@/app/styles/theme";
import { Container, Section } from "@/app/components/ui";
import { useTranslations } from "@/app/i18n";
import {
  TELEGRAM_CHAT_URL,
  INSTAGRAM_PROFILE_URL,
} from "@/app/lib/socialLinks";
import {
  PhoneIcon,
  LocationIcon,
  TelegramIcon,
  InstagramIcon,
} from "@/app/images/icons";
import { Split, Aside, SectionTitle, darkSurface } from "../shared";

const MAP_QUERY = "вул. Пашутінська, 57а, Кропивницький";

const ContactsSection = styled(Section)`
  ${darkSurface}
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
  margin-top: ${theme.spacing.xl};
`;

const Block = styled.div`
  padding-top: ${theme.spacing.md};
  border-top: 1px solid var(--rule);

  h3 {
    font-family: ${theme.typography.fontFamily.accent};
    font-size: ${theme.typography.fontSize.lg};
    font-style: italic;
    color: var(--price);
    margin-bottom: ${theme.spacing.xs};
  }
`;

const Line = styled.a`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.xs} 0;
  color: var(--ink);
  overflow-wrap: anywhere;

  &:hover {
    color: var(--price);
  }

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    color: var(--price);
  }
`;

const Text = styled.p`
  color: var(--ink);
  white-space: pre-line;
`;

const MapFrame = styled.iframe`
  width: 100%;
  height: 100%;
  min-height: 480px;
  border: 0;
  border-radius: ${theme.borderRadius.md};

  @media (max-width: ${theme.breakpoints.md}) {
    min-height: 320px;
  }
`;

export default function Contacts() {
  const t = useTranslations();
  const c = t.contacts;
  const f = t.footer.contact;
  const q = encodeURIComponent(MAP_QUERY);

  return (
    <ContactsSection id="contacts">
      <Container>
        <Split>
          <Aside>
            <SectionTitle>{c.title}</SectionTitle>
            <Info>
              <Block>
                <h3>{c.addressLabel}</h3>
                <Line
                  href={`https://www.google.com/maps/search/?api=1&query=${q}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LocationIcon />
                  {f.address}
                </Line>
              </Block>
              <Block>
                <h3>{c.hoursLabel}</h3>
                <Text>{c.hours}</Text>
              </Block>
              <Block>
                <h3>{c.phonesLabel}</h3>
                <Line href="tel:+380998466361">
                  <PhoneIcon />
                  {f.phone}
                </Line>
                <Line href="tel:+380991424888">
                  <PhoneIcon />
                  {f.phone2}
                </Line>
              </Block>
              <Block>
                <h3>{c.writeLabel}</h3>
                <Line
                  href={TELEGRAM_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <TelegramIcon />
                  {c.telegram}
                </Line>
                <Line
                  href={INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon />
                  {c.instagram}
                </Line>
              </Block>
            </Info>
          </Aside>

          <MapFrame
            title={c.mapTitle}
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Split>
      </Container>
    </ContactsSection>
  );
}
