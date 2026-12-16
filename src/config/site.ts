// Brand and contact details. Change values here and they update across the site.
export const site = {
  name: "Infuse Fragrance",
  copyrightYear: 2026,
  // TODO: add the WhatsApp number with country code, no + or spaces, e.g. "8801XXXXXXXXX"
  whatsappNumber: "",
  whatsappMessage: "Hi Infuse! I need help choosing a perfume.",
  social: {
    facebook: "#",
    instagram: "#",
    tiktok: "#",
  },
  nav: [
    { label: "Shop All", href: "/shop" },
    { label: "For Him", href: "/shop/men" },
    { label: "For Her", href: "/shop/women" },
    { label: "Combos", href: "/shop/combos" },
    { label: "Find Your Scent", href: "/#find-your-scent" },
  ],
} as const;

export const whatsappLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
