export type CategorySlug =
  | 'mens'
  | 'womens'
  | 'dhoti'
  | 'thundu'
  | 'combo'
  | 'accessories';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  brand?: 'Kumaran Shirts' | 'Satvik Shirts';
  description: string;
  fabric: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  tag?: string;
  isTrending?: boolean;
  stock: number;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  image: string;
}

const Q = 'auto=format&fit=crop&w=900&q=85';

export const categories: CategoryInfo[] = [
  {
    slug: 'mens',
    name: "Men's Shirts",
    shortName: "Men's",
    eyebrow: 'Tailored Everyday',
    description:
      'Breathable cotton, Giza linen, and crisp formal shirts crafted by KC Garments for effortless Indian summers and sharp evenings.',
    image: `https://images.unsplash.com/photo-1596755094514-f87e34085b2c?${Q}`,
  },
  {
    slug: 'womens',
    name: "Women's Wear",
    shortName: "Women's",
    eyebrow: 'Modern Elegance',
    description:
      'Graceful handloom kurtas, relaxed co-ords, and festive cotton silhouettes designed for all-day comfort.',
    image: `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?${Q}`,
  },
  {
    slug: 'dhoti',
    name: 'Dhoti / Veshti',
    shortName: 'Dhoti',
    eyebrow: 'Heritage Weaves',
    description:
      'Authentic South Indian handloom veshtis with classic kasavu, zari, and temple borders for weddings and festive mornings.',
    image: `https://images.unsplash.com/photo-1610030469983-98e550d6193c?${Q}`,
  },
  {
    slug: 'thundu',
    name: 'Towels',
    shortName: 'Towels',
    eyebrow: 'Pure Handloom',
    description:
      'Soft, absorbent 100% combed cotton handloom towels and angavastrams woven with traditional border detailing.',
    image: `https://images.unsplash.com/photo-1583846783214-7229a91b20ed?${Q}`,
  },
  {
    slug: 'combo',
    name: 'Combo Offers',
    shortName: 'Combo Offers',
    eyebrow: 'Curated Value Sets',
    description:
      'Thoughtfully paired shirt duos, festive shirt-and-veshti sets, and family packs at exclusive bundle savings.',
    image: `https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?${Q}`,
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    shortName: 'Accessories',
    eyebrow: 'Finishing Touches',
    description:
      'Full-grain leather belts, woven wallets, and pocket squares that elevate your Kumaran Shirts wardrobe.',
    image: `https://images.unsplash.com/photo-1624222247344-550fb60583dc?${Q}`,
  },
];

