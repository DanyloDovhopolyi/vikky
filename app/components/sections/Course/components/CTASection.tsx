import { useTranslations } from "@/app/i18n";
import { INSTAGRAM_DIRECT_NEW_URL } from "@/app/lib/socialLinks";
import {
  CTASection as StyledCTASection,
  CTATitle,
  CTAText,
  CTAButton,
} from "../styles";

export function CTASection() {
  const t = useTranslations();

  return (
    <StyledCTASection>
      <CTATitle>{t.course.details.cta.title}</CTATitle>
      <CTAText>{t.course.details.cta.description}</CTAText>
      <CTAButton
        href={INSTAGRAM_DIRECT_NEW_URL}
        $size="lg"
        $variant="secondary"
      >
        {t.course.details.cta.button}
      </CTAButton>
    </StyledCTASection>
  );
}
