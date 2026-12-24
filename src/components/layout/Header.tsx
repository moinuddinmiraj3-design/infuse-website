"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import Icon from "@/components/ui/Icon";
import { useCart } from "@/components/cart/CartProvider";
import Logo from "./Logo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, open } = useCart();
  const home = usePathname() === "/"; // only the home page has the announcement bar above the header

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-cream-light">
      <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-4 lg:h-[72px] lg:px-8">
        {/* Left: menu button on mobile, nav on desktop */}
        <div className="flex items-center">
          <button
            className="-ml-2 p-2 text-black lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
          <nav className="hidden items-center lg:flex" aria-label="Main">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-3 text-[13px] font-medium uppercase tracking-[0.02em] text-black first:pl-0 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Centre: logo */}
        <Link href="/" aria-label="Infuse Fragrance home" className="text-primary">
          <Logo className="h-8 w-auto lg:h-10" />
        </Link>

        {/* Right: actions */}
        <div className="flex items-center justify-end gap-0.5">
          <span className="mr-2 hidden text-[13px] font-medium text-black lg:inline">BDT ৳</span>
          <Link href="/search" aria-label="Search" className="hidden p-2 text-black hover:text-primary sm:block">
            <Icon name="search" size={21} />
          </Link>
          <Link href="/account" aria-label="Account" className="hidden p-2 text-black hover:text-primary sm:block">
            <Icon name="user" size={21} />
          </Link>
          <button onClick={open} aria-label={`Open cart, ${count} items`} className="relative -mr-2 p-2 text-black hover:text-primary">
            <Icon name="bag" size={22} />
            {count > 0 && (
              <span className="absolute right-0 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-secondary">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 bottom-0 ${home ? "top-[100px]" : "top-16"} z-40 bg-cream-light transition-[opacity,visibility] duration-200 lg:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <nav className="flex flex-col px-4 py-4" aria-label="Mobile">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="display flex items-center justify-between border-b border-line py-4 text-4xl text-black"
            >
              {item.label}
              <Icon name="chevronRight" size={22} />
            </Link>
          ))}
          <div className="mt-6 flex gap-6 text-sm font-medium">
            <Link href="/search" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
              <Icon name="search" size={18} /> Search
            </Link>
            <Link href="/account" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
              <Icon name="user" size={18} /> Account
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
