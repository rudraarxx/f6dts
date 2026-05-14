"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import {
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  List,
  X,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Courses", href: "/courses" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header
        className={cn(
          "absolute inset-x-0 top-0 z-[60] transition-all duration-500",
          isScrolled
            ? "py-4 opacity-0 pointer-events-none"
            : "py-6 opacity-100",
        )}
      >
        <nav className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex lg:flex-1">
            <Link href="/" className="flex items-center">
              <Image
                src="/brandLogo.png"
                alt="F6 Design"
                width={180}
                height={45}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>
          </div>

          <div className="hidden lg:block">
            <ul
              className="relative flex w-fit rounded-full border border-white/10 bg-black/40 backdrop-blur-md p-1 shadow-2xl"
              onMouseLeave={() => setPosition((pv) => ({ ...pv, opacity: 0 }))}
            >
              {navigation.map((item) => (
                <Tab
                  key={item.name}
                  href={item.href}
                  setPosition={setPosition}
                  isActive={pathname === item.href}
                >
                  {item.name}
                </Tab>
              ))}
              <Cursor position={position} />
            </ul>
          </div>

          <div className="flex lg:flex-1 justify-end items-center gap-3">
            <div className="hidden md:flex items-center gap-2">
              <SocialLink href="https://www.facebook.com/people/F6-Design-Training-Solution/100079628082606/">
                <FacebookLogo size={20} weight="bold" />
              </SocialLink>
              <SocialLink href="https://www.instagram.com/f6designandtrainingsolution/">
                <InstagramLogo size={20} weight="bold" />
              </SocialLink>
              <SocialLink href="https://www.linkedin.com/company/f6-design-training-solution/">
                <LinkedinLogo size={20} weight="bold" />
              </SocialLink>
            </div>
            <Button className="rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 backdrop-blur-sm px-6 font-semibold uppercase tracking-wider text-[10px] h-10">
              Connect
            </Button>
          </div>
        </nav>
      </header>

      {/* Floating Hamburger / Close Button (Top-Right) - Only when scrolled or menu open */}
      <AnimatePresence>
        {(isScrolled || isMenuOpen) && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-[110]"
          >
            <motion.button
              onClick={toggleMenu}
              className="w-12 h-12 bg-white text-black rounded-full shadow-2xl flex items-center justify-center border border-black/5"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isMenuOpen ? (
                <X size={24} weight="bold" />
              ) : (
                <List size={24} weight="bold" />
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40">
            {/* Clickable Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              className="absolute inset-0 cursor-pointer"
            />

            {/* Centered Menu Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              className="relative w-[380px] rounded-none p-12 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.8)] border border-white/10 overflow-hidden"
              style={{
                backdropFilter: "blur(2rem)",
                WebkitBackdropFilter: "blur(2rem)",
                background: "color-mix(in srgb, black 80%, transparent)",
              }}
            >
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/40">
                    Menu
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  {navigation.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={toggleMenu}
                        className={cn(
                          "text-2xl font-medium tracking-tight hover:text-white transition-colors duration-300",
                          pathname === item.href
                            ? "text-white"
                            : "text-white/40",
                        )}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/5 space-y-8">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-white/40 text-[10px] font-medium uppercase tracking-wider">
                        Contact
                      </p>
                      <p className="text-white text-sm">info@f6design.com</p>
                    </div>
                    <div className="flex gap-4">
                      <SocialLink
                        href="https://facebook.com"
                        className="w-8 h-8"
                      >
                        <FacebookLogo size={18} weight="bold" />
                      </SocialLink>
                      <SocialLink
                        href="https://instagram.com"
                        className="w-8 h-8"
                      >
                        <InstagramLogo size={18} weight="bold" />
                      </SocialLink>
                      <SocialLink
                        href="https://linkedin.com"
                        className="w-8 h-8"
                      >
                        <LinkedinLogo size={18} weight="bold" />
                      </SocialLink>
                    </div>
                  </div>

                  <Button className="w-full rounded-none bg-white text-black hover:bg-white/90 h-14 text-[10px] font-bold uppercase tracking-widest transition-all hover:scale-[1.01]">
                    Connect Now
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Tab = ({ children, href, setPosition, isActive }: any) => {
  const ref = useRef<HTMLLIElement>(null);
  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return;
        const { width } = ref.current.getBoundingClientRect();
        setPosition({ width, opacity: 1, left: ref.current.offsetLeft });
      }}
      className={cn(
        "relative z-10 block cursor-pointer px-5 py-2.5 text-sm font-medium transition-colors duration-300",
        isActive ? "text-white" : "text-white/60 hover:text-white",
      )}
    >
      <Link href={href}>{children}</Link>
    </li>
  );
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Cursor = ({ position }: any) => (
  <motion.li
    animate={position}
    className="absolute z-0 h-10 rounded-full bg-white/20 border border-white/30"
  />
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SocialLink = ({ href, children, className }: any) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "w-10 h-10 rounded-full bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors",
      className,
    )}
  >
    {children}
  </Link>
);
