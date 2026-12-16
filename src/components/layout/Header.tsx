"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { useCart } from "@/components/cart/CartProvider";
import Logo from "./Logo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, open } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-cream-light/95 backdrop-blur transition-shadow ${scrolled ? "shadow-[0_1px_0_var(--color-line)]" : ""}`}
    >
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-20">
        {/* Left: menu button on mobile, nav on desktop */}
        <div className="flex items-center">
          <button
            className="-ml-2 rounded-full p-2 text-primary lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[15px] font-medium text-black/80 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Centre: logo */}
        <Link href="/" aria-label="Infuse Fragrance home" className="text-primary">
          <Logo className="h-9 w-auto lg:h-11" />
        </Link>

        {/* Right: actions */}
        <div className="flex items-center justify-end gap-1">
          <Link href="/search" aria-label="Search" className="rounded-full p-2 text-primary hover:bg-sand">
            <Icon name="search" />
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="hidden rounded-full p-2 text-primary hover:bg-sand sm:block"
          >
            <Icon name="user" />
          </Link>
          <button
            onClick={open}
            aria-label={`Open cart, ${count} items`}
            className="relative -mr-2 rounded-full p-2 text-primary hover:bg-sand"
          >
            <Icon name="bag" />
            <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-secondary">
              {count}
            </span>
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[calc(4rem+2.25rem)] z-40 bg-cream-light transition-[opacity,visibility] duration-200 lg:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <Container className="flex h-full flex-col py-6">
          <nav className="flex flex-col" aria-label="Mobile">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-line py-4 font-heading text-2xl text-primary"
              >
                {item.label}
                <Icon name="chevronRight" size={20} className="text-primary/50" />
              </Link>
            ))}
          </nav>
          <Link
            href="/account"
            onClick={() => setMenuOpen(false)}
            className="mt-6 flex items-center gap-2 text-sm font-medium text-muted"
          >
            <Icon name="user" size={18} /> My account
          </Link>
        </Container>
      </div>
    </header>
  );
}
