// Product page copy shared by every product. Product-specific details live in src/data/products.ts.
// Words in [brackets] inside answers are placeholders waiting for real details.
export const productPage = {
  waHelp: { lead: "Not sure which size?", link: "Ask us on WhatsApp" },
  trust: [
    { icon: "shield", text: "100% original oils" },
    { icon: "timer", text: "Poured fresh" },
    { icon: "truck", text: "Home delivery" },
    { icon: "bottle", text: "Leak-proof pack" },
  ],
  howToApply:
    "Dab a little on your pulse points: the inside of your wrists, your neck and behind your ears. Let it sit instead of rubbing it in, so the scent stays as it should. Keep the bottle closed and away from direct sun.",
  delivery: "Delivery anywhere in Bangladesh, usually within 48 to 72 hours after your order is confirmed. ৳80 inside Dhaka Metro, ৳140 outside Dhaka Metro, paid in advance through bKash. Pay for the perfume in cash when it arrives, with no extra COD fee.",
  relatedTitle: "You May [Also Like]",
  // How-to-apply band after the details: one photo per step, same on every product page.
  howTo: {
    eyebrow: "How to use",
    title: "How to Apply [Perfume Oil]",
    steps: [
      { title: "Pulse points first", text: "Dab a drop on the inside of each wrist, where warm skin helps the scent open up." },
      { title: "Rub gently", text: "Press your wrists together lightly to spread the oil. A soft touch is all it needs." },
      { title: "Behind ears and neck", text: "Touch your wrists behind each ear and along your neck, so the scent stays close as you move." },
      { title: "On clothes lightly", text: "Add a light touch to your collar or scarf to keep it with you longer. Try a hidden spot first on delicate fabric." },
    ],
  },
  // Customer reviews slider. Replace with real reviews only; never invent them.
  // Real customer reviews, written out from their messages, voice notes and videos.
  // `products` lists the slugs they bought: on that product's page their review shows first.
  reviews: {
    eyebrow: "From our customers",
    items: [
      { lang: "bn", products: ["khamrah"], bought: "Khamrah", name: "Moshiur Rahman", city: "Gaibandha",
        quote: "শীতের দিনে Khamrah ব্যবহার করতে বেশ ভালো লাগে। এর warm, sweet আর rich ঘ্রাণটা এই আবহাওয়ার সঙ্গে দারুণ মানিয়ে যায়। বিশেষ করে সন্ধ্যায় বা কোনো occasion-এ ব্যবহার করার জন্য আমার পছন্দের একটা fragrance।" },
      { lang: "en", products: ["kayali-marshmallow", "pink-chiffon"], bought: "Kayali Marshmallow + Pink Chiffon", name: "Sumaiya Ema", city: "Dhaka",
        quote: "I love fragrances that feel soft, feminine, and a little sweet without being too overwhelming. Kayali Marshmallow and Pink Chiffon complement each other beautifully. One feels cozy and sweet, while the other brings a lovely feminine touch. Such a pretty combination!" },
      { lang: "bn", products: ["hawas-fire", "hawas-ice"], bought: "Hawas Fire + Hawas Ice", name: "Rasel Mia", city: "Mymensingh",
        quote: "দুটো একসাথে নেওয়ার সিদ্ধান্তটা আসলেই ভালো ছিল। Hawas Fire একটু বেশি bold আর Hawas Ice বেশ fresh। মুড অনুযায়ী যেকোনো একটা ব্যবহার করা যায়। দুটোর fragrance-ই বেশ ভালো লেগেছে।" },
      { lang: "en", products: ["gucci-flora"], bought: "Gucci Flora", name: "Fatema Naznin", city: "Dhaka",
        quote: "Gucci Flora has such a lovely feminine character. It's delicate, fresh, and floral without feeling too heavy. I personally love fragrances that feel elegant and effortless, and this one fits that preference beautifully." },
      { lang: "bn", products: ["vampire-blood"], bought: "Vampire Blood", name: "Antor Das", city: "Dhaka",
        quote: "Vampire Blood-এর মিষ্টি ঘ্রাণটা আমার বেশ ভালো লেগেছে। বিশেষ করে জুমার নামাজে যাওয়ার সময় ব্যবহার করার জন্য আমার কাছে বেশ ভালো একটা চয়েস মনে হয়েছে। শীতের আবহাওয়ায় এই ধরনের sweet fragrance বেশ মানানসই।" },
      { lang: "en", products: ["khamrah"], bought: "Khamrah", name: "Salahuddin", city: "Lakshmipur",
        quote: "There's something about Khamrah that makes it stand out. It's warm, sweet, and has a really distinctive character. Especially during colder days, this is the kind of fragrance I naturally reach for." },
      { lang: "bn", products: ["dior-sauvage"], bought: "Dior Sauvage", name: "Junaid Siddiqui", city: "Dhaka",
        quote: "Dior Sauvage-এর fragrance profile আমার বেশ পছন্দের। Fresh, masculine আর খুব একটা overpowering না। Daily use থেকে শুরু করে বাইরে যাওয়ার জন্যও সুন্দর একটা choice।" },
      { lang: "en", products: ["ultra-male", "gucci-flora"], bought: "JPG Ultra Male + Gucci Flora", name: "Hasna Hena Israt", city: "Dhaka",
        quote: "I got JPG Ultra Male and Gucci Flora together, and I really liked both. JPG Ultra Male has that warm, sweet masculine vibe, while Gucci Flora feels soft, fresh, and floral. Loved how different they are from each other. Definitely happy with both choices!" },
      { lang: "en", products: ["hawas-fire", "hawas-ice"], bought: "Hawas Fire + Hawas Ice", name: "Mohmudullah Siddik", city: "Naogaon",
        quote: "I honestly like having both because they offer two completely different moods. Hawas Fire feels bold and energetic, while Hawas Ice has that fresh, clean character. A great combination when you don't want to stick to just one type of fragrance." },
      { lang: "bn", products: ["hawas-fire", "vampire-blood", "blueberry-musk"], bought: "Hawas Fire + Vampire Blood + Blueberry Musk", name: "Imrul Kayes", city: "Dhaka",
        quote: "তিনটা fragrance-ই তিন রকম। একটা fresh, একটা একটু intense, আরেকটা sweet side-এর। একই ধরনের scent বারবার ব্যবহার করতে হয় না, এই ব্যাপারটাই combo-টা আমার কাছে interesting মনে হয়েছে।" },
      { lang: "en", products: ["ultra-male"], bought: "JPG Ultra Male", name: "Ashfaque Uddin", city: "Dhaka",
        quote: "If you enjoy sweet, attention-grabbing fragrances, this is definitely worth exploring. JPG Ultra Male has that playful yet masculine character. I think its warm, sweet profile works particularly well during winter." },
      { lang: "en", products: ["khamrah"], bought: "Khamrah", name: "Imran Shah", city: "Dhaka",
        quote: "Khamrah has that rich, warm sweetness that makes it feel especially comforting in winter. I usually prefer fragrances with a little more depth during colder weather, and this one fits that mood perfectly." },
      { lang: "en", products: ["hawas-fire", "vampire-blood", "blueberry-musk"], bought: "Hawas Fire + Vampire Blood + Blueberry Musk", name: "Supan Saha", city: "Dhaka",
        quote: "Three different fragrances, three different personalities. I like that this combo gives you options depending on your mood. From fresh and bold to sweet and distinctive, there's a little variety in every bottle." },
    ],
  },
  faqTitle: "What People [Ask Most]",
  // Short notes on each size card. Words in [brackets] wait for real figures.
  sizeNotes: {
    "6 ml": { badge: "Try first", wear: "≈ 45 days of wear" },
    "12 ml": { badge: "", wear: "≈ 90 days of wear" },
    "15 ml": { badge: "Best value", wear: "≈ 120 days of wear" },
  },
  placeholders: {
    description: "[Description to be added]",
    notes: "[Notes to be added]",
    longevity: "[To be added]",
    projection: "[To be added]",
    bestFor: "[To be added]",
  },
};
