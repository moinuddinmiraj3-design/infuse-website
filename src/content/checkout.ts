// Checkout copy. Delivery and payment rules come from the Shipping & delivery policy.
export const deliveryAreas = [
  { id: "inside", label: "Inside Dhaka Metro", charge: 80 },
  { id: "outside", label: "Outside Dhaka Metro", charge: 140 },
] as const;

export type AreaId = (typeof deliveryAreas)[number]["id"];

// All 64 districts of Bangladesh. Only Dhaka district can be inside Dhaka Metro, so a Dhaka
// customer also picks inside or outside the metro area; every other district is outside.
export const districts = [
  "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola", "Bogura", "Brahmanbaria", "Chandpur",
  "Chapai Nawabganj", "Chattogram", "Chuadanga", "Cox's Bazar", "Cumilla", "Dhaka", "Dinajpur", "Faridpur",
  "Feni", "Gaibandha", "Gazipur", "Gopalganj", "Habiganj", "Jamalpur", "Jashore", "Jhalokathi",
  "Jhenaidah", "Joypurhat", "Khagrachhari", "Khulna", "Kishoreganj", "Kurigram", "Kushtia", "Lakshmipur",
  "Lalmonirhat", "Madaripur", "Magura", "Manikganj", "Meherpur", "Moulvibazar", "Munshiganj", "Mymensingh",
  "Naogaon", "Narail", "Narayanganj", "Narsingdi", "Natore", "Netrokona", "Nilphamari", "Noakhali",
  "Pabna", "Panchagarh", "Patuakhali", "Pirojpur", "Rajbari", "Rajshahi", "Rangamati", "Rangpur",
  "Satkhira", "Shariatpur", "Sherpur", "Sirajganj", "Sunamganj", "Sylhet", "Tangail", "Thakurgaon",
];

export const areaOf = (district: string, metro: AreaId | null): AreaId | null =>
  district === "Dhaka" ? metro : district ? "outside" : null;

// Shown only when the district is Dhaka.
export const metroChoice = {
  label: "Is your address inside Dhaka Metro?",
  inside: "Inside Dhaka Metro",
  outside: "Outside Dhaka Metro",
  error: "Tell us if your address is inside Dhaka Metro.",
};

export const checkout = {
  label: "Checkout",
  eyebrow: "Checkout",
  title: "Complete Your [Order]",
  intro: "Fill in where we should send your order. It takes less than a minute.",
  details: "Enter Your Details to Order",
  name: "Your name",
  phone: "Phone",
  address: "Detailed address",
  addressHint: "House, road, area and thana",
  district: "Select your district",
  districtHint: "Choose your district",
  note: "Order note",
  notePlaceholder: "Special note for delivery, like a landmark or the best time to call",
  payment: "Payment Method",
  cod: "Cash on delivery",
  codText: (charge: string, rest: string) =>
    `Pay the delivery charge (${charge}) in advance by bKash, then pay the rest (${rest}) to the delivery rider when your parcel arrives. We'll call to confirm your order and share the bKash details.`,
  codFree: (total: string) =>
    `Delivery is free with your 15 ml Trio, so there's nothing to pay in advance. Pay the full amount (${total}) to the delivery rider when your parcel arrives. We'll call to confirm your order.`,
  agree: "By placing your order, you agree to our",
  cta: "Place order",
  summary: "Order summary",
  empty: "Add a scent or two and come back here to place your order.",
  emptyCta: "Shop perfumes",
};

export const confirmed = {
  eyebrow: "Order placed",
  title: (name: string) => `Thank You, [${name}]`,
  intro: "We've got your order. Here's what happens next.",
  steps: [
    { title: "We call to confirm", text: "Our representative calls the number you gave us to confirm your order. Please keep your phone close." },
    { title: "Pay the delivery charge", text: "Send the delivery charge by bKash. We share the details when we call." },
    { title: "Your parcel arrives", text: "Delivery usually takes 48 to 72 hours after confirmation. Pay the rest to the rider." },
  ],
  whatsappHint: "WhatsApp should have opened with your order. If it didn't, send it from here so we receive it.",
  whatsappCta: "Send order on WhatsApp",
  continueCta: "Continue shopping",
};
