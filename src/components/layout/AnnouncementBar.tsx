"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { announcement } from "@/content/home";

// Shown on the home page only.
export default function AnnouncementBar() {
  const home = usePathname() === "/";
  // Repeated so the marquee loops seamlessly.
  const group = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden}>
      {announcement.messages.map((m) => (
        <span key={m} className="whitespace-nowrap">
          {m}
        </span>
      ))}
      <Link href={announcement.link.href} tabIndex={hidden ? -1 : 0} className="whitespace-nowrap font-semibold underline underline-offset-4">
        {announcement.link.label}
      </Link>
    </div>
  );
  if (!home) return null;
  return (
    <div className="overflow-hidden bg-primary py-2.5 text-[13px] text-secondary">
      <div className="flex w-max animate-marquee">
        {group(false)}
        {group(true)}
        {group(true)}
        {group(true)}
      </div>
    </div>
  );
}
