// Brand and contact details. Change values here and they update across the site.
export const site = {
  name: "Infuse Fragrance",
  copyrightYear: 2026,
  whatsappNumber: "8801611828164",
  whatsappMessage: "Hi Infuse! I need help choosing a perfume.",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61596601527662",
    instagram: "https://www.instagram.com/infuse_fragrance/",
    tiktok: "https://www.tiktok.com/@infusefragrance",
  },
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "For Him", href: "/shop/men" },
    { label: "For Her", href: "/shop/women" },
    { label: "Combos", href: "/shop/combos" },
  ],
} as const;

export const whatsappLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
