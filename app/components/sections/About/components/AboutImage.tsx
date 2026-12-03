import Image from "next/image";
import { useTranslations } from "@/app/i18n";
import { ImageWrapper, MainImage } from "../styles";

export function AboutImage() {
  const t = useTranslations();

  return (
    <ImageWrapper>
      <MainImage>
        <Image
          src="/images/family.jpg"
          alt={t.about.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </MainImage>
    </ImageWrapper>
  );
}
