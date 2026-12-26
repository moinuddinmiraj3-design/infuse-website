// Contact page copy. Change values here and the page updates. Leave phone or email as "" to hide that card.
export const contactPage = {
  label: "Contact",
  eyebrow: "Contact us",
  title: "Talk to a real person",
  intro:
    "Not sure which scent suits you, or want to check on an order? Message us and someone from the Infuse team will reply.",
  whatsapp: {
    title: "WhatsApp",
    text: "The quickest way to reach us. Ask for a recommendation, confirm an order or send a photo of your parcel.",
    cta: "Chat on WhatsApp",
  },
  phone: {
    title: "Call us",
    number: "+880 1611-828164",
    text: "For order questions and delivery updates.",
  },
  email: {
    title: "Email",
    address: "infusefragrancebd@gmail.com",
    text: "For bulk orders, gifting and business enquiries.",
  },
  hours: {
    title: "When we reply",
    lines: ["Every day, including weekends", "9 AM – 11 PM"],
  },
  online: {
    title: "Our shop",
    status: "Coming soon",
    text: "We're working on our first Infuse store. Until it opens, we bring every scent straight to your door, anywhere in Bangladesh.",
  },
  social: {
    title: "Follow along",
    text: "New scents, restocks and offers go up here first.",
  },
  help: {
    title: "Quick answers",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping & delivery", href: "/delivery" },
      { label: "Returns & exchanges", href: "/refund-policy" },
    ],
  },
} as const;
