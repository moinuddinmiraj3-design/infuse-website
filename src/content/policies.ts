// Policy pages. All wording here is Infuse's own (Order Policy & Terms); only the layout is ours.
export type Block =
  | { p: string }
  | { list: string[] }
  | { sub: string; p: string }; // small bold lead-in, then its text

export type Policy = {
  slug: string;
  label: string; // breadcrumb and footer
  title: string; // [brackets] = accent colour
  eyebrow: string;
  intro: string;
  sections: { n?: string; heading: string; blocks: Block[] }[]; // n: "01", "02"… (leave out for an unnumbered section)
  related: { label: string; href: string };
  closing?: { thanks: string; text?: string; tagline: string }; // replaces the default sign-off
};

const eyebrow = "Order policy & terms";
const intro = "Your trust matters to us. Please read our policies carefully before placing an order.";

export const delivery: Policy = {
  slug: "delivery",
  label: "Shipping & delivery",
  title: "Shipping [& Delivery]",
  eyebrow,
  intro,
  related: { label: "Returns & exchanges", href: "/refund-policy" },
  sections: [
    {
      n: "01",
      heading: "Cash on delivery",
      blocks: [
        { p: "Cash on Delivery (COD) is available for customers across our delivery areas." },
        { p: "However, customers with a history of unsuccessful deliveries, parcel refusals, or unresponsive behaviour recorded in our courier system may not be eligible for COD." },
        { p: "Such customers will be required to make full advance payment before their orders are dispatched." },
      ],
    },
    {
      n: "02",
      heading: "Delivery charge",
      blocks: [
        {
          list: [
            "Delivery charge: ৳80 inside Dhaka Metro and ৳140 outside Dhaka Metro.",
            "Cash on Delivery comes with no additional COD fee.",
            "Delivery charges must be paid in advance through bKash.",
            "The remaining product amount can be paid to the delivery representative upon receiving the parcel.",
            "If the delivery charge has already been paid, no additional delivery charge is required upon delivery.",
          ],
        },
      ],
    },
    {
      n: "03",
      heading: "Order confirmation",
      blocks: [
        { p: "Every order must be confirmed by our representative." },
        {
          list: [
            "Our representative may contact you by phone to verify your order.",
            "Your phone number and complete delivery address must be provided.",
            "You will receive a confirmation message once your order is successfully confirmed.",
          ],
        },
      ],
    },
    {
      n: "04",
      heading: "Delivery refusal policy",
      blocks: [
        { p: "Once an order has been dispatched, customers are expected to receive their parcels." },
        { p: "Refusing a dispatched parcel or remaining unreachable during delivery may result in the suspension of Cash on Delivery privileges for future orders." },
        { p: "Customers with a history of unsuccessful deliveries may be required to make full advance payment for subsequent orders." },
      ],
    },
    {
      n: "05",
      heading: "How long it takes",
      blocks: [
        { p: "Delivery usually takes 48 to 72 hours after your order is confirmed, inside and outside Dhaka Metro." },
        { p: "This is an estimate, not a guarantee. Eid, public holidays, heavy rain or flooding and courier backlogs can add a few days. If we know of a delay, we'll tell you when we confirm your order." },
      ],
    },
    {
      n: "06",
      heading: "When your order is prepared",
      blocks: [
        { p: "We start preparing your order as soon as our representative has confirmed it. Most confirmed orders are handed to the courier the same day or the next working day." },
      ],
    },
    {
      n: "07",
      heading: "How your parcel is packed",
      blocks: [
        { p: "Every bottle is closed tight and wrapped in protective packaging before it goes into the parcel, so it reaches you safely." },
        { p: "If something is still damaged on the way, it's covered by our Returns & exchanges policy. Remember to record your unboxing video." },
      ],
    },
    {
      n: "08",
      heading: "Tracking your order",
      blocks: [
        { p: "You'll get a confirmation message once your order is confirmed. To check where your parcel is, message us on WhatsApp with the phone number you ordered with." },
      ],
    },
    {
      n: "09",
      heading: "If delivery fails",
      blocks: [
        { p: "The courier will call you before delivering, so please keep your phone close. If you can't be reached, the parcel may be sent back to us." },
        { p: "If you'd still like your order, we can send it again, but a new delivery charge applies. Repeated failed deliveries count towards our delivery refusal policy above." },
      ],
    },
    {
      n: "10",
      heading: "Where we deliver",
      blocks: [
        { p: "We deliver everywhere in Bangladesh. We don't ship outside Bangladesh at the moment." },
      ],
    },
    {
      n: "11",
      heading: "Shop pickup",
      blocks: [
        { p: "We're an online store for now, so pickup isn't available yet. Our first Infuse store is on the way, and we'll add pickup details here as soon as it opens." },
      ],
    },
  ],
};

