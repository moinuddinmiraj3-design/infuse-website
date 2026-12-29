// Image notes: first line = what the photo shows, second line = the size to deliver.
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
      imageNote: "Hero slide 1 image\nDesktop 2400 × 1000 px + Phone 1080 × 2100 px\nKeep subject centred",
    },
    {
      eyebrow: "Premium perfume oils",
      title: "One Dab and They'll Ask What You're Wearing",
      cta: { label: "Shop Now", href: "/shop?type=oils" },
      imageNote: "Hero slide 2 image\nDesktop 2400 × 1000 px + Phone 1080 × 2100 px\nKeep subject centred",
    },
    {
      // Decants launch later: no shop link yet, the slide teases them.
      eyebrow: "Coming soon: decants of original perfumes",
      title: "Wear the Icons Without Buying the Full Bottle",
      cta: { label: "Shop Now", href: "/shop?type=oils" },
      imageNote: "Hero slide 3 image\nDesktop 2400 × 1000 px + Phone 1080 × 2100 px\nKeep subject centred",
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
  title: "What Makes Us Different?",
  // Order: left column top to bottom, then right column. The photo cycles through them in this order.
  items: [
    {
      icon: "shield",
      title: "Honest, Always",
      text: "We'd rather lose a sale than sell you a fake. Every bottle we send is exactly what we say it is.",
      imageNote: "Infuse bottle held up close\n1:1 · 1200 × 1200 px · subject centred",
    },
    {
      icon: "spark",
      title: "Made for the Culture",
      text: "Scent is part of how we dress up here, from office days to weddings and dawats. We pick for those moments.",
      imageNote: "Getting ready for an event\n1:1 · 1200 × 1200 px · subject centred",
    },
    {
      icon: "chat",
      title: "Real People, Real Advice",
      text: "You talk to us, not a bot. If a scent isn't right for you, we'll tell you, and point you to one that is.",
      imageNote: "Someone chatting with Infuse on their phone\n1:1 · 1200 × 1200 px · subject centred",
    },
    {
      icon: "glow",
      title: "Wear Your Confidence",
      text: "Fragrance speaks before you do. Every Infuse scent is chosen to make you feel more like yourself.",
      imageNote: "Confident portrait wearing an Infuse scent\n1:1 · 1200 × 1200 px · subject centred",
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
      imageNote: "For Him collection image\n1:1 · 1600 × 1600 px · subject in the middle third",
    },
    {
      title: "For Her",
      text: "Soft florals and sweet scents that stay close and feel nice.",
      cta: "Shop Collection",
      href: "/shop/women",
      imageNote: "For Her collection image\n1:1 · 1600 × 1600 px · subject in the middle third",
    },
    {
      title: "Combos",
      text: "Can't pick just one? Put a few together and keep a scent for every mood.",
      cta: "Shop Collection",
      href: "/shop/combos",
      imageNote: "Combos collection image\n1:1 · 1600 × 1600 px · subject in the middle third",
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
      soon: true, // shows a "Coming soon" label under the title
      text: "Real fragrance taken from original branded bottles, in smaller sizes, so you can enjoy the scents you love.",
    },
  ],
  promise: "We never sell counterfeit perfumes or pass off fakes as originals.",
  cta: { label: "Discover Your Fragrance", href: "/shop" },
  imageAlt: "Infuse perfume oil bottles stacked on sandstone against a maroon backdrop",
};

// Comparison table under Our Promise. Each value is either a yes/no tick or a short phrase.
export const compare = {
  eyebrow: "Why Infuse",
  title: "Know What You're [Paying For]",
  sticker: "The real deal",
  columns: ["Infuse", "Replica sellers", "Full bottles"],
  rows: [
    { label: "Real, not a copy", values: [true, false, true] },
    { label: "Real scent in a small size", values: [true, false, false] },
    { label: "What you get", values: ["As labelled", "Guesswork", "As labelled"] },
    { label: "Your money goes on", values: ["What you'll wear", "A copy", "The full bottle"] },
  ],
  cta: { label: "Shop Now", href: "/shop" },
};
export const favourites = {
  eyebrow: "From our customers",
  title: "[Favourites] From the First Dab",
};

