"use client";

import { useMemo } from "react";
import { useTranslations } from "@/app/i18n";
import { FooterWrapper, FooterContainer } from "./styles";
import { FooterBrand, FooterLinksColumn, FooterContact } from "./components";

export default function Footer() {
  const t = useTranslations();

  const navigationLinks = useMemo(
    () => [
      { href: "/#services", label: t.footer.navigation.services },
      { href: "/course", label: t.footer.navigation.education },
      { href: "/prices", label: t.footer.navigation.prices },
      { href: "/sizes", label: t.footer.navigation.sizes },
      { href: "/#about", label: t.footer.navigation.about },
      { href: "/#contacts", label: t.footer.navigation.contacts },
    ],
    [t.footer.navigation]
  );

  return (
    <FooterWrapper>
      <FooterContainer>
        <FooterBrand />
        <FooterLinksColumn
          title={t.footer.navigation.title}
          links={navigationLinks}
        />
        <FooterContact />
      </FooterContainer>
    </FooterWrapper>
  );
}