export const returns: Policy = {
  slug: "refund-policy",
  label: "Returns & exchanges",
  title: "Returns [& Exchanges]",
  eyebrow,
  intro,
  related: { label: "Shipping & delivery", href: "/delivery" },
  sections: [
    {
      n: "01",
      heading: "Parcel unboxing & complaint policy",
      blocks: [
        { p: "An unboxing video is mandatory for every order." },
        {
          list: [
            "Record the entire unboxing process in one continuous, uncut and unedited video.",
            "Ensure that the parcel, packaging and product are clearly visible.",
            "Any complaint regarding damaged, defective, missing or incorrect products must be reported within 7 days of receiving the parcel.",
            "Valid video evidence must be provided for verification.",
          ],
        },
        { p: "Complaints submitted without proper unboxing footage or after the 7-day period will not be eligible for a return or exchange under this policy." },
      ],
    },
    {
      n: "02",
      heading: "Return & exchange policy",
      blocks: [
        { sub: "Returns", p: "If a product arrives damaged or defective, Infuse Fragrance will arrange an appropriate return solution after verifying the complaint and supporting video evidence within the 7-day window." },
        { sub: "Exchanges", p: "If an incorrect product is delivered due to an error on our end, we will arrange an exchange at no additional product cost after verification." },
        { sub: "Please note", p: "" },
        {
          list: [
            "Exchanges due to personal fragrance preference or a change of mind are not accepted.",
            "Products must be reported within 7 days of delivery.",
            "Valid, continuous, uncut and unedited unboxing footage is mandatory for all damage, defect or incorrect-product claims.",
          ],
        },
      ],
    },
    {
      n: "03",
      heading: "How to report a problem",
      blocks: [
        {
          list: [
            "Record your unboxing in one continuous, uncut and unedited video, with the parcel, packaging and product clearly visible.",
            "Within 7 days of receiving the parcel, message us on WhatsApp with the phone number used for the order and your unboxing video.",
            "Tell us what is wrong: damaged, defective, missing or incorrect.",
            "We verify your complaint and the video, then arrange a return solution or an exchange.",
          ],
        },
      ],
    },
    {
      n: "04",
      heading: "Refunds",
      blocks: [
        { p: "Our first answer to a verified problem is a replacement or an exchange. If we can't replace a damaged, defective or missing product, for example because it is out of stock, we refund the amount you paid for that product." },
        { p: "Refunds are sent to your bKash number once the complaint has been verified." },
      ],
    },
    {
      n: "05",
      heading: "Combos and gifts",
      blocks: [
        { p: "If one item in a combo arrives damaged, defective, missing or incorrect, we sort out that item only. The rest of the combo stays with you, and the same 7-day and unboxing video rules apply." },
        { p: "A complimentary loyalty gift that arrives damaged is handled the same way, but it can't be exchanged for cash." },
      ],
    },
    {
      n: "06",
      heading: "Cancelling an order",
      blocks: [
        { p: "You can cancel your order at no cost any time before it is dispatched. Just message us on WhatsApp." },
        { p: "If you've already paid the delivery charge or an advance through bKash, we send it back to the same bKash number." },
        { p: "Once your order has been dispatched it can't be cancelled. Refusing the parcel at that point counts as a delivery refusal under our Shipping & delivery policy." },
      ],
    },
    {
      n: "07",
      heading: "What isn't covered",
      blocks: [
        {
          list: [
            "Exchanges because of personal fragrance preference or a change of mind.",
            "Complaints without proper unboxing footage.",
            "Complaints reported after the 7-day period.",
          ],
        },
        { p: "Not sure about a scent? Start with the 6 ml size, or message us on WhatsApp before you order and we'll help you choose." },
      ],
    },
    {
      n: "08",
      heading: "Your rights",
      blocks: [
        { p: "This policy does not take away any of your rights under the Consumer Rights Protection Act, 2009 of Bangladesh." },
      ],
    },
  ],
};

