export type Category = "cakes" | "cupcakes" | "cookies" | "ice-cream" | "pastries";

export interface ProductOption {
  label: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  basePrice: number;
  description: string;
  bestseller?: boolean;
  flavors?: ProductOption[];
  sizes?: ProductOption[];
  image: string;
}

export const products: Product[] = [
  // ---------- CAKES ----------
  {
    id: "cake-strawberry-cloud",
    name: "Strawberry Cloud Cake",
    category: "cakes",
    basePrice: 850,
    description: "Pillowy pink sponge layered with fresh strawberry cream.",
    bestseller: true,
    flavors: [{ label: "Classic Strawberry", priceDelta: 0 }, { label: "Strawberry-Rose", priceDelta: 60 }],
    sizes: [{ label: "0.5 kg", priceDelta: 0 }, { label: "1 kg", priceDelta: 500 }, { label: "2 kg", priceDelta: 1200 }],
    image: "https://placehold.co/600x600/FFE4EC/FF9EB5?text=Strawberry+Cloud",
  },
  {
    id: "cake-vanilla-bean-dream",
    name: "Vanilla Bean Dream",
    category: "cakes",
    basePrice: 780,
    description: "Real Madagascar vanilla bean sponge with vanilla buttercream.",
    flavors: [{ label: "Vanilla Bean", priceDelta: 0 }, { label: "Vanilla-Caramel", priceDelta: 80 }],
    sizes: [{ label: "0.5 kg", priceDelta: 0 }, { label: "1 kg", priceDelta: 480 }],
    image: "https://placehold.co/600x600/FFF4E6/F7C59F?text=Vanilla+Bean+Dream",
  },
  {
    id: "cake-peach-melba",
    name: "Peachy Melba Cake",
    category: "cakes",
    basePrice: 900,
    description: "Soft peach sponge, raspberry coulis, and vanilla cream.",
    bestseller: true,
    sizes: [{ label: "0.5 kg", priceDelta: 0 }, { label: "1 kg", priceDelta: 520 }],
    image: "https://placehold.co/600x600/FFE0C7/FFB088?text=Peachy+Melba",
  },
  {
    id: "cake-choco-blush",
    name: "Choco Blush Cake",
    category: "cakes",
    basePrice: 820,
    description: "Rich chocolate sponge with a blush-pink white-choco drip.",
    sizes: [{ label: "0.5 kg", priceDelta: 0 }, { label: "1 kg", priceDelta: 500 }],
    image: "https://placehold.co/600x600/FFE4EC/C98B9E?text=Choco+Blush",
  },

  // ---------- CUPCAKES ----------
  {
    id: "cupcake-vanilla-swirl",
    name: "Vanilla Swirl Cupcake",
    category: "cupcakes",
    basePrice: 120,
    description: "Fluffy vanilla cupcake crowned with a tall cream swirl.",
    bestseller: true,
    flavors: [{ label: "Vanilla", priceDelta: 0 }, { label: "Vanilla-Sprinkle", priceDelta: 20 }],
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 6", priceDelta: 560 }],
    image: "https://placehold.co/600x600/FFF4E6/F7C59F?text=Vanilla+Swirl",
  },
  {
    id: "cupcake-strawberry-kiss",
    name: "Strawberry Kiss Cupcake",
    category: "cupcakes",
    basePrice: 130,
    description: "Pink strawberry cupcake with a gooey jam center.",
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 6", priceDelta: 600 }],
    image: "https://placehold.co/600x600/FFE4EC/FF9EB5?text=Strawberry+Kiss",
  },
  {
    id: "cupcake-peach-fizz",
    name: "Peach Fizz Cupcake",
    category: "cupcakes",
    basePrice: 135,
    description: "Peach-infused sponge with a light citrus cream.",
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 6", priceDelta: 620 }],
    image: "https://placehold.co/600x600/FFE0C7/FFB088?text=Peach+Fizz",
  },
  {
    id: "cupcake-red-velvet",
    name: "Lil' Red Velvet",
    category: "cupcakes",
    basePrice: 140,
    description: "Mini red velvet with cream-cheese frosting.",
    bestseller: true,
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 6", priceDelta: 660 }],
    image: "https://placehold.co/600x600/FFD9DF/C14B63?text=Red+Velvet",
  },

  // ---------- COOKIES ----------
  {
    id: "cookie-vanilla-heart",
    name: "Vanilla Heart Cookies",
    category: "cookies",
    basePrice: 90,
    description: "Buttery heart-shaped shortbread dusted with vanilla sugar.",
    sizes: [{ label: "Pack of 4", priceDelta: 0 }, { label: "Pack of 10", priceDelta: 180 }],
    image: "https://placehold.co/600x600/FFF4E6/F7C59F?text=Vanilla+Hearts",
  },
  {
    id: "cookie-pink-macaron",
    name: "Pink Macaron Box",
    category: "cookies",
    basePrice: 320,
    description: "Delicate rose & strawberry macarons, melt-in-mouth.",
    bestseller: true,
    flavors: [{ label: "Rose", priceDelta: 0 }, { label: "Strawberry", priceDelta: 0 }, { label: "Mixed", priceDelta: 40 }],
    sizes: [{ label: "Box of 6", priceDelta: 0 }, { label: "Box of 12", priceDelta: 300 }],
    image: "https://placehold.co/600x600/FFE4EC/FF9EB5?text=Pink+Macarons",
  },
  {
    id: "cookie-choco-chip",
    name: "Classic Choco Chip",
    category: "cookies",
    basePrice: 100,
    description: "Chewy golden cookies loaded with chocolate chunks.",
    sizes: [{ label: "Pack of 4", priceDelta: 0 }, { label: "Pack of 10", priceDelta: 210 }],
    image: "https://placehold.co/600x600/FFE6D1/B07B52?text=Choco+Chip",
  },
  {
    id: "cookie-honeybun-shortbread",
    name: "honeybun Shortbread",
    category: "cookies",
    basePrice: 110,
    description: "Cute little bun-shaped vanilla cookies with a heart stamp on top!",
    bestseller: true,
    sizes: [{ label: "Pack of 6", priceDelta: 0 }, { label: "Pack of 12", priceDelta: 200 }],
    image: "https://placehold.co/600x600/FFE4EC/FF9EB5?text=honeybun+Shortbread",
  },

  // ---------- ICE-CREAM ----------
  {
    id: "ice-strawberry-swirl",
    name: "Strawberry Swirl Tub",
    category: "ice-cream",
    basePrice: 260,
    description: "Creamy strawberry ice cream with ribbons of real fruit.",
    sizes: [{ label: "250 ml", priceDelta: 0 }, { label: "500 ml", priceDelta: 180 }],
    image: "https://placehold.co/600x600/FFE4EC/FF9EB5?text=Strawberry+Swirl",
  },
  {
    id: "ice-vanilla-bean",
    name: "Vanilla Bean Tub",
    category: "ice-cream",
    basePrice: 240,
    description: "Slow-churned vanilla speckled with real bean seeds.",
    bestseller: true,
    sizes: [{ label: "250 ml", priceDelta: 0 }, { label: "500 ml", priceDelta: 170 }],
    image: "https://placehold.co/600x600/FFF4E6/F7C59F?text=Vanilla+Bean",
  },
  {
    id: "ice-peach-sorbet",
    name: "Peach Sorbet Tub",
    category: "ice-cream",
    basePrice: 250,
    description: "Light, dairy-free peach sorbet — refreshing and fruity.",
    sizes: [{ label: "250 ml", priceDelta: 0 }, { label: "500 ml", priceDelta: 175 }],
    image: "https://placehold.co/600x600/FFE0C7/FFB088?text=Peach+Sorbet",
  },

  // ---------- PASTRIES ----------
  {
    id: "pastry-cream-puff",
    name: "Vanilla Cream Puffs",
    category: "pastries",
    basePrice: 160,
    description: "Crisp choux shells filled with vanilla custard.",
    sizes: [{ label: "Pack of 3", priceDelta: 0 }, { label: "Pack of 6", priceDelta: 300 }],
    image: "https://placehold.co/600x600/FFF4E6/F7C59F?text=Cream+Puffs",
  },
  {
    id: "pastry-strawberry-tart",
    name: "Strawberry Tart",
    category: "pastries",
    basePrice: 180,
    description: "Buttery tart shell, vanilla cream, fresh strawberries.",
    bestseller: true,
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 4", priceDelta: 640 }],
    image: "https://placehold.co/600x600/FFE4EC/FF9EB5?text=Strawberry+Tart",
  },
  {
    id: "pastry-peach-danish",
    name: "Peach Danish",
    category: "pastries",
    basePrice: 150,
    description: "Flaky danish with spiced peach and a vanilla glaze.",
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 4", priceDelta: 540 }],
    image: "https://placehold.co/600x600/FFE0C7/FFB088?text=Peach+Danish",
  },
];

