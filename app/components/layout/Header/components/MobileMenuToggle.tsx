import { motion, type Transition } from "motion/react";
import { MobileMenuButton } from "../styles";

type MobileMenuToggleProps = {
  scrolled: boolean;
  isOpen: boolean;
  onToggle: () => void;
};

const spring: Transition = { type: "spring", bounce: 0.25, visualDuration: 0.3 };

/* three lines that fold into a cross */
export function MobileMenuToggle({
  scrolled,
  isOpen,
  onToggle,
}: MobileMenuToggleProps) {
  return (
    <MobileMenuButton
      $scrolled={scrolled}
      onClick={onToggle}
      aria-label={isOpen ? "Закрити меню" : "Відкрити меню"}
      aria-expanded={isOpen}
      aria-controls="mobile-nav"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        aria-hidden="true"
      >
        <motion.path
          d="M4 6h16"
          style={{ originX: "50%", originY: "50%" }}
          animate={isOpen ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
          transition={spring}
        />
        <motion.path
          d="M4 12h16"
          animate={isOpen ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.15 }}
        />
        <motion.path
          d="M4 18h16"
          style={{ originX: "50%", originY: "50%" }}
          animate={isOpen ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
          transition={spring}
        />
      </svg>
    </MobileMenuButton>
  );
}
