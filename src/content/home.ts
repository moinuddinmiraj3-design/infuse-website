// Home page copy. Edit the words here; the layout picks them up automatically.

export const announcement = [
  "12 signature scents for him and her",
  "Not sure what to pick? Take the 30-second scent finder",
  "Questions? Chat with us on WhatsApp",
];

export const hero = {
  eyebrow: "Perfume oils by Infuse",
  title: "Smell good all day without trying too hard",
  subtitle:
    "Concentrated perfume oils in 12 scents people actually ask about. Pick yours, order in a minute, and let the compliments do the rest.",
  primaryCta: { label: "Shop all perfumes", href: "/shop" },
  secondaryCta: { label: "Help me choose", href: "#find-your-scent" },
  imageNote: "Hero image: bottle close-up or lifestyle shot (wide 16:9 on desktop, 4:5 on mobile)",
};

export const collection = {
  eyebrow: "The collection",
  title: "Find your next favourite",
  subtitle: "Start with the scents everyone keeps coming back for.",
  tabs: [
    { id: "best", label: "Best Sellers" },
    { id: "him", label: "For Him" },
    { id: "her", label: "For Her" },
  ],
  viewAll: { label: "View all 12 scents", href: "/shop" },
};

export const categories = {
  title: "Shop the way you like",
  items: [
    {
      title: "For Him",
      text: "Fresh, woody and bold picks for every day and every night out.",
      href: "/shop/men",
      cta: "Shop men's scents",
      imageNote: "Men's lifestyle image",
    },
    {
      title: "For Her",
      text: "Soft florals and sweet scents that stay close and feel nice.",
      href: "/shop/women",
      cta: "Shop women's scents",
      imageNote: "Women's lifestyle image",
    },
    {
      title: "Combos",
      text: "Can't pick just one? Mix a few and keep a scent for every mood.",
      href: "/shop/combos",
      cta: "See combos",
      imageNote: "Group of bottles image",
    },
  ],
};

export const scentProfile = {
  eyebrow: "Know before you buy",
  title: "What does it actually smell like?",
  subtitle:
    "You can't smell a screen, so here's the next best thing. Pick a scent to see its notes, when to wear it and how strong it is.",
  featuredSlugs: ["khamrah", "dior-sauvage", "vampire-blood", "gucci-flora"],
  labels: {
    top: "First impression",
    heart: "After a few minutes",
    base: "What stays on you",
    bestFor: "Best for",
    strength: "Strength",
    longevity: "Lasting power",
    cta: "View this scent",
  },
};

export const findYourScent = {
  eyebrow: "Shop by mood",
  title: "Not sure where to start?",
  subtitle: "Pick the vibe you like and we'll show you the scents that match.",
  moods: [
    { id: "fresh", title: "Fresh & Clean", text: "Light, crisp and easy for daytime and hot weather." },
    { id: "sweet", title: "Sweet & Cosy", text: "Vanilla, fruits and soft sugar. Warm and friendly." },
    { id: "woody", title: "Woody & Warm", text: "Spices, woods and amber for evenings and cooler days." },
    { id: "bold", title: "Bold & Strong", text: "Deep and intense. For when you want to be noticed." },
  ],
  quiz: {
    title: "Still stuck? Take the scent finder",
    text: "Answer 3 quick questions and get your top matches in under 30 seconds.",
    cta: "Start the scent finder",
    href: "/scent-finder",
  },
};

export const comboBanner = {
  eyebrow: "Build your combo",
  title: "One scent for every mood",
  text: "Pick the scents you love and put them together in one order. Great for yourself, even better as a gift.",
  cta: { label: "Build a combo", href: "/shop/combos" },
  imageNote: "Combo / gift box image",
};

export const reviews = {
  eyebrow: "From our customers",
  title: "Don't just take our word for it",
  subtitle: "Real messages from people who ordered from us.",
  // Placeholders until real reviews and chat screenshots are added.
  items: Array.from({ length: 6 }, (_, i) => ({
    id: i,
    name: "Customer name",
    scent: "Scent they bought",
    text: "Customer review text goes here.",
    hasScreenshot: i % 2 === 0,
  })),
};

export const whyInfuse = {
  title: "Why people pick Infuse",
  items: [
    { icon: "drop", title: "Perfume oil, not spray", text: "Concentrated oil that sits close to your skin. A few dabs is all you need." },
    { icon: "bottle", title: "12 scents to choose from", text: "From fresh and clean to sweet and bold, there's something for everyone." },
    { icon: "chat", title: "Real help on WhatsApp", text: "Message us anytime and we'll help you pick the right scent." },
    { icon: "cart", title: "Easy to order", text: "Add to cart, check out in a few taps and you're done." },
  ],
};

export const reels = {
  eyebrow: "Seen on our page",
  title: "Infuse in real life",
  subtitle: "Tap a video, find the scent, add it to your cart.",
  // Each reel links to a product. Replace with real videos later.
  items: [
    { id: 1, productSlug: "khamrah" },
    { id: 2, productSlug: "vampire-blood" },
    { id: 3, productSlug: "gucci-flora" },
    { id: 4, productSlug: "dior-sauvage" },
    { id: 5, productSlug: "pink-chiffon" },
    { id: 6, productSlug: "hawas-ice" },
  ],
};

export const footer = {
  tagline: "Perfume oils made for everyday wear. Find the scent that feels like you.",
  columns: [
    {
      title: "Shop",
      links: [
        { label: "All perfumes", href: "/shop" },
        { label: "For Him", href: "/shop/men" },
        { label: "For Her", href: "/shop/women" },
        { label: "Combos", href: "/shop/combos" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Contact us", href: "/contact" },
        { label: "Delivery info", href: "/delivery" },
        { label: "Track your order", href: "/track-order" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Infuse",
      links: [
        { label: "About us", href: "/about" },
        { label: "Scent finder", href: "/scent-finder" },
        { label: "Privacy policy", href: "/privacy-policy" },
        { label: "Terms", href: "/terms" },
      ],
    },
  ],
  whatsappCta: "Need help choosing? Chat with us",
};
