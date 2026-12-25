// Product page copy shared by every product. Product-specific details live in src/data/products.ts.
// Words in [brackets] inside answers are placeholders waiting for real details.
export const productPage = {
  waHelp: { lead: "Not sure which size?", link: "Ask us on WhatsApp" },
  trust: [
    { icon: "shield", text: "No counterfeits, ever" },
    { icon: "chat", text: "Real people, real advice on WhatsApp" },
  ],
  howToApply:
    "Dab a little on your pulse points: the inside of your wrists, your neck and behind your ears. Let it sit instead of rubbing it in, so the scent stays as it should. Keep the bottle closed and away from direct sun.",
  delivery: "[Delivery areas, time and charges to be added.] [Payment methods to be added.]",
  relatedTitle: "You May [Also Like]",
  // How-to-apply band after the details: one photo per step, same on every product page.
  howTo: {
    eyebrow: "How to use",
    title: "How to Apply [Perfume Oil]",
    imageNote: "Step {n} photo\n1000 × 1250 px (4:5)",
    steps: [
      { title: "Pulse points first", text: "Dab a drop on the inside of each wrist, where warm skin helps the scent open up." },
      { title: "Rub gently", text: "Press your wrists together lightly to spread the oil. A soft touch is all it needs." },
      { title: "Behind ears and neck", text: "Touch your wrists behind each ear and along your neck, so the scent stays close as you move." },
      { title: "On clothes lightly", text: "Add a light touch to your collar or scarf to keep it with you longer. Try a hidden spot first on delicate fabric." },
    ],
  },
  // Customer reviews slider. Replace with real reviews only; never invent them.
  reviews: {
    eyebrow: "From our customers",
    items: [
      { quote: "[A real customer review of this scent goes here.]", name: "[Customer name]", note: "[Verified buyer]" },
      { quote: "[A second real customer review goes here.]", name: "[Customer name]", note: "[Verified buyer]" },
      { quote: "[A third real customer review goes here.]", name: "[Customer name]", note: "[Verified buyer]" },
    ],
  },
  faqTitle: "What People [Ask Most]",
  // Short notes on each size card. Words in [brackets] wait for real figures.
  sizeNotes: {
    "6 ml": { badge: "Try first", wear: "≈ 60 days of wear" },
    "12 ml": { badge: "", wear: "[≈ __ days of wear]" },
    "15 ml": { badge: "Best value", wear: "[≈ __ days of wear]" },
  },
  placeholders: {
    description: "[Description to be added]",
    notes: "[Notes to be added]",
    longevity: "[To be added]",
    projection: "[To be added]",
    bestFor: "[To be added]",
  },
};
