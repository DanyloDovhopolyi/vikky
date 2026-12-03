import { useTranslations } from "@/app/i18n";
import {
  ContentWrapper,
  Title,
  Description,
  DescParagraph,
  MoreStory,
  Signature,
  SignatureText,
} from "../styles";

export function AboutContent() {
  const t = useTranslations();
  const a = t.about;

  return (
    <ContentWrapper>
      <Title>{a.title}</Title>

      <Description>
        <DescParagraph>{a.lead}</DescParagraph>
        <DescParagraph>{a.p1}</DescParagraph>
        <DescParagraph>{a.p7}</DescParagraph>
      </Description>

      <MoreStory>
        <summary>{a.readMore}</summary>
        <Description>
          <DescParagraph>{a.p2}</DescParagraph>
          <DescParagraph>{a.p3}</DescParagraph>
          <DescParagraph>{a.p4}</DescParagraph>
          <DescParagraph>{a.p5}</DescParagraph>
          <DescParagraph>{a.p6}</DescParagraph>
        </Description>
      </MoreStory>

      <Signature>
        <SignatureText>{a.signature}</SignatureText>
      </Signature>
    </ContentWrapper>
  );
}