export const promise: Policy = {
  slug: "our-promise",
  label: "Our promise",
  title: "No Fake Perfumes. [Just the Real Fragrance Experience.]",
  eyebrow: "Brand announcement",
  intro: "At Infuse Fragrance, we believe fragrance is more than just a scent. It's an expression of personality, confidence and culture. That's why we are committed to offering two fragrance experiences.",
  related: { label: "Shipping & delivery", href: "/delivery" },
  sections: [
    {
      n: "01",
      heading: "Premium perfume oils",
      blocks: [{ p: "Carefully selected premium-quality perfume oils for those who appreciate beautiful fragrances and a lasting scent experience." }],
    },
    {
      n: "02",
      heading: "Decants of original perfumes",
      blocks: [{ p: "Authentic fragrance decants taken from original branded perfumes, giving you the opportunity to experience the fragrances you love in smaller quantities." }],
    },
    {
      n: "03",
      heading: "Our promise",
      blocks: [
        { p: "We do not sell counterfeit perfumes or present fake products as originals." },
        { p: "Whether you choose our premium perfume oils or decants of original fragrances, we want you to shop with confidence and enjoy your fragrance journey with Infuse Fragrance." },
      ],
    },
  ],
  closing: { thanks: "Discover your fragrance. Express your culture.", tagline: "Welcome to Infuse Fragrance. Fragrance by the culture, for the culture." },
};

export const loyalty: Policy = {
  slug: "loyalty-card",
  label: "Loyalty card",
  title: "Loyalty Card [Terms & Conditions]",
  eyebrow: "A note of gratitude",
  intro: "At Infuse Fragrance, we appreciate every customer who chooses to be part of our fragrance journey. As a token of our gratitude, we offer a complimentary 6 ml perfume gift with every fourth qualifying order.",
  related: { label: "Shipping & delivery", href: "/delivery" },
  sections: [
    {
      heading: "How it works",
      blocks: [
        {
          list: [
            "Place 3 successful orders with Infuse Fragrance.",
            "Complete your first, second and third orders.",
            "Receive a complimentary 6 ml perfume gift with your fourth qualifying order.",
            "Continue enjoying the same reward cycle with every 3 additional successful orders.",
          ],
        },
      ],
    },
    { n: "01", heading: "Same phone number", blocks: [{ p: "All orders must be placed using the same registered phone number to qualify for Loyalty Card rewards." }] },
    { n: "02", heading: "Completed orders only", blocks: [{ p: "Only successfully delivered and received orders will count towards the Loyalty Card. Cancelled, refused or unsuccessful deliveries will not be counted." }] },
    { n: "03", heading: "One customer, one card", blocks: [{ p: "Each customer is eligible for one Loyalty Card. Cards and accumulated rewards are non-transferable." }] },
    {
      n: "04",
      heading: "Reward eligibility",
      blocks: [
        { p: "After completing 3 successful orders, customers will receive one complimentary 6 ml perfume gift with their fourth qualifying order." },
        { p: "The reward cycle will repeat after every 3 additional successful orders." },
      ],
    },
    {
      n: "05",
      heading: "Customer's choice of gift",
      blocks: [
        { p: "Customers are free to choose their preferred 6 ml fragrance as their complimentary loyalty gift." },
        { p: "If the selected fragrance is temporarily out of stock, customers will have two options:" },
        { list: ["Wait until their preferred fragrance becomes available again.", "Choose another 6 ml fragrance from our currently available collection."] },
        { p: "Infuse Fragrance will provide an updated list of available fragrances to help customers make their selection." },
      ],
    },
    { n: "06", heading: "Gift delivery", blocks: [{ p: "The complimentary 6 ml perfume gift will be included with the customer's qualifying fourth order." }] },
    { n: "07", heading: "No cash alternative", blocks: [{ p: "The complimentary gift cannot be exchanged for cash or converted into a monetary discount." }] },
    { n: "08", heading: "Order verification", blocks: [{ p: "Infuse Fragrance reserves the right to verify previous order records before issuing any loyalty reward." }] },
  ],
  closing: {
    thanks: "A little gift. A lot of gratitude.",
    text: "Your trust means everything to us. Thank you for choosing Infuse Fragrance and being part of our journey.",
    tagline: "Fragrance by the culture, for the culture.",
  },
};

