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
    image: "https://images.unsplash.com/photo-1587333981056-844f89654004?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8c3RyYXdiZXJyeSUyMGNha2UlMjBwaW5rfGVufDB8Mnx8fDE3OTYwNjMwMzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "cake-vanilla-bean-dream",
    name: "Vanilla Bean Dream",
    category: "cakes",
    basePrice: 780,
    description: "Real Madagascar vanilla bean sponge with vanilla buttercream.",
    flavors: [{ label: "Vanilla Bean", priceDelta: 0 }, { label: "Vanilla-Caramel", priceDelta: 80 }],
    sizes: [{ label: "0.5 kg", priceDelta: 0 }, { label: "1 kg", priceDelta: 480 }],
    image: "https://images.unsplash.com/photo-1654546518361-eef83e447521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8dmFuaWxsYSUyMGNha2UlMjBjcmVhbXxlbnwwfDJ8fHwxNzk2MDYzMDM1fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "cake-peach-melba",
    name: "Peachy Melba Cake",
    category: "cakes",
    basePrice: 900,
    description: "Soft peach sponge, raspberry coulis, and vanilla cream.",
    bestseller: true,
    sizes: [{ label: "0.5 kg", priceDelta: 0 }, { label: "1 kg", priceDelta: 520 }],
    image: "https://images.unsplash.com/photo-1570781148825-b9c37b9531e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8cGVhY2glMjBjYWtlJTIwZGVzc2VydHxlbnwwfDJ8fHwxNzk2MDYzMDM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "cake-choco-blush",
    name: "Choco Blush Cake",
    category: "cakes",
    basePrice: 820,
    description: "Rich chocolate sponge with a blush-pink white-choco drip.",
    sizes: [{ label: "0.5 kg", priceDelta: 0 }, { label: "1 kg", priceDelta: 500 }],
    image: "https://images.unsplash.com/photo-1662687923931-18c60d75b2fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8Y2hvY29sYXRlJTIwY2FrZSUyMGRyaXB8ZW58MHwyfHx8MTc5NjA2MzAzOHww&ixlib=rb-4.1.0&q=80&w=1080",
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
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8dmFuaWxsYSUyMGN1cGNha2UlMjBmcm9zdGluZ3xlbnwwfDJ8fHwxNzk2MDYzMDM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "cupcake-strawberry-kiss",
    name: "Strawberry Kiss Cupcake",
    category: "cupcakes",
    basePrice: 130,
    description: "Pink strawberry cupcake with a gooey jam center.",
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 6", priceDelta: 600 }],
    image: "https://images.unsplash.com/photo-1710488097527-40f2f1bd173f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8c3RyYXdiZXJyeSUyMGN1cGNha2UlMjBwaW5rfGVufDB8Mnx8fDE3OTYwNjMwNDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "cupcake-peach-fizz",
    name: "Peach Fizz Cupcake",
    category: "cupcakes",
    basePrice: 135,
    description: "Peach-infused sponge with a light citrus cream.",
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 6", priceDelta: 620 }],
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8cGVhY2glMjBjdXBjYWtlfGVufDB8Mnx8fDE3OTYwNjMwNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "cupcake-red-velvet",
    name: "Lil' Red Velvet",
    category: "cupcakes",
    basePrice: 140,
    description: "Mini red velvet with cream-cheese frosting.",
    bestseller: true,
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 6", priceDelta: 660 }],
    image: "https://images.unsplash.com/photo-1572497594933-422d304a9187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8cmVkJTIwdmVsdmV0JTIwY3VwY2FrZXxlbnwwfDJ8fHwxNzk2MDYzMDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },

  // ---------- COOKIES ----------
  {
    id: "cookie-vanilla-heart",
    name: "Vanilla Heart Cookies",
    category: "cookies",
    basePrice: 90,
    description: "Buttery heart-shaped shortbread dusted with vanilla sugar.",
    sizes: [{ label: "Pack of 4", priceDelta: 0 }, { label: "Pack of 10", priceDelta: 180 }],
    image: "https://images.unsplash.com/photo-1781229816138-23ee47489eb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8aGVhcnQlMjBzaGFwZWQlMjBjb29raWVzfGVufDB8Mnx8fDE3OTYwNjMwNDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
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
    image: "https://images.unsplash.com/photo-1698599620219-bdcdb0a1863f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8cGluayUyMG1hY2Fyb25zfGVufDB8Mnx8fDE3OTYwNjMwNDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "cookie-choco-chip",
    name: "Classic Choco Chip",
    category: "cookies",
    basePrice: 100,
    description: "Chewy golden cookies loaded with chocolate chunks.",
    sizes: [{ label: "Pack of 4", priceDelta: 0 }, { label: "Pack of 10", priceDelta: 210 }],
    image: "https://images.unsplash.com/photo-1532499016263-f2c3e89de9cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8Y2hvY29sYXRlJTIwY2hpcCUyMGNvb2tpZXN8ZW58MHwyfHx8MTc5NjA2MzA0OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "cookie-honeybun-shortbread",
    name: "honeybun Shortbread",
    category: "cookies",
    basePrice: 110,
    description: "Cute little bun-shaped vanilla cookies with a heart stamp on top!",
    bestseller: true,
    sizes: [{ label: "Pack of 6", priceDelta: 0 }, { label: "Pack of 12", priceDelta: 200 }],
    image: "https://images.unsplash.com/photo-1610839872428-20b646b8879d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8c2hvcnRicmVhZCUyMGNvb2tpZXN8ZW58MHwyfHx8MTc5NjA2MzA1MHww&ixlib=rb-4.1.0&q=80&w=1080",
  },

  // ---------- ICE-CREAM ----------
  {
    id: "ice-strawberry-swirl",
    name: "Strawberry Swirl Tub",
    category: "ice-cream",
    basePrice: 260,
    description: "Creamy strawberry ice cream with ribbons of real fruit.",
    sizes: [{ label: "250 ml", priceDelta: 0 }, { label: "500 ml", priceDelta: 180 }],
    image: "https://images.unsplash.com/photo-1625944526412-89403327825d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8c3RyYXdiZXJyeSUyMGljZSUyMGNyZWFtfGVufDB8Mnx8fDE3OTYwNjMwNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "ice-vanilla-bean",
    name: "Vanilla Bean Tub",
    category: "ice-cream",
    basePrice: 240,
    description: "Slow-churned vanilla speckled with real bean seeds.",
    bestseller: true,
    sizes: [{ label: "250 ml", priceDelta: 0 }, { label: "500 ml", priceDelta: 170 }],
    image: "https://images.unsplash.com/photo-1689076758310-92b693fe6b8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8dmFuaWxsYSUyMGljZSUyMGNyZWFtJTIwc2Nvb3B8ZW58MHwyfHx8MTc5NjA2MzA1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "ice-peach-sorbet",
    name: "Peach Sorbet Tub",
    category: "ice-cream",
    basePrice: 250,
    description: "Light, dairy-free peach sorbet — refreshing and fruity.",
    sizes: [{ label: "250 ml", priceDelta: 0 }, { label: "500 ml", priceDelta: 175 }],
    image: "https://images.unsplash.com/photo-1642372849486-f88b963cb734?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8cGVhY2glMjBzb3JiZXR8ZW58MHwyfHx8MTc5NjA2MzA1NXww&ixlib=rb-4.1.0&q=80&w=1080",
  },

  // ---------- PASTRIES ----------
  {
    id: "pastry-cream-puff",
    name: "Vanilla Cream Puffs",
    category: "pastries",
    basePrice: 160,
    description: "Crisp choux shells filled with vanilla custard.",
    sizes: [{ label: "Pack of 3", priceDelta: 0 }, { label: "Pack of 6", priceDelta: 300 }],
    image: "https://images.unsplash.com/photo-1613992258436-7d744cb20893?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8Y3JlYW0lMjBwdWZmcyUyMHBhc3RyeXxlbnwwfDJ8fHwxNzk2MDYzMDU2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "pastry-strawberry-tart",
    name: "Strawberry Tart",
    category: "pastries",
    basePrice: 180,
    description: "Buttery tart shell, vanilla cream, fresh strawberries.",
    bestseller: true,
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 4", priceDelta: 640 }],
    image: "https://images.unsplash.com/photo-1550081699-a334c0841596?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8c3RyYXdiZXJyeSUyMHRhcnR8ZW58MHwyfHx8MTc5NjA2MzA1OHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "pastry-peach-danish",
    name: "Peach Danish",
    category: "pastries",
    basePrice: 150,
    description: "Flaky danish with spiced peach and a vanilla glaze.",
    sizes: [{ label: "Single", priceDelta: 0 }, { label: "Box of 4", priceDelta: 540 }],
    image: "https://images.unsplash.com/photo-1607614977056-4a23acb2ef10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTQ5MzU3fDB8MXxzZWFyY2h8MXx8cGVhY2glMjBkYW5pc2glMjBwYXN0cnl8ZW58MHwyfHx8MTc5NjA2MzA1OXww&ixlib=rb-4.1.0&q=80&w=1080",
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
