// Home page copy. Edit the words here; the layout picks them up automatically.
// In headings, wrap a word in [square brackets] to put the highlight box behind it.

export const announcement = {
  messages: ["Signature scents for him and her", "Not sure which one? Chat with us on WhatsApp"],
  link: { label: "Shop Now", href: "/shop" },
};

export const hero = {
  // Slide 1 = the brand hook. Slides 2 and 3 = the two things Infuse sells.
  slides: [
    {
      eyebrow: "Fragrance by the culture, for the culture",
      title: "Real Fragrance,\nand Everyone Can Tell",
      cta: { label: "Shop Now", href: "/shop" },
      imageNote: "Hero slide 1 image",
    },
    {
      eyebrow: "Premium perfume oils",
      title: "One Dab and They'll Ask What You're Wearing",
      cta: { label: "Shop Perfume Oils", href: "/shop?type=oils" },
      imageNote: "Hero slide 2 image",
    },
    {
      eyebrow: "Decants of original perfumes",
      title: "Wear the Icons Without Buying the Full Bottle",
      cta: { label: "Shop Decants", href: "/shop?type=decants" },
      imageNote: "Hero slide 3 image",
    },
  ],
};

export const productTabs = {
  eyebrow: "Your next favourite is waiting",
  title: "Picked by You, [Loved] by Everyone",
  tabs: [
    { id: "best", label: "Best Sellers" },
    { id: "new", label: "New In" },
  ],
};

// Four reasons to shop, around one shaped photo. Hover or tap a point to switch the photo.
export const showcase = {
  items: [
    {
      icon: "bottle",
      title: "For Him & For Her",
      text: "Fresh, woody, sweet or soft. Scents picked for every mood and every day of the week.",
      imageNote: "Photo for him & her",
    },
    {
      icon: "drop",
      title: "Combo Packs",
      text: "Pair your favourites in one pack, made for gifting or for keeping a scent for every occasion.",
      imageNote: "Combo pack photo",
    },
    {
      icon: "shield",
      title: "Never Fake",
      text: "No counterfeits and no copies passed off as originals. What you order is what you get.",
      imageNote: "Authenticity photo",
    },
    {
      icon: "chat",
      title: "Help on WhatsApp",
      text: "Not sure which one is yours? Message us and we'll help you pick the right scent.",
      imageNote: "WhatsApp help photo",
    },
  ],
};

export const collections = {
  items: [
    {
      title: "For Him",
      text: "Fresh, woody and bold scents for every day and every night out.",
      cta: "Shop Collection",
      href: "/shop/men",
      imageNote: "For Him collection image",
    },
    {
      title: "For Her",
      text: "Soft florals and sweet scents that stay close and feel nice.",
      cta: "Shop Collection",
      href: "/shop/women",
      imageNote: "For Her collection image",
    },
    {
      title: "Combos",
      text: "Can't pick just one? Put a few together and keep a scent for every mood.",
      cta: "Shop Collection",
      href: "/shop/combos",
      imageNote: "Combos collection image",
    },
  ],
};

// Brand promise: editorial section, adapted from Infuse's own brand announcement.
export const brandPromise = {
  eyebrow: "Our promise",
  title: "No Fake Perfumes. Just the [Real Thing.]",
  text: "Fragrance is more than a scent. It's how you show your personality, your confidence and your culture. So we keep it honest, with two ways to wear it.",
  points: [
    {
      n: "01",
      title: "Premium Perfume Oils",
      text: "Carefully picked oils for anyone who loves a beautiful scent that lasts.",
    },
    {
      n: "02",
      title: "Decants of Original Perfumes",
      text: "Real fragrance taken from original branded bottles, in smaller sizes, so you can enjoy the scents you love.",
    },
  ],
  promise: "We never sell counterfeit perfumes or pass off fakes as originals.",
  cta: { label: "Discover Your Fragrance", href: "/shop" },
  imageNote: "Brand photo (tall, editorial)",
};

export const favourites = {
  eyebrow: "From our customers",
  title: "[Favourites] From the First Dab",
};

export const shopTheLook = {
  title: "The Scent You'll Reach For [Every Day]",
  productSlugs: ["dior-sauvage", "hawas-ice", "khamrah"],
  // Dots on the photo: x / y in percent, each linked to a product above.
  hotspots: [
    { x: 30, y: 42 },
    { x: 55, y: 60 },
    { x: 74, y: 35 },
  ],
  text: "Fresh, clean and easy to wear. The kind of scent people notice without it being too much, from the morning commute to dinner plans.",
  imageNote: "Lifestyle photo with bottles in it",
};

export const collectionBand = {
  title: "Sweet Scents, [Big] Compliments",
  productSlugs: ["kyle-marshmallow", "pink-chiffon", "blueberry-musk", "swy", "ultra-male"],
  cta: { label: "Shop Collection", href: "/shop?mood=sweet" },
  imageNote: "Full-width background image",
};

export const reels = {
  eyebrow: "Seen on our page",
  title: "Infuse in [Real Life]",
  // Each reel links to a product. Replace with real videos later.
  items: [
    { id: 1, handle: "@infuse.fragrance", productSlug: "khamrah" },
    { id: 2, handle: "@infuse.fragrance", productSlug: "vampire-blood" },
    { id: 3, handle: "@infuse.fragrance", productSlug: "gucci-flora" },
    { id: 4, handle: "@infuse.fragrance", productSlug: "dior-sauvage" },
    { id: 5, handle: "@infuse.fragrance", productSlug: "pink-chiffon" },
    { id: 6, handle: "@infuse.fragrance", productSlug: "hawas-ice" },
  ],
};

export const footer = {
  // Left side of the footer: tagline, what Infuse offers, socials and a shop button.
  // No newsletter (Infuse doesn't run an email list). Payment/delivery badges go here once confirmed.
  // Two lines: first in black, second in the maroon accent like other titles.
  tagline: ["Fragrance by the culture,", "for the culture."],
  points: [
    { icon: "bottle", text: "Premium perfume oils" },
    { icon: "drop", text: "Decants of original perfumes" },
    { icon: "shield", text: "No counterfeits, ever" },
    { icon: "chat", text: "Order easily on WhatsApp" },
  ],
  cta: { label: "Shop Now", href: "/shop" },
  // Links: only pages Infuse will actually have. Add more here as pages go live.
  columns: [
    {
      title: "Shop",
      links: [
        { label: "Best sellers", href: "/shop?sort=best" },
        { label: "New in", href: "/shop?sort=new" },
        { label: "For him", href: "/shop/men" },
        { label: "For her", href: "/shop/women" },
        { label: "Combos", href: "/shop/combos" },
        { label: "All perfumes", href: "/shop" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Infuse", href: "/about" },
        { label: "Privacy policy", href: "/privacy-policy" },
        { label: "Terms of service", href: "/terms" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Shipping & delivery", href: "/delivery" },
        { label: "Returns & refunds", href: "/refund-policy" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact us", href: "/contact" },
      ],
    },
  ],
  followTitle: "Follow Us on Facebook",
  followHandle: "Infuse Fragrance",
  followImageNote: "Facebook page photo",
};