// Written by us from Infuse's own policies above; nothing here adds a rule Infuse hasn't set.
export const terms: Policy = {
  slug: "terms",
  label: "Terms & conditions",
  title: "Terms [& Conditions]",
  eyebrow: "Shopping with Infuse",
  intro: "These terms cover every order placed with Infuse Fragrance. Please read them, along with our shipping, returns and loyalty card policies, before you order.",
  related: { label: "Privacy policy", href: "/privacy-policy" },
  sections: [
    {
      n: "01",
      heading: "Who we are",
      blocks: [
        { p: "This website is run by Infuse Fragrance, an online fragrance brand in Bangladesh. When you place an order with us, you agree to these terms and to the policies linked on this page." },
      ],
    },
    {
      n: "02",
      heading: "What we sell",
      blocks: [
        { p: "We offer two fragrance experiences:" },
        {
          list: [
            "Premium perfume oils: carefully selected, premium-quality perfume oils. They are not original designer perfumes, and we never sell them as such.",
            "Decants of original perfumes: smaller bottles poured from original branded perfumes. Our decants are coming soon.",
          ],
        },
        { p: "We do not sell counterfeit perfumes or present fake products as originals. Product photos show our bottles as closely as possible, but colours can look slightly different on your screen." },
      ],
    },
    {
      n: "03",
      heading: "Prices and payment",
      blocks: [
        { p: "All prices are shown in Bangladeshi Taka (BDT) and are the prices that apply when your order is confirmed." },
        {
          list: [
            "Cash on Delivery (COD) is available across our delivery areas, with no additional COD fee.",
            "The delivery charge is ৳80 inside Dhaka Metro and ৳140 outside Dhaka Metro, paid in advance through bKash. The rest of the product amount is paid to the delivery representative when you receive your parcel.",
            "Customers with a history of unsuccessful deliveries, parcel refusals or unresponsive behaviour may need to pay the full amount in advance before their order is dispatched.",
          ],
        },
      ],
    },
    {
      n: "04",
      heading: "Placing and confirming an order",
      blocks: [
        { p: "Every order must be confirmed by our representative before it is prepared." },
        {
          list: [
            "Please give a correct phone number and your complete delivery address.",
            "Our representative may call you to verify your order.",
            "You will receive a confirmation message once your order is confirmed.",
          ],
        },
      ],
    },
    {
      n: "05",
      heading: "Delivery",
      blocks: [
        { p: "Once your order has been dispatched, we expect you to receive the parcel. Refusing a dispatched parcel or being unreachable during delivery may mean Cash on Delivery is no longer offered on your future orders." },
        { sub: "Full details", p: "See our Shipping & delivery policy." },
      ],
    },
    {
      n: "06",
      heading: "Damaged, wrong or missing items",
      blocks: [
        { p: "Record one continuous, uncut and unedited unboxing video for every order. Any problem with a damaged, defective, missing or incorrect product must be reported within 7 days of receiving the parcel, with that video as evidence." },
        { p: "Exchanges for personal fragrance preference or a change of mind are not accepted." },
        { sub: "Full details", p: "See our Returns & exchanges policy." },
      ],
    },
    {
      n: "07",
      heading: "Loyalty card",
      blocks: [
        { p: "Loyalty card rewards follow their own terms, including using the same phone number for every order and counting only successfully delivered orders. See the Loyalty card page for the full terms." },
      ],
    },
    {
      n: "08",
      heading: "Availability and mistakes",
      blocks: [
        { p: "Products are offered while stock lasts, and we may change or remove a product from the website at any time." },
        { p: "If a product you ordered is out of stock, or a price or detail on the website turns out to be wrong, our representative will tell you when confirming your order. You can then choose to go ahead, change your order or cancel it." },
      ],
    },
    {
      n: "09",
      heading: "Using our website",
      blocks: [
        { p: "Please use this website only to browse and order for yourself or as a gift. Don't give false names, numbers or addresses, place fake orders, or try to break or misuse the website. We may refuse orders from anyone who does." },
      ],
    },
    {
      n: "10",
      heading: "Our responsibility",
      blocks: [
        { p: "We are responsible for delivering the products you order as described, and for putting things right under our Returns & exchanges policy." },
        { p: "Fragrance can react differently on every skin. If you have sensitive skin or allergies, check the notes before you order and test a small amount first. We are not responsible for losses we could not reasonably have foreseen." },
        { p: "Nothing in these terms takes away your rights under the Consumer Rights Protection Act, 2009 of Bangladesh." },
      ],
    },
    {
      n: "11",
      heading: "Our content",
      blocks: [
        { p: "The Infuse Fragrance name, logo, product photos and text on this website belong to us. Please don't copy or reuse them without our written permission." },
      ],
    },
    {
      n: "12",
      heading: "Changes to these terms",
      blocks: [
        { p: "We may update these terms from time to time. The version on this page applies to every order placed after it is published." },
      ],
    },
    {
      n: "13",
      heading: "Questions",
      blocks: [{ p: "If anything here is unclear, ask us before you order and we'll explain. Message us on WhatsApp or call +880 1611-828164, or email infusefragrancebd@gmail.com. We reply every day, 9 AM to 11 PM." }],
    },
  ],
};

