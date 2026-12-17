
const products = [
  {
    id: 1,
    name: "Golden Pearl Earrings",
    category: "Jewellery",
    price: 220,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Popular",
    description: "A delicate everyday jewellery find with a timeless finish."
  },
  {
    id: 2,
    name: "Minimal Ring",
    category: "Jewellery",
    price: 180,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "New",
    description: "A minimal little accessory for your everyday look."
  },
  {
    id: 3,
    name: "Beauty Blender",
    category: "Beauty",
    price: 150,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Popular",
    description: "A useful beauty accessory for your makeup routine."
  },
  {
    id: 4,
    name: "Makeup Brush",
    category: "Beauty",
    price: 240,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Best Seller",
    description: "A practical makeup brush for your beauty collection."
  },
  {
    id: 5,
    name: "Hair Claw Clip",
    category: "Accessories",
    price: 120,
    image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Popular",
    description: "An easy everyday hair accessory."
  },
  {
    id: 6,
    name: "Fashion Sunglasses",
    category: "Accessories",
    price: 250,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Trending",
    description: "A stylish accessory to complete your look."
  },
  {
    id: 7,
    name: "Decorative Candle",
    category: "Home",
    price: 230,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "New",
    description: "A lovely decorative touch for your space."
  },
  {
    id: 8,
    name: "Mini Vase",
    category: "Home",
    price: 250,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Popular",
    description: "A little home accent for a beautiful corner."
  },
  {
    id: 9,
    name: "Birthday Ribbon Set",
    category: "Birthday",
    price: 180,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Celebration",
    description: "A colourful little addition to birthday decorations."
  },
  {
    id: 10,
    name: "Gift Wrap Accessories",
    category: "Birthday",
    price: 200,
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Gift Pick",
    description: "Finishing touches for your thoughtful gifts."
  },
  {
    id: 11,
    name: "Kitchen Organizer",
    category: "Kitchen",
    price: 250,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Useful Find",
    description: "A practical addition to your kitchen."
  },
  {
    id: 12,
    name: "Mini Kitchen Tool",
    category: "Kitchen",
    price: 170,
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "New",
    description: "A handy everyday kitchen accessory."
  },
  {
    id: 13,
    name: "Mini Plush Toy",
    category: "Toys",
    price: 250,
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Gift Pick",
    description: "A sweet little gift for someone special."
  },
  {
    id: 14,
    name: "Desk Accessory",
    category: "Home",
    price: 190,
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Useful Find",
    description: "A small detail to brighten your desk."
  },
  {
    id: 15,
    name: "Mobile Cover",
    category: "Accessories",
    price: 220,
    image: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "Trending",
    description: "A simple phone accessory for everyday use."
  },
  {
    id: 16,
    name: "Flower Hair Pin",
    category: "Accessories",
    price: 130,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=85",
    images: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=85"
    ],
    variants: [],
    tag: "New",
    description: "A delicate hair detail for your collection."
  }
];
