import styled from "styled-components";
import Link from "next/link";
import { motion } from "motion/react";
import { theme, transition } from "@/app/styles/theme";
import { FlexRow, ButtonLink } from "@/app/components/ui";
import { stitch } from "@/app/components/sections/shared";

export const HeaderWrapper = styled(motion.header)<{
  $scrolled: boolean;
  $menuOpen?: boolean;
}>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${theme.zIndex.sticky};

  /* while the mobile menu is open the header floats above it, see-through,
     so the toggle (now a cross) stays where the visitor tapped */
  ${({ $menuOpen }) =>
    $menuOpen &&
    `
    @media (max-width: ${theme.breakpoints.lg}) {
      z-index: ${theme.zIndex.mobileNav + 1};
      background-color: transparent !important;
      box-shadow: none !important;
      pointer-events: none;

      button {
        pointer-events: auto;
        color: ${theme.colors.white};
      }

      a {
        visibility: hidden;
      }
    }
  `}
  padding: ${({ $scrolled }) =>
      $scrolled ? theme.spacing.md : theme.spacing.lg}
    0;
  background-color: ${({ $scrolled }) =>
    $scrolled ? theme.colors.background.primary : "transparent"};
  box-shadow: ${({ $scrolled }) => ($scrolled ? theme.shadows.md : "none")};
  transition: background-color ${theme.transitions.normal},
    box-shadow ${theme.transitions.normal}, padding ${theme.transitions.normal};
`;

export const HeaderContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.lg};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Logo = styled(Link)<{ $scrolled: boolean }>`
  font-family: ${theme.typography.fontFamily.accent};
  font-size: ${theme.typography.fontSize["2xl"]};
  font-weight: ${theme.typography.fontWeight.semibold};
  font-style: italic;
  color: ${({ $scrolled }) =>
    $scrolled ? theme.colors.primary.main : theme.colors.white};
  transition: color ${theme.transitions.normal};

  &:hover {
    color: ${({ $scrolled }) =>
      $scrolled ? theme.colors.primary.dark : theme.colors.secondary.main};
  }
`;

export const Nav = styled.nav<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

export const MobileNav = styled(motion.nav)`
  display: none;

  @media (max-width: ${theme.breakpoints.lg}) {
    display: flex;
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    max-width: 320px;
    height: 100vh;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: ${theme.spacing.xl};
    background-color: ${theme.colors.primary.main};
    z-index: ${theme.zIndex.mobileNav};
  }
`;

export const NavLink = styled(Link)<{ $scrolled: boolean }>`
  font-family: ${theme.typography.fontFamily.body};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.regular};
  color: ${({ $scrolled }) =>
    $scrolled ? theme.colors.text.primary : theme.colors.white};
  position: relative;
  padding: ${theme.spacing.xs} 0;
  transition: color ${theme.transitions.fast};

  &:hover {
    color: ${({ $scrolled }) =>
      $scrolled ? theme.colors.primary.main : theme.colors.secondary.main};
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    color: ${theme.colors.white};
    font-family: ${theme.typography.fontFamily.accent};
    font-size: ${theme.typography.fontSize["2xl"]};
    cursor: pointer;
    pointer-events: auto;
    -webkit-tap-highlight-color: transparent;
  }
`;

/* brass stitch under the hovered or current link; glides between links */
export const NavStitch = styled(motion.span)<{ $light?: boolean }>`
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  background: ${({ $light }) =>
    stitch($light ? theme.colors.accent.light : theme.colors.accent.dark)};
  pointer-events: none;
`;

export const MobileItem = styled(motion.div)``;

export const HeaderActions = styled(FlexRow)`
  gap: ${theme.spacing.lg};
`;

export const IconButton = styled.button<{ $scrolled: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: ${theme.borderRadius.full};
  color: ${({ $scrolled }) =>
    $scrolled ? theme.colors.text.primary : theme.colors.white};
  transition: ${transition(["background-color", "color"], theme.transitions.fast)};

  &:hover {
    background-color: ${({ $scrolled }) =>
      $scrolled ? theme.colors.secondary.main : "rgba(255, 255, 255, 0.1)"};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const MobileMenuButton = styled(IconButton)`
  display: none;
  z-index: ${theme.zIndex.modal + 1};

  @media (max-width: ${theme.breakpoints.lg}) {
    display: flex;
  }
`;

export const Overlay = styled(motion.div)`
  display: none;

  @media (max-width: ${theme.breakpoints.lg}) {
    display: block;
    position: fixed;
    inset: 0;
    background-color: rgba(42, 29, 23, 0.55);
    z-index: ${theme.zIndex.overlay};
  }
`;

export const SocialLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};

  @media (max-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

export const SocialIcon = styled.a<{ $scrolled: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: ${theme.borderRadius.full};
  color: ${({ $scrolled }) =>
    $scrolled ? theme.colors.text.secondary : theme.colors.white};
  transition: ${transition(["color", "transform"], theme.transitions.fast)};

  &:hover {
    color: ${({ $scrolled }) =>
      $scrolled ? theme.colors.primary.main : theme.colors.secondary.main};
    transform: translateY(-2px);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

export const HeaderCta = styled(ButtonLink)`
  @media (max-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

export const MobileCta = styled(ButtonLink)`
  margin-top: ${theme.spacing.md};
`;
