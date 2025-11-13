import type { PropsWithChildren } from "react";
import { motion, type Variants } from "framer-motion";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.8, 0.5, 1] as [number, number, number, number] },
  },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
};

export function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className="relative flex min-h-screen flex-col bg-ivoire">
      <Header />
      <motion.main
        className="flex flex-1 flex-col"
        initial="initial"
        animate="enter"
        exit="exit"
        variants={pageVariants}
      >
        <div className="pt-28 md:pt-32">{children}</div>
      </motion.main>
      <Footer />
    </div>
  );
}