export const categories = [
  { slug: "cakes", label: "Cakes", emoji: "🎂" },
  { slug: "cupcakes", label: "Cupcakes", emoji: "🧁" },
  { slug: "cookies", label: "Cookies", emoji: "🍪" },
  { slug: "ice-cream", label: "Ice Cream", emoji: "🍦" },
  { slug: "pastries", label: "Pastries", emoji: "🥐" },
] as const;

export const testimonials = [
  { name: "Sarah M.", text: "The Strawberry Cloud Cake was absolutely heavenly! Best bakery I've ever ordered from.", rating: 5 },
  { name: "James L.", text: "My kids went crazy for the honeybun Shortbread. We order them every weekend now!", rating: 5 },
  { name: "Emily R.", text: "The custom cake they made for our wedding was a showstopper. Everyone asked where we got it.", rating: 5 },
  { name: "David K.", text: "That Peach Sorbet transported me to a tropical paradise. Incredible flavour!", rating: 5 },
  { name: "Priya S.", text: "Pink Macaron Box is my new obsession. So delicate and flavourful.", rating: 5 },
  { name: "Alex W.", text: "Best cream puffs I've had outside of Paris. honeybun never disappoints!", rating: 5 },
];

export const faqs = [
  {
    q: "Do you offer delivery?",
    a: "Yes! We offer same-day delivery within a 10 km radius and next-day delivery across the city. Orders placed before 2 PM qualify for same-day delivery.",
  },
  {
    q: "Can I customize my cake?",
    a: "Absolutely! Visit our Custom Orders page to submit your dream design. We can customize flavours, sizes, decorations, and dietary requirements. Custom orders need at least 48 hours notice.",
  },
  {
    q: "Are your products suitable for people with allergies?",
    a: "We label all common allergens on our products. We offer gluten-free and nut-free options for most items. Please contact us directly for specific dietary needs and we'll do our best to accommodate.",
  },
  {
    q: "How should I store my order?",
    a: "Cakes and cupcakes should be refrigerated and consumed within 3 days. Cookies stay fresh at room temperature for up to a week in an airtight container. Ice cream should be kept frozen at -18°C or below.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Standard orders can be cancelled up to 24 hours before the scheduled delivery. Custom orders can be cancelled up to 48 hours before. Full refunds are issued for timely cancellations.",
  },
  {
    q: "Do you offer catering for events?",
    a: "Yes! We cater for events of all sizes — from intimate gatherings to large celebrations. Contact us with your event details and guest count, and we'll put together a custom menu.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards, UPI, digital wallets (Google Pay, PhonePe, Paytm), and cash on delivery for local orders.",
  },
  {
    q: "Can I place a recurring order?",
    a: "Yes! Set up a weekly or monthly subscription for your favourites and enjoy a 10% discount on every recurring order. Contact us or check the box at checkout.",
  },
];
