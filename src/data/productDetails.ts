// Long-form details for the product page accordions (Description, Fragrance Notes,
// Longevity & Projection, Ideal For). Keyed by product slug.
// Hours and projection levels always follow our own product data in products.ts;
// the note pyramids were checked against public fragrance listings and matched to our notes.

export type ProductDetail = {
  about: string[]; // Description paragraphs
  pyramid: { top: string[]; heart: string[]; base: string[] };
  longevity: string;
  projection: string;
  idealFor: string;
};

export const productDetails: Record<string, ProductDetail> = {
  "vampire-blood": {
    about: [
      "Vampire Blood opens with dark berries and juicy fruit, so the first impression is sweet but never light. As it settles, a deep floral heart and a touch of warm spice give it a darker, more mysterious feel.",
      "The base is where it stays with you: warm amber, soft musk and smooth woods that hold close to the skin for hours. It's the scent for people who want to be remembered after they leave the room.",
    ],
    pyramid: {
      top: ["Dark Berries", "Juicy Fruit"],
      heart: ["Dark Floral", "Warm Spice"],
      base: ["Amber", "Musk", "Sweet Woods"],
    },
    longevity: "The berry opening is brightest in the first hour, then the amber and musk base carries through the evening and is often still there the next morning on clothes.",
    projection: "For the first few hours people near you will notice it; after that it settles into a closer, warm trail. Two or three dabs are plenty.",
    idealFor: "Made for evenings, date nights and winter, when a richer, darker scent feels right. Great for weddings, dinners and special occasions, and a favourite with anyone who likes bold, sweet fragrances that stand out.",
  },
  "blueberry-musk": {
    about: [
      "Blueberry Musk starts with ripe blueberry and a mix of fresh fruit, juicy and sweet without feeling heavy. A light floral touch in the middle keeps it soft and easy to wear.",
      "It dries down to clean musk with a little vanilla and soft woods, so it smells fresh and comforting at the same time. A simple, likeable scent you can wear every day without thinking twice.",
    ],
    pyramid: {
      top: ["Blueberry", "Blackberry", "Fresh Fruit"],
      heart: ["Soft Florals"],
      base: ["Musk", "Vanilla", "Soft Woods"],
    },
    longevity: "The fruity top is strongest early on, then the soft musk and vanilla stay on the skin for the rest of the day.",
    projection: "People close to you will catch it, but it never fills a room, which makes it safe for class, work and crowded places.",
    idealFor: "An everyday scent for college, casual outings and hot summer days. A good pick for anyone who loves sweet, fruity fragrances and wants something light enough to wear all day.",
  },
  khamrah: {
    about: [
      "Khamrah opens warm and spicy, with cinnamon and a hint of nutmeg lifted by a touch of citrus. Within minutes it turns sweet and rich, like dates and praline straight from the oven.",
      "The base is creamy vanilla, amber and soft woods, deep and cosy without turning sharp. It's a full, warm gourmand scent that feels made for cold nights and big occasions.",
    ],
    pyramid: {
      top: ["Cinnamon", "Nutmeg", "Bergamot"],
      heart: ["Dates", "Praline", "Soft Florals"],
      base: ["Vanilla", "Tonka Bean", "Amber", "Woods", "Musk"],
    },
    longevity: "The spice and sweetness stay rich for most of the day, and the vanilla and amber base clings to skin and clothes well into the night.",
    projection: "It leaves a warm trail that people notice, especially in the first few hours. One or two dabs is enough for indoor settings.",
    idealFor: "Best for evenings, winter and autumn, dates and special occasions like weddings and Eid dinners. A must-try for anyone who loves sweet, spicy gourmand scents.",
  },
  "hawas-ice": {
    about: [
      "Hawas Ice opens with a cold burst of citrus and crisp apple, sharpened by a little star anise. It feels like the first breath of cool air on a hot day.",
      "The heart brings in a watery, icy freshness with a soft fruity edge, then settles into clean musk, amber and driftwood. Fresh from start to finish, without turning sour or thin.",
    ],
    pyramid: {
      top: ["Apple", "Bergamot", "Lemon", "Star Anise"],
      heart: ["Marine Notes", "Ice Accord", "Plum", "Cardamom"],
      base: ["Amber", "Musk", "Moss", "Driftwood"],
    },
    longevity: "The icy citrus opening is strongest early on, then the musky, woody base keeps you smelling fresh through a full work day.",
    projection: "It's noticeable around you in the first few hours, then sits closer to the skin. Clean enough that it never feels too much.",
    idealFor: "Made for hot Bangladeshi summers, daily wear, the office and the gym. Ideal for anyone who prefers fresh, clean scents over sweet or heavy ones.",
  },
  "hawas-fire": {
    about: [
      "Hawas Fire is the warmer side of Hawas. It opens with bright citrus and aromatic sage, fresh at first but with a spicy edge that tells you it's going somewhere deeper.",
      "In the heart, a soft floral note and a hint of sea air keep it smooth, before smoky woods, amber and musk take over. Fresh and bold at the same time, it's built to get noticed.",
    ],
    pyramid: {
      top: ["Citrus", "Clary Sage", "Fresh Spice"],
      heart: ["Jasmine", "Marine Notes", "Aromatics"],
      base: ["Smoky Woods", "Amber", "Ambergris", "Musk"],
    },
    longevity: "The citrus opening fades into a smoky amber base that holds strong through the evening.",
    projection: "It projects well for the first several hours and leaves a clear trail. Two dabs is usually enough.",
    idealFor: "Great for winter, evenings and nights out, but fresh enough for daily wear too. For people who want a confident, bold scent that still feels clean.",
  },
  "dior-sauvage": {
    about: [
      "Dior Sauvage opens with juicy bergamot and a sharp kick of pepper, fresh and clean in a way almost everyone likes. It's one of the most recognisable fresh scents around.",
      "Underneath, lavender and spicy aromatics add character, and the base of ambroxan and woods gives it that warm, slightly salty finish that lasts. Easy to wear, hard to get wrong.",
    ],
    pyramid: {
      top: ["Bergamot", "Pepper"],
      heart: ["Lavender", "Pink Pepper", "Geranium", "Elemi", "Vetiver"],
      base: ["Ambroxan", "Cedarwood", "Labdanum"],
    },
    longevity: "The fresh bergamot opening settles into a warm ambroxan and woody base that stays with you from morning to night.",
    projection: "People will notice it in the first few hours, and it keeps a steady, clean trail after that.",
    idealFor: "Works in every season and almost every setting: daily wear, the office, evenings out. A safe, reliable choice for the modern man who wants one scent that does it all.",
  },
  swy: {
    about: [
      "Stronger With You opens with aromatic lavender, a little sage and soft spice, fresh at first but already warm. It's smooth from the very start.",
      "The heart turns nutty and sweet, like roasted chestnut, and the base is warm vanilla with a soft balsamic glow. Comforting and polished, it's the kind of scent people lean in to ask about.",
    ],
    pyramid: {
      top: ["Lavender", "Cardamom", "Pink Pepper"],
      heart: ["Sage", "Herbal Notes", "Soft Spice"],
      base: ["Chestnut", "Vanilla", "Balsamic Notes", "Powdery Woods"],
    },
    longevity: "The lavender opening softens into a sweet vanilla and chestnut base that stays smooth all day.",
    projection: "Noticeable around you without being loud, so it fits close settings like the office or a dinner.",
    idealFor: "An all-season scent for day and night: daily wear, the office and evening outings. For anyone who wants something warm and refined that's easy to wear anywhere.",
  },
  "ultra-male": {
    about: [
      "JPG Ultra Male opens with juicy pear and bright bergamot, cooled by mint and lavender. It's sweet right away, but fresh enough to keep it from feeling sticky.",
      "In the heart, warm cinnamon and a little sage add spice, then a rich, dark vanilla base takes over with a powdery, slightly green finish. Sweet, bold and impossible to ignore.",
    ],
    pyramid: {
      top: ["Pear", "Bergamot", "Mint", "Lavender"],
      heart: ["Cinnamon", "Clary Sage", "Warm Spice"],
      base: ["Black Vanilla", "Amber", "Woods"],
    },
    longevity: "The fruity, fresh opening gives way to a sweet vanilla base that holds strong through the night.",
    projection: "It fills the space around you in the first few hours and leaves a sweet trail people remember.",
    idealFor: "Best for nights, winter and evening wear, dates and special occasions. A top choice for gourmand lovers who want a sweet scent with real presence.",
  },
  "le-male-elixir": {
    about: [
      "JPG Le Male Elixir opens with aromatic lavender and a cool touch of mint, fresh but already hinting at the richness underneath.",
      "It quickly warms up into golden honey, deep vanilla and amber, finished with tonka and a smooth tobacco note. Thick, sweet and long-lasting, it's a statement scent for cold nights.",
    ],
    pyramid: {
      top: ["Lavender", "Mint"],
      heart: ["Vanilla", "Benzoin", "Amber"],
      base: ["Honey", "Tonka Bean", "Tobacco"],
    },
    longevity: "The honey and vanilla base is dense and stays on skin and clothes for a long time.",
    projection: "It projects well and leaves a warm, sweet trail. Go light indoors: one or two dabs is enough.",
    idealFor: "Made for nights, winter and evening wear, dates and special occasions. For sweet fragrance lovers who want a rich, honeyed scent that lasts.",
  },
  "pink-chiffon": {
    about: [
      "Pink Chiffon opens with soft peach, pear and sweet berries, fruity and bright without being too sugary.",
      "The heart is light and floral, with jasmine and lily, and the base settles into creamy vanilla, a hint of coconut and soft white musk. Gentle, sweet and pretty, it feels like a soft scarf on the skin.",
    ],
    pyramid: {
      top: ["Peach", "Pear", "Mandarin", "Wild Berries"],
      heart: ["Jasmine", "Lily", "Tiare Flower", "Apple"],
      base: ["Vanilla", "Coconut", "Sandalwood", "White Musk"],
    },
    longevity: "The fruity top fades into a soft vanilla musk that stays close to the skin through the day.",
    projection: "It stays pleasant and close, perfect for people who don't want a strong, loud scent.",
    idealFor: "An easy everyday scent for college, casual outings, spring and summer. Loved by anyone who wants something soft, sweet and feminine.",
  },
  "gucci-flora": {
    about: [
      "Gucci Flora opens with bright mandarin, red berries and pear blossom, fresh and cheerful from the first moment.",
      "The heart is full of white flowers, with gardenia and jasmine at the centre, and the base is a soft mix of brown sugar, patchouli and musk. Fresh, floral and elegant, it's easy to wear from morning to evening.",
    ],
    pyramid: {
      top: ["Mandarin", "Red Berries", "Pear Blossom"],
      heart: ["Gardenia", "Jasmine", "Frangipani"],
      base: ["Brown Sugar", "Patchouli", "Musk"],
    },
    longevity: "The citrus opening settles into a soft floral, powdery base that stays fresh all day.",
    projection: "Noticeable when people are close, never overpowering, so it suits the office and daytime plans.",
    idealFor: "Perfect for daily wear, the office and casual outings, especially in spring and summer. A favourite for anyone who loves fresh, feminine florals.",
  },
  "kayali-marshmallow": {
    about: [
      "Kayali Marshmallow opens with crisp pink lady apple, a little lemon and juicy strawberry. It's playful and sweet from the very first second.",
      "The heart is fluffy pink marshmallow with coconut and a touch of orange blossom, and the base is whipped vanilla, raspberry sugar and soft woods. Sugary, creamy and fun, it smells like a treat.",
    ],
    pyramid: {
      top: ["Pink Lady Apple", "Lemon", "Strawberry"],
      heart: ["Marshmallow", "Coconut", "Orange Blossom"],
      base: ["Whipped Vanilla", "Raspberry Sugar", "Sandalwood", "Musk"],
    },
    longevity: "The fruity opening melts into a creamy marshmallow and vanilla base that stays sweet through the day.",
    projection: "It's noticeable around you, especially in the first few hours, and leaves a sweet trail people love.",
    idealFor: "Easy for daily wear and casual outings, and sweet enough for evenings and date nights. Made for sweet fragrance lovers.",
  },
};
