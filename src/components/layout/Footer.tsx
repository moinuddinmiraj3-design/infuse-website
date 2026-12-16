"use client";

import Link from "next/link";
import { site, whatsappLink } from "@/config/site";
import { footer } from "@/content/home";
import { buttonClass } from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Icon from "@/components/ui/Icon";
import Logo from "./Logo";

const socials = [
  { name: "facebook", label: "Facebook", href: site.social.facebook },
  { name: "instagram", label: "Instagram", href: site.social.instagram },
  { name: "tiktok", label: "TikTok", href: site.social.tiktok },
  { name: "whatsapp", label: "WhatsApp", href: whatsappLink() },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream-light text-black">
      {/* Brand block + links */}
      <div className="grid gap-12 px-4 py-14 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-20">
        <div className="max-w-md">
          <Logo className="w-[150px] text-primary" />
          <p className="mt-5 text-lg leading-snug">{footer.tagline}</p>

          <ul className="mt-8 space-y-3">
            {footer.points.map((pt) => (
              <li key={pt.text} className="flex items-center gap-3 text-[15px] font-medium">
                <Icon name={pt.icon} size={20} className="shrink-0 text-primary" />
                {pt.text}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.label}
                {...(s.name === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-black transition-colors hover:border-primary hover:text-primary"
              >
                <Icon name={s.name} size={20} />
              </a>
            ))}
            <Link href={footer.cta.href} className={buttonClass("primary")}>
              {footer.cta.label}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-16 gap-y-10 sm:grid-cols-3">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 font-sans text-sm font-semibold">{col.title}</h3>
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
      </div>
    </footer>
  );
}