export const products: Product[] = [
  // MEN'S
  {
    id: 'ks-men-01',
    slug: 'heritage-giza-linen-shirt',
    name: 'Heritage Giza Linen Shirt',
    category: 'mens',
    categoryLabel: "Men's Shirts",
    brand: 'Kumaran Shirts',
    description:
      'Woven from breathable linen-cotton yarn with a softly structured spread collar and mother-of-pearl buttons. Tailored for humid afternoons and crisp evening gatherings.',
    fabric: '55% European Linen, 45% Giza Cotton',
    price: 1499,
    originalPrice: 2199,
    rating: 4.9,
    reviews: 148,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Ivory Sand', hex: '#E5DCCB' },
      { name: 'Pure White', hex: '#F9F9F7' },
      { name: 'Olive Mist', hex: '#6F765B' },
    ],
    images: [
      `https://images.unsplash.com/photo-1596755094514-f87e34085b2c?${Q}`,
      `https://images.unsplash.com/photo-1596755389378-c31d21fd1273?${Q}`,
      `https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?${Q}`,
    ],
    tag: 'Bestseller',
    isTrending: true,
    stock: 14,
  },
  {
    id: 'ks-men-02',
    slug: 'midnight-oxford-formal-shirt',
    name: 'Midnight Oxford Formal Shirt',
    category: 'mens',
    categoryLabel: "Men's Shirts",
    brand: 'Kumaran Shirts',
    description:
      'A signature Kumaran Shirts Oxford weave in deep ink navy. Pre-washed for softness with reinforced collar stays and a clean curved hem.',
    fabric: '100% Two-Ply Combed Cotton',
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviews: 112,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Ink Navy', hex: '#1E293B' },
      { name: 'Charcoal', hex: '#333333' },
      { name: 'Sky Blue', hex: '#93C5FD' },
    ],
    images: [
      `https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?${Q}`,
      `https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?${Q}`,
      `https://images.unsplash.com/photo-1596755094514-f87e34085b2c?${Q}`,
    ],
    tag: 'New Arrival',
    isTrending: true,
    stock: 20,
  },
  {
    id: 'ks-men-03',
    slug: 'madras-checks-casual-shirt',
    name: 'Madras Checks Casual Shirt',
    category: 'mens',
    categoryLabel: "Men's Shirts",
    brand: 'Satvik Shirts',
    description:
      'Inspired by classic Tamil Nadu handloom checks, updated in a modern tailored fit with roll-up sleeve tabs.',
    fabric: '100% Yarn-Dyed Cotton',
    price: 1099,
    originalPrice: 1599,
    rating: 4.7,
    reviews: 84,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Terracotta Check', hex: '#A96F52' },
      { name: 'Indigo Check', hex: '#2B3A67' },
    ],
    images: [
      `https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?${Q}`,
      `https://images.unsplash.com/photo-1596755389378-c31d21fd1273?${Q}`,
    ],
    stock: 16,
  },
  {
    id: 'ks-men-04',
    slug: 'royal-silk-blend-festive-shirt',
    name: 'Royal Silk-Blend Festive Shirt',
    category: 'mens',
    categoryLabel: "Men's Shirts",
    brand: 'Satvik Shirts',
    description:
      'Lustrous cotton-silk festive shirt crafted to pair seamlessly with Thanjavur veshtis for weddings and temple celebrations.',
    fabric: '70% Mercerized Cotton, 30% Mulberry Silk',
    price: 1899,
    originalPrice: 2599,
    rating: 4.9,
    reviews: 95,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Champagne Gold', hex: '#DFC99B' },
      { name: 'Ivory Cream', hex: '#F5EFE6' },
      { name: 'Maroon Silk', hex: '#6B2737' },
    ],
    images: [
      `https://images.unsplash.com/photo-1596755389378-c31d21fd1273?${Q}`,
      `https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?${Q}`,
    ],
    tag: 'Festive Edit',
    stock: 9,
  },

  // WOMEN'S
  {
    id: 'ks-wom-01',
    slug: 'mullai-handloom-cotton-kurta',
    name: 'Mullai Handloom Cotton Kurta',
    category: 'womens',
    categoryLabel: "Women's Wear",
    description:
      'Airy handloom cotton kurta with a delicately embroidered neckline, side pockets, and a fluid silhouette made for everyday grace.',
    fabric: '100% Handloom Mulmul Cotton',
    price: 1599,
    originalPrice: 2299,
    rating: 4.9,
    reviews: 132,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory', hex: '#F4F1EA' },
      { name: 'Sage Green', hex: '#9CAF88' },
      { name: 'Dusty Rose', hex: '#C89B9B' },
    ],
    images: [
      `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?${Q}`,
      `https://images.unsplash.com/photo-1529139574466-a303027c1d8b?${Q}`,
    ],
    tag: 'Editor Pick',
    isTrending: true,
    stock: 11,
  },
  {
    id: 'ks-wom-02',
    slug: 'meera-relaxed-linen-coord',
    name: 'Meera Relaxed Linen Co-ord Set',
    category: 'womens',
    categoryLabel: "Women's Wear",
    description:
      'A minimalist two-piece linen co-ord set featuring a relaxed tunic and wide-leg trousers with an elasticated back waist.',
    fabric: '60% Linen, 40% Breathable Viscose',
    price: 2199,
    originalPrice: 2999,
    rating: 4.8,
    reviews: 76,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Clay', hex: '#B78D76' },
      { name: 'Oatmeal', hex: '#DDD3C5' },
      { name: 'Jet Black', hex: '#1F1F1F' },
    ],
    images: [
      `https://images.unsplash.com/photo-1529139574466-a303027c1d8b?${Q}`,
      `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?${Q}`,
    ],
    isTrending: true,
    stock: 8,
  },
  {
    id: 'ks-wom-03',
    slug: 'kaveri-block-print-anarkali',
    name: 'Kaveri Block-Print Cotton Kurta Set',
    category: 'womens',
    categoryLabel: "Women's Wear",
    description:
      'Artisanal floral block-print kurta paired with a sheer kota dupatta. Ideal for festive brunches and family functions.',
    fabric: '100% Pure Cotton',
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    reviews: 64,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Indigo Bloom', hex: '#2F4562' },
      { name: 'Mustard Ochre', hex: '#C6923A' },
    ],
    images: [
      `https://images.unsplash.com/photo-1539008835657-9e8e9680c956?${Q}`,
      `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?${Q}`,
    ],
    tag: 'Festive',
    stock: 10,
  },

  // DHOTI
  {
    id: 'ks-dho-01',
    slug: 'thanjavur-kasavu-zari-veshti',
    name: 'Thanjavur Kasavu Zari Veshti',
    category: 'dhoti',
    categoryLabel: 'Dhoti / Veshti',
    description:
      'Authentic 4-muzham South Indian handloom veshti woven in fine 100s count cotton with a regal 2-inch antique gold zari border.',
    fabric: '100% Fine Combed Cotton with Zari Border',
    price: 1199,
    originalPrice: 1599,
    rating: 4.9,
    reviews: 165,
    sizes: ['Free Size (4 Muzham)', 'Double (8 Muzham)'],
    colors: [
      { name: 'White / Gold Zari', hex: '#E7DDC4' },
      { name: 'Cream / Antique Gold', hex: '#DFC99B' },
    ],
    images: [
      '/kc-garments/hero/slide-2.png',
      '/kc-garments/hero/Smiling%20Men%20in%20South%20Indian%20Attire.png',
    ],
    tag: 'Tradition Edit',
    isTrending: true,
    stock: 24,
  },
  {
    id: 'ks-dho-02',
    slug: 'velcro-pocket-smart-dhoti',
    name: 'Smart Velcro Pocket Dhoti',
    category: 'dhoti',
    categoryLabel: 'Dhoti / Veshti',
    description:
      'Effortless ready-to-wear dhoti with adjustable velcro waist and a concealed zippered pocket for phone and wallet.',
    fabric: '100% Pure Mercerized Cotton',
    price: 949,
    originalPrice: 1299,
    rating: 4.7,
    reviews: 98,
    sizes: ['M (30-34)', 'L (34-38)', 'XL (38-42)'],
    colors: [
      { name: 'White / Maroon Border', hex: '#7C2D36' },
      { name: 'White / Navy Border', hex: '#1E3A5F' },
    ],
    images: [
      `https://images.unsplash.com/photo-1603481546238-487240415921?${Q}`,
      `https://images.unsplash.com/photo-1610030469983-98e550d6193c?${Q}`,
    ],
    tag: 'Easy Wear',
    stock: 19,
  },

  // THUNDU
  {
    id: 'ks-thu-01',
    slug: 'kaveri-handloom-cotton-thundu',
    name: 'Kaveri Handloom Cotton Thundu',
    category: 'thundu',
    categoryLabel: 'Thundu',
    description:
      'Soft, highly absorbent pure cotton thundu with hand-knotted tassels and traditional border stripes. An essential everyday companion.',
    fabric: '100% Pure Handloom Cotton',
    price: 399,
    originalPrice: 549,
    rating: 4.8,
    reviews: 74,
    sizes: ['Free Size (1.8m)'],
    colors: [
      { name: 'Ecru / Gold', hex: '#E5DCC5' },
      { name: 'White / Rust', hex: '#A96F52' },
    ],
    images: [
      `https://images.unsplash.com/photo-1583846783214-7229a91b20ed?${Q}`,
      `https://images.unsplash.com/photo-1610030469983-98e550d6193c?${Q}`,
    ],
    isTrending: true,
    stock: 35,
  },
  {
    id: 'ks-thu-02',
    slug: 'temple-border-silk-angavastram',
    name: 'Temple Border Silk Angavastram',
    category: 'thundu',
    categoryLabel: 'Thundu',
    description:
      'Ceremonial silk-cotton angavastram with woven temple motifs along the border, tailored to complement wedding veshtis.',
    fabric: '65% Cotton, 35% Art Silk',
    price: 699,
    originalPrice: 999,
    rating: 4.9,
    reviews: 51,
    sizes: ['Free Size (2.0m)'],
    colors: [
      { name: 'Cream / Gold', hex: '#E9DFC8' },
      { name: 'White / Emerald', hex: '#2D6A4F' },
    ],
    images: [
      `https://images.unsplash.com/photo-1610030469983-98e550d6193c?${Q}`,
      `https://images.unsplash.com/photo-1583846783214-7229a91b20ed?${Q}`,
    ],
    tag: 'Wedding Special',
    stock: 18,
  },

  // COMBO OFFERS
  {
    id: 'ks-cmb-01',
    slug: 'weekend-executive-shirt-duo',
    name: 'Executive Cotton Shirt Duo (Pack of 2)',
    category: 'combo',
    categoryLabel: 'Combo Offers',
    description:
      'Two of our bestselling Kumaran Shirts in timeless neutral tones, bundled together for effortless weekday-to-weekend dressing.',
    fabric: '100% Combed Giza Cotton',
    price: 2199,
    originalPrice: 3198,
    rating: 4.9,
    reviews: 121,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White & Ink Navy', hex: '#1E293B' },
      { name: 'Sand & Olive', hex: '#C9B8A0' },
    ],
    images: [
      `https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?${Q}`,
      `https://images.unsplash.com/photo-1596755094514-f87e34085b2c?${Q}`,
    ],
    tag: 'Save 31%',
    isTrending: true,
    stock: 15,
  },
  {
    id: 'ks-cmb-02',
    slug: 'wedding-shirt-veshti-thundu-set',
    name: 'Grand Festive Shirt, Veshti & Thundu Set',
    category: 'combo',
    categoryLabel: 'Combo Offers',
    description:
      'Complete traditional 3-piece ensemble: silk-blend festive shirt, 4-muzham kasavu zari veshti, and matching border angavastram in a gift box.',
    fabric: 'Cotton-Silk & Pure Handloom Cotton',
    price: 2899,
    originalPrice: 4199,
    rating: 5.0,
    reviews: 89,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Champagne Gold Set', hex: '#DFC99B' },
      { name: 'Ivory & Maroon Set', hex: '#7C2D36' },
    ],
    images: [
      '/kc-garments/hero/img--4.png',
      '/kc-garments/hero/slide-1.png',
    ],
    tag: 'Best Value',
    isTrending: true,
    stock: 12,
  },

  // ACCESSORIES
  {
    id: 'ks-acc-01',
    slug: 'classic-full-grain-leather-belt',
    name: 'Classic Full-Grain Leather Belt',
    category: 'accessories',
    categoryLabel: 'Accessories',
    description:
      'Hand-finished full-grain leather belt with a brushed antique brass buckle that ages gracefully with every wear.',
    fabric: '100% Full-Grain Leather',
    price: 799,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 47,
    sizes: ['32', '34', '36', '38', '40'],
    colors: [
      { name: 'Saddle Tan', hex: '#9C6644' },
      { name: 'Espresso Black', hex: '#222222' },
    ],
    images: [
      `https://images.unsplash.com/photo-1624222247344-550fb60583dc?${Q}`,
      `https://images.unsplash.com/photo-1627123424574-724758594e93?${Q}`,
    ],
    stock: 22,
  },
  {
    id: 'ks-acc-02',
    slug: 'artisan-woven-card-wallet',
    name: 'Artisan Woven Leather Wallet',
    category: 'accessories',
    categoryLabel: 'Accessories',
    description:
      'Slim bifold wallet with RFID protection, 6 card slots, and a crisp currency divider.',
    fabric: 'Genuine Vegetable-Tanned Leather',
    price: 599,
    originalPrice: 899,
    rating: 4.6,
    reviews: 34,
    sizes: ['Free Size'],
    colors: [
      { name: 'Cocoa Brown', hex: '#5C4033' },
      { name: 'Obsidian', hex: '#1C1C1C' },
    ],
    images: [
      `https://images.unsplash.com/photo-1627123424574-724758594e93?${Q}`,
      `https://images.unsplash.com/photo-1624222247344-550fb60583dc?${Q}`,
    ],
    stock: 28,
  },
];

