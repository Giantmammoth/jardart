import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/common/Button";
import { cn } from "@/core/utils/cn";

const navLinks = [
  { to: "/", label: "Accueil" },
  { to: "/about", label: "À propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/garden", label: "Jardin" },
  { to: "/blog", label: "Magazine" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 top-0 z-50 w-full transition-all duration-500",
        isScrolled ? "backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 md:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 text-lg font-heading uppercase tracking-[0.28em] text-vert-foret"
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-terra-cuite/90 text-white shadow-card">
            JA
          </span>
          <span className="flex flex-col leading-none">
            <span>JARD&apos;ART</span>
            <span className="text-xs font-body normal-case tracking-[0.3em] text-gris-brume">
              Art & Jardin
            </span>
          </span>
        </Link>

        <nav className="hidden gap-6 text-sm uppercase tracking-[0.25em] text-gris-pierre md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "transition-colors hover:text-terra-cuite",
                  isActive && "text-terra-cuite",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex">
          <Button asChild variant="primary" size="sm">
            <Link to="/contact">Prendre rendez-vous</Link>
          </Button>
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-full border border-terra-cuite/40 bg-white/80 text-terra-cuite shadow-card transition hover:border-terra-cuite hover:text-terra-cuite md:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Ouvrir la navigation"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mb-4 flex flex-col rounded-3xl bg-white/95 p-6 text-sm uppercase tracking-[0.2em] shadow-card md:hidden"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "py-3 transition-colors",
                    isActive ? "text-terra-cuite" : "text-gris-pierre",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button
              variant="primary"
              size="sm"
              className="mt-4"
              onClick={() => setIsMenuOpen(false)}
            >
              <Link to="/contact">Prendre rendez-vous</Link>
            </Button>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}


