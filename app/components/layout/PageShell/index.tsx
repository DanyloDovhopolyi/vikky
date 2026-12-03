"use client";

import { useEffect, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { GlobalStyles } from "@/app/styles/GlobalStyles";
import Header from "../Header";
import Footer from "../Footer";
import MobileContactBar from "../MobileContactBar";

// Each page mounts its own shell. The first one arrives as HTML and must show
// at once; shells mounted by client-side navigation fade their page in.
let hasMounted = false;

/** Chrome shared by every page: header, footer and the mobile contact bar. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  const [animateIn] = useState(() => hasMounted);

  useEffect(() => {
    hasMounted = true;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GlobalStyles />
      <Header />
      <motion.main
        initial={animateIn ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      <Footer />
      <MobileContactBar />
    </MotionConfig>
  );
}