export interface HeroSlide {
  id: number;
  eyebrow: string;
  heading: string;
  description: string;
  offer: string;
  ctaText: string;
  ctaHref: string;
  image: string;
  modelCaption: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    eyebrow: 'KUMARAN SHIRTS • SOUTH INDIAN HERITAGE',
    heading: 'Wear Your Roots with Timeless Grace.',
    description:
      'Authentic Thanjavur kasavu veshtis paired with lustrous silk-blend and Giza cotton shirts crafted by KC Garments for weddings and festivals.',
    offer: 'FLAT 30% OFF + FREE SHIPPING ABOVE ₹1,499',
    ctaText: 'Shop Dhoti & Shirts',
    ctaHref: '/dhoti',
    image: '/hero/Smiling%20Men%20in%20South%20Indian%20Attire.png',
    modelCaption: 'Festive Shirt & Veshti Edit',
  },
  {
    id: 2,
    eyebrow: 'MEN’S EVERYDAY COLLECTION',
    heading: 'Refined Casuals. Tailored for Every Day.',
    description:
      'Discover breathable cotton shirts, crisp tees, and effortless layers designed for Indian summers and sharp weekend outings.',
    offer: 'BUY 2 SHIRTS AT ₹2,199 (SAVE 31%)',
    ctaText: 'Shop Men’s Wear',
    ctaHref: '/mens',
    image: '/hero/Stylish%20Friends%20Walking%20Together.png',
    modelCaption: 'Everyday Casuals & Duos',
  },
  {
    id: 3,
    eyebrow: 'KC GARMENTS FAMILY & COMBO OFFERS',
    heading: 'Curated Combos. Style for Everyone.',
    description:
      'Upgrade your wardrobe with our bestselling family packs, winter layers, and value combo sets at exclusive KC Garments pricing.',
    offer: 'UP TO 31% OFF ON COMBO OFFERS',
    ctaText: 'Explore Combo Offers',
    ctaHref: '/combo',
    image: '/hero/Stylish%20Trio%20in%20Colorful%20Hoodies.png',
    modelCaption: 'Family & Value Combo Edit',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Karthik Subramanian',
    location: 'Chennai, Tamil Nadu',
    rating: 5,
    product: 'Heritage Giza Linen Shirt',
    quote:
      'The linen-cotton weave from Kumaran Shirts is unbeatable in Chennai weather. Stitching and collar structure feel genuinely luxury at half the boutique price.',
  },
  {
    id: 2,
    name: 'Meenakshi Sundaram',
    location: 'Tiruchirappalli, Tamil Nadu',
    rating: 5,
    product: 'Grand Festive Shirt, Veshti & Thundu Set',
    quote:
      'Ordered the 3-piece festive combo for my brother’s engagement. The kasavu border has a rich subtle sheen and the packaging from KC Garments was gift-ready.',
  },
  {
    id: 3,
    name: 'Arvind Raghavan',
    location: 'Bengaluru, Karnataka',
    rating: 5,
    product: 'Executive Cotton Shirt Duo',
    quote:
      'I have bought four shirts from Kumaran Shirts this year. Zero shrinkage after washes and the fit around the shoulders is spot on.',
  },
  {
    id: 4,
    name: 'Priya Dharshini',
    location: 'Coimbatore, Tamil Nadu',
    rating: 5,
    product: 'Mullai Handloom Cotton Kurta',
    quote:
      'So breathable and elegant! I love that the kurta comes with deep side pockets and such a soft, skin-friendly finish.',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getDiscountPercent(price: number, originalPrice: number): number {
  if (originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find((c) => c.slug === slug);
}
