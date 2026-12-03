import { InstagramIcon } from "@/app/images/icons";
import { SocialLinks, SocialIcon } from "../styles";

type HeaderSocialProps = {
  scrolled: boolean;
};

export function HeaderSocial({ scrolled }: HeaderSocialProps) {
  return (
    <SocialLinks>
      <SocialIcon
        href="https://www.instagram.com/vikky_doch/"
        $scrolled={scrolled}
        aria-label="Instagram"
        target="_blank"
      >
        <InstagramIcon />
      </SocialIcon>
    </SocialLinks>
  );
}
