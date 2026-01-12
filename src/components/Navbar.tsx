"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "ABOUT US", path: "/#About" },
  { label: "CAREER", path: "/career" },
  { label: "CONTACT US", path: "/contact" },
  { label: "OUR CLIENT", path: "/#clients" },
  { label: "PRODUCT", path: "/#products" },
  { label: "SHOP", path: "/shop" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useGSAP(() => {
    // Initial entrance animation
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 20) {
        gsap.to(navRef.current, {
          backgroundColor: "rgba(255, 255, 255, 0.8)", // bg-background with opacity
          backdropFilter: "blur(12px)",
          borderBottomColor: "rgba(0, 0, 0, 0.05)",
          paddingTop: "0.75rem",
          paddingBottom: "0.75rem",
          duration: 0.3,
        });
      } else {
        gsap.to(navRef.current, {
          backgroundColor: "rgba(255, 255, 255, 0)",
          backdropFilter: "blur(0px)",
          borderBottomColor: "rgba(0, 0, 0, 0)",
          paddingTop: "1.5rem",
          paddingBottom: "1.5rem",
          duration: 0.3,
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (path.startsWith("/#")) {
      const hash = path.replace("/", "");
      if (pathname === "/") {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push(path);
      }
    } else {
      router.push(path);
    }
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 flex justify-center w-full">
        <nav
          ref={navRef}
          className="w-full border-b border-transparent transition-all"
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="relative z-50 flex items-center gap-3 group"
            >
              <div className="bg-surface-900 border border-surface-800 p-2 rounded-lg group-hover:border-brand-500/50 transition-colors">
                <img
                  src="/Hero_Assests/Logo.png"
                  alt="Apstronix Logo"
                  className="h-8 md:h-9 object-contain"
                />
              </div>
              <span className="text-surface-50 font-bold text-xl tracking-tight hidden sm:block group-hover:text-brand-400 transition-colors">
                Apstronix
              </span>
            </Link>

            {/* Desktop Menu */}
            <ul className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.path}
                    onClick={(e) => handleNavigation(e, item.path)}
                    className={`
                      text-sm font-medium tracking-wide transition-colors duration-300 relative
                      hover:text-brand-400
                      ${
                        pathname === item.path
                          ? "text-brand-600"
                          : "text-surface-200"
                      }
                    `}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden relative z-50 p-2 text-surface-200 hover:bg-surface-800 rounded-lg transition-colors border border-transparent hover:border-surface-700"
              aria-label="Toggle Menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span
                  className={`w-full h-0.5 bg-current transform transition-transform duration-300 ${
                    isMenuOpen ? "rotate-45 translate-y-2.5 bg-brand-500" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current transition-opacity duration-300 ${
                    isMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current transform transition-transform duration-300 ${
                    isMenuOpen ? "-rotate-45 -translate-y-2 bg-brand-500" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay - Framer Motion Animations */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-surface-950 border-l border-surface-800 p-8 pt-24 shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-surface-800"></div>

              <ul className="flex flex-col gap-6">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.path}
                      onClick={(e) => handleNavigation(e, item.path)}
                      className="block text-xl font-medium text-surface-300 hover:text-brand-400 hover:translate-x-2 transition-all duration-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-12 pt-12 border-t border-surface-800">
                <div className="text-surface-500 text-sm">
                  <p className="mb-2">Apstronix Technologies</p>
                  <a
                    href="mailto:info@apstronix.com"
                    className="text-brand-500"
                  >
                    info@apstronix.com
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