export const shopTheLook = {
  title: "The Scent You'll Reach For [Every Day]",
  productSlugs: ["hawas-fire", "dior-sauvage", "hawas-ice"], // dot order: left bottle, front bottle, right bottle
  // Dots on the photo: x / y in percent, each linked to a product above.
  hotspots: [
    { x: 23, y: 37.5 },
    { x: 52, y: 55.5 },
    { x: 74.5, y: 29.5 },
  ],
  text: "Fresh, clean and easy to wear. The kind of scent people notice without it being too much, from the morning commute to dinner plans.",
  imageAlt: "Three Infuse perfume bottles on cream plinths against a maroon backdrop",
};

export const collectionBand = {
  // Our most-loved combo: three scents sold together.
  title: "Meet the [Super Trio]",
  productSlugs: ["hawas-fire", "vampire-blood", "blueberry-musk"],
  cta: { label: "Shop the Trio", href: "/combos/super-trio" },
};

export const reels = {
  eyebrow: "Seen on our page",
  title: "Infuse in [Real Life]",
  // Each reel links to a product. Replace with real videos later.
  items: [
    { id: 1, handle: "@infuse_fragrance", productSlug: "khamrah" },
    { id: 2, handle: "@infuse_fragrance", productSlug: "vampire-blood" },
    { id: 3, handle: "@infuse_fragrance", productSlug: "gucci-flora" },
    { id: 4, handle: "@infuse_fragrance", productSlug: "dior-sauvage" },
    { id: 5, handle: "@infuse_fragrance", productSlug: "pink-chiffon" },
    { id: 6, handle: "@infuse_fragrance", productSlug: "hawas-ice" },
  ],
};

export const footer = {
  // Left side of the footer: tagline, what Infuse offers, socials and a shop button.
  // No newsletter (Infuse doesn't run an email list). Payment/delivery badges go here once confirmed.
  // Two lines: first in black, second in the maroon accent like other titles.
  tagline: ["Fragrance by the culture,", "for the culture."],
  points: [
    { icon: "bottle", text: "Premium perfume oils" },
    { icon: "drop", text: "Decants of original perfumes (coming soon)" },
    { icon: "shield", text: "No counterfeits, ever" },
    { icon: "chat", text: "Order easily on WhatsApp" },
  ],
  cta: { label: "Shop Now", href: "/shop" },
  // Links: only pages Infuse will actually have. Add more here as pages go live.
  columns: [
    {
      title: "Shop",
      links: [
        { label: "Best sellers", href: "/shop/best-sellers" },
        { label: "New in", href: "/shop/new-in" },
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
        { label: "Our promise", href: "/our-promise" },
        { label: "Loyalty card", href: "/loyalty-card" },
        { label: "Privacy policy", href: "/privacy-policy" },
        { label: "Terms & conditions", href: "/terms" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Shipping & delivery", href: "/delivery" },
        { label: "Returns & exchanges", href: "/refund-policy" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact us", href: "/contact" },
      ],
    },
  ],
  followTitle: "Follow Us on Facebook",
  followHandle: "Infuse Fragrance",
  followImageNote: "Facebook page photo",
};

// FAQ above the footer. Answers in [square brackets] are waiting on real details from Infuse.
export const faq = {
  title: "FAQs",
  imageAlt: "Hand taking an Infuse perfume oil out of a leather bag",
  items: [
    {
      q: "What's the difference between a perfume oil and a decant?",
      a: "Our perfume oils are our own scents in oil form, made to be dabbed on. A decant is a smaller bottle of an original designer perfume, poured straight from the real bottle so you can wear it without buying the full size. Our decants are coming soon.",
    },
    {
      q: "Are your decants really from original perfumes?",
      a: "Yes. Our decants are coming soon, and every one will be poured from an original branded bottle. We never sell counterfeits or pass off copies as originals.",
    },
    {
      q: "How do I wear a perfume oil?",
      a: "Dab a little on your pulse points: the inside of your wrists, your neck and behind your ears. Let it sit instead of rubbing it in, so the scent stays as it should.",
    },
    {
      q: "Not sure which scent to pick?",
      a: "Message us on WhatsApp and tell us what you usually wear or what you like. We'll suggest a few scents that suit you.",
    },
    {
      q: "How long does delivery take?",
      a: "Delivery usually takes 48 to 72 hours after your order is confirmed, anywhere in Bangladesh. The charge is ৳80 inside Dhaka Metro and ৳140 outside Dhaka Metro, paid in advance through bKash.",
    },
    {
      q: "What payment methods do you accept?",
      a: "Cash on Delivery, with no extra COD fee. The delivery charge is paid in advance through bKash, and you pay the rest when your parcel arrives.",
    },
  ],
};
