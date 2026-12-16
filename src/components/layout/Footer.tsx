"use client";

import Link from "next/link";
import { site } from "@/config/site";
import { footer } from "@/content/home";
import Heading from "@/components/ui/Heading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream-light text-black">
      {/* Newsletter + links */}
      <div className="grid gap-12 px-4 py-14 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <Heading text={footer.newsletterTitle} as="h2" className="text-3xl sm:text-[40px]" />
          <form
            className="mt-8 flex max-w-md gap-2"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder={footer.newsletterPlaceholder}
              className="h-12 min-w-0 flex-1 rounded-full bg-sand px-5 text-base text-black placeholder:text-black/50 focus:outline-2 focus:outline-primary"
            />
            <button className="h-12 shrink-0 rounded-full bg-primary px-6 font-heading font-medium tracking-[-0.03em] text-secondary hover:bg-primary-dark">
              {footer.newsletterButton}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-x-16 gap-y-10 sm:grid-cols-3">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 font-sans text-sm font-semibold">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-black/80 hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Giant logo + Instagram strip */}
      <div className="grid items-end gap-8 px-4 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:px-8">
        <Logo className="w-full text-primary" />
        <div className="pb-2">
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <ImagePlaceholder key={i} className="aspect-square w-full rounded-lg" />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="display text-xl">{footer.followTitle}</span>
            <a href={site.social.instagram} className="text-sm font-medium underline underline-offset-4">
              {footer.followHandle}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 flex flex-col gap-4 border-t border-line px-4 py-6 text-[13px] sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>
          © {site.copyrightYear} {site.name}.
        </p>
        <div className="flex gap-1">
          {(["facebook", "instagram", "tiktok"] as const).map((s) => (
            <a key={s} href={site.social[s]} aria-label={s} className="p-2 hover:text-primary">
              <Icon name={s} size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
