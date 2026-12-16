import Link from "next/link";
import { site, whatsappLink } from "@/config/site";
import { footer } from "@/content/home";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-primary text-secondary">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="flex flex-col items-start gap-6">
            <Logo className="h-12 w-auto text-secondary" />
            <p className="max-w-sm text-[15px] leading-relaxed text-secondary/80">{footer.tagline}</p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-secondary/40 px-5 py-3 text-sm font-semibold hover:bg-secondary hover:text-primary"
            >
              <Icon name="chat" size={18} /> {footer.whatsappCta}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-secondary/60">{col.title}</h3>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[15px] text-secondary/90 hover:text-secondary hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-6 border-t border-secondary/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-secondary/60">
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-2">
            {(["facebook", "instagram", "tiktok"] as const).map((s) => (
              <a
                key={s}
                href={site.social[s]}
                aria-label={s}
                className="rounded-full border border-secondary/25 p-2.5 text-secondary/90 hover:bg-secondary hover:text-primary"
              >
                <Icon name={s} size={18} />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
