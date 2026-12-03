import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/app/components/ui";
import { CheckIcon } from "@/app/images/icons";
import { useTranslations } from "@/app/i18n";
import { TELEGRAM_CHAT_URL } from "@/app/lib/socialLinks";
import {
  ImageWrapper,
  ImageGrid,
  ImageCard,
  ContentWrapper,
  Title,
  Subtitle,
  Description,
  FeaturesList,
  FeatureItem,
  FeatureIcon,
  ButtonWrapper,
} from "../styles";

export function CoursePreview() {
  const t = useTranslations();

  return (
    <>
      <ImageWrapper>
        <ImageGrid>
          <ImageCard>
            <Image
              src="/images/course-details2.jpg"
              alt={t.course.image1Alt}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
          </ImageCard>
          <ImageCard $aspectRatio="3/4">
            <Image
              src="/images/course-logo1.jpg"
              alt={t.course.image2Alt}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
          </ImageCard>
        </ImageGrid>
      </ImageWrapper>

      <ContentWrapper>
        <Title>{t.course.title}</Title>
        <Subtitle>{t.course.subtitle}</Subtitle>
        <Description>{t.course.description}</Description>

        <FeaturesList>
          {t.course.features.map((feature, index) => (
            <FeatureItem key={index}>
              <FeatureIcon>
                <CheckIcon />
              </FeatureIcon>
              {feature}
            </FeatureItem>
          ))}
        </FeaturesList>

        <ButtonWrapper>
          <ButtonLink
            href={TELEGRAM_CHAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            $size="lg"
            $variant="primary"
          >
            {t.course.registerBtn}
          </ButtonLink>
          <ButtonLink as={Link} href="/course" $variant="outline" $size="lg">
            {t.course.detailsBtn}
          </ButtonLink>
        </ButtonWrapper>
      </ContentWrapper>
    </>
  );
}