export const privacy: Policy = {
  slug: "privacy-policy",
  label: "Privacy policy",
  title: "Privacy [Policy]",
  eyebrow: "Your information",
  intro: "To deliver your perfume we need a few details from you. This page explains what we collect, why, and who sees it.",
  related: { label: "Terms & conditions", href: "/terms" },
  sections: [
    {
      n: "01",
      heading: "What we collect",
      blocks: [
        {
          list: [
            "Your name, phone number and complete delivery address.",
            "What you order, and your order and delivery history with us.",
            "The bKash payment details needed to confirm your delivery charge, advance payment or refund.",
            "Messages and unboxing videos you send us, for example on WhatsApp.",
          ],
        },
      ],
    },
    {
      n: "02",
      heading: "How we use it",
      blocks: [
        {
          list: [
            "To confirm your order, including a phone call from our representative when needed.",
            "To pack, dispatch and deliver your parcel, and to send you a confirmation message.",
            "To check complaints about damaged, defective, missing or incorrect products, and to arrange returns, exchanges and refunds.",
            "To run the loyalty card, which counts your successful orders by your phone number.",
            "To decide whether Cash on Delivery is available for your future orders, based on your delivery history.",
            "To answer your questions and help you choose a scent.",
          ],
        },
      ],
    },
    {
      n: "03",
      heading: "Cookies and tracking",
      blocks: [
        { p: "This website does not use tracking cookies, advertising pixels or analytics tools at the moment. Your cart is kept only while the page is open." },
        { p: "If we add any of these in future, we will update this section first." },
      ],
    },
    {
      n: "04",
      heading: "Who we share it with",
      blocks: [
        { p: "We share only what each partner needs to do its job:" },
        {
          list: [
            "Our courier partner receives your name, phone number, address and the amount to collect, so it can deliver your parcel. Its system also records unsuccessful deliveries and refusals.",
            "bKash handles your payment under its own privacy terms.",
          ],
        },
        { p: "We do not sell or rent your personal information, and we only share it with anyone else if the law requires us to." },
      ],
    },
    {
      n: "05",
      heading: "Keeping it safe",
      blocks: [
        { p: "Only the Infuse team members who handle your order can see your details. We take reasonable care to protect them, but no website, phone or messaging service can be guaranteed to be completely secure." },
      ],
    },
    {
      n: "06",
      heading: "How long we keep it",
      blocks: [
        { p: "We keep your order records for as long as we need them to support your orders, handle complaints and run the loyalty card, which relies on your past orders." },
      ],
    },
    {
      n: "07",
      heading: "Other websites and apps",
      blocks: [
        { p: "Our website links to services we don't run, such as WhatsApp, Facebook, Instagram, TikTok and bKash. When you use them, their own privacy policies apply, so please read those too." },
      ],
    },
    {
      n: "08",
      heading: "Your choices",
      blocks: [
        { p: "You can ask us to show, correct or delete the personal information we hold about you by messaging us on WhatsApp or emailing infusefragrancebd@gmail.com. If we delete your order history, any loyalty card progress linked to it will be lost." },
      ],
    },
    {
      n: "09",
      heading: "Children",
      blocks: [
        { p: "Our website and products are meant for adults. We don't knowingly collect personal information from children. If you think a child has shared their details with us, message us and we will delete them." },
      ],
    },
    {
      n: "10",
      heading: "Changes to this policy",
      blocks: [{ p: "If we change how we handle your information, we'll update this page." }],
    },
    {
      n: "11",
      heading: "Contact us",
      blocks: [{ p: "For any question about your information: Message us on WhatsApp or call +880 1611-828164, or email infusefragrancebd@gmail.com. We reply every day, 9 AM to 11 PM." }],
    },
  ],
};

export const policyClosing = {
  thanks: "Thank you for choosing Infuse Fragrance.",
  tagline: "By The Culture. For The Culture.",
  questions: "Questions about an order?",
  whatsapp: "Message us on WhatsApp",
};
