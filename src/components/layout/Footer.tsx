"use client";

import Link from "next/link";
import { site, whatsappLink } from "@/config/site";
import { footer } from "@/content/home";
import { buttonClass } from "@/components/ui/Button";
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
      <div className="grid gap-14 px-4 py-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:px-8 lg:py-20">
        <div className="max-w-md">
          <p className="display text-[28px] leading-[1.1] sm:text-[34px]">
            <span className="block">{footer.tagline[0]}</span>
            <span className="block text-primary">{footer.tagline[1]}</span>
          </p>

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

        <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 lg:gap-x-20">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-black/50">{col.title}</h3>
              <ul className="space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-base text-black hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Logo + one Facebook image, Teddy-style */}
      <div className="grid items-end gap-10 px-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-20 lg:px-8">
        <Logo className="w-full max-w-[720px] text-primary" />
        <a href={site.social.facebook} className="group block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/footer-facebook-480.webp"
            srcSet="/images/footer-facebook-480.webp 480w, /images/footer-facebook-960.webp 960w"
            sizes="(min-width: 1024px) 420px, 100vw"
            width={480}
            height={270}
            alt="Infuse perfume bottle on a chessboard"
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full rounded-xl bg-sand object-cover object-center"
          />
          <div className="mt-3 flex items-center justify-between gap-4">
            <span className="display text-xl">{footer.followTitle}</span>
            <span className="text-sm font-medium underline underline-offset-4 group-hover:text-primary">{footer.followHandle}</span>
          </div>
        </a>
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
