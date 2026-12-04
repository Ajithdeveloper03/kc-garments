export type CategorySlug =
  | 'mens'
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
    eyebrow: 'Daily Wear',
    description:
      'Soft cotton and linen shirts made by KC Garments. Cool and comfortable for hot days and office wear.',
    image: `https://images.unsplash.com/photo-1596755094514-f87e34085b2c?${Q}`,
  },
  {
    slug: 'dhoti',
    name: 'Dhoti / Veshti',
    shortName: 'Dhoti',
    eyebrow: 'Traditional Wear',
    description:
      'Classic South Indian cotton dhotis with gold borders. Great for weddings and festivals.',
    image: `https://images.unsplash.com/photo-1610030469983-98e550d6193c?${Q}`,
  },
  {
    slug: 'thundu',
    name: 'Towels',
    shortName: 'Towels',
    eyebrow: 'Pure Cotton',
    description:
      'Soft 100% cotton towels and angavastrams with nice borders. Good for daily use.',
    image: `https://images.unsplash.com/photo-1583846783214-7229a91b20ed?${Q}`,
  },
  {
    slug: 'combo',
    name: 'Combo Offers',
    shortName: 'Combo Offers',
    eyebrow: 'Value Packs',
    description:
      'Shirt packs and festival shirt-and-dhoti sets at special low prices.',
    image: `https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?${Q}`,
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    shortName: 'Accessories',
    eyebrow: 'Daily Essentials',
    description:
      'Strong leather belts and slim wallets that match your Kumaran Shirts.',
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
      'Light and cool linen-cotton shirt with a neat collar. Easy to wear all day in hot weather or for evening functions.',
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
      '/kc-garments/KC-Garments-images/shirt1.png',
      '/kc-garments/KC-Garments-images/shirt5.png',
      '/kc-garments/KC-Garments-images/shirt6.png',
      '/kc-garments/KC-Garments-images/shirt2.png',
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
      'A classic Kumaran Shirts formal shirt in dark navy blue. Soft feel, strong collar, and neat fit for office wear.',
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
      '/kc-garments/KC-Garments-images/shirt2.png',
      '/kc-garments/KC-Garments-images/shirt6.png',
      '/kc-garments/KC-Garments-images/shirt1.png',
      '/kc-garments/KC-Garments-images/shirt5.png',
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
      'Classic Tamil Nadu checks shirt in a neat fit. Soft cotton cloth, great for casual daily wear.',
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
      '/kc-garments/KC-Garments-images/shirt3.png',
      '/kc-garments/KC-Garments-images/shirt5.png',
      '/kc-garments/KC-Garments-images/shirt4.png',
      '/kc-garments/KC-Garments-images/shirt6.png',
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
      'Shiny cotton-silk festival shirt that matches well with dhotis for weddings and temple visits.',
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
      '/kc-garments/KC-Garments-images/shirt4.png',
      '/kc-garments/KC-Garments-images/shirt6.png',
      '/kc-garments/KC-Garments-images/shirt1.png',
      '/kc-garments/KC-Garments-images/shirt5.png',
    ],
    tag: 'Festive Edit',
    isTrending: true,
    stock: 9,
  },

  // DHOTI
  {
    id: 'ks-dho-01',
    slug: 'thanjavur-kasavu-zari-veshti',
    name: 'Thanjavur Kasavu Zari Veshti',
    category: 'dhoti',
    categoryLabel: 'Dhoti / Veshti',
    description:
      'Pure South Indian cotton dhoti (4 muzham) with a rich 2-inch gold zari border. Best for weddings and festivals.',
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
      '/kc-garments/KC-Garments-images/vesti1.webp',
      '/kc-garments/KC-Garments-images/vesti2.jpg',
      '/kc-garments/KC-Garments-images/vesti3.jpeg',
      '/kc-garments/KC-Garments-images/vesti4.jpeg',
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
      'Easy ready-to-wear dhoti with a velcro waist and a hidden zip pocket for your phone and wallet.',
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
      '/kc-garments/KC-Garments-images/vesti2.jpg',
      '/kc-garments/KC-Garments-images/vesti3.jpeg',
      '/kc-garments/KC-Garments-images/vesti4.jpeg',
      '/kc-garments/KC-Garments-images/vesti1.webp',
    ],
    tag: 'Easy Wear',
    isTrending: true,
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
      'Soft pure cotton towel with traditional border stripes. Dries fast and feels good for daily use.',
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
      '/kc-garments/KC-Garments-images/thundu1.jpeg',
      '/kc-garments/KC-Garments-images/thundu2.jpeg',
      '/kc-garments/KC-Garments-images/thundu3.jpeg',
      '/kc-garments/KC-Garments-images/thundu4.jpeg',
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
      'Silk-cotton angavastram with a temple border design. Matches nicely with wedding dhotis.',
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
      '/kc-garments/KC-Garments-images/thundu2.jpeg',
      '/kc-garments/KC-Garments-images/thundu3.jpeg',
      '/kc-garments/KC-Garments-images/thundu4.jpeg',
      '/kc-garments/KC-Garments-images/thundu1.jpeg',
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
      'Pack of 2 top-selling Kumaran Shirts in classic colors. Good for office and daily wear.',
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
      '/kc-garments/KC-Garments-images/combo1.png',
      '/kc-garments/KC-Garments-images/shirt6.png',
      '/kc-garments/KC-Garments-images/shirt5.png',
      '/kc-garments/KC-Garments-images/combo2.jpeg',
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
      'Complete 3-piece festival set: silk-blend shirt, gold border dhoti, and matching towel in a gift box.',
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
      '/kc-garments/KC-Garments-images/combo2.jpeg',
      '/kc-garments/KC-Garments-images/vesti1.webp',
      '/kc-garments/KC-Garments-images/shirt4.png',
      '/kc-garments/KC-Garments-images/thundu2.jpeg',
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
      'Strong pure leather belt with a neat brass buckle. Lasts long and looks great.',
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
      '/kc-garments/KC-Garments-images/accessories1.jpg',
      '/kc-garments/KC-Garments-images/accessories2.jpg',
      '/kc-garments/KC-Garments-images/accessories3.jpg',
      '/kc-garments/KC-Garments-images/accessories1.jpg',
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
      'Slim leather wallet with 6 card slots and a neat cash pocket.',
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
      '/kc-garments/KC-Garments-images/accessories3.jpg',
      '/kc-garments/KC-Garments-images/accessories2.jpg',
      '/kc-garments/KC-Garments-images/accessories1.jpg',
      '/kc-garments/KC-Garments-images/accessories3.jpg',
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
    eyebrow: 'KUMARAN SHIRTS • TRADITIONAL WEAR',
    heading: 'Classic South Indian Style for Every Festival.',
    description:
      'Pure cotton dhotis with gold borders and silk-blend shirts from KC Garments. Made for weddings and festivals.',
    offer: 'FLAT 30% OFF + FREE DELIVERY ABOVE ₹1,499',
    ctaText: 'Shop Dhoti & Shirts',
    ctaHref: '/dhoti',
    image: '/hero/banner%201%20(2).png',
    modelCaption: 'Festival Shirt & Dhoti Set',
  },
  {
    id: 2,
    eyebrow: 'MEN’S DAILY WEAR',
    heading: 'Simple, Cool Cotton Shirts Made for Every Day.',
    description:
      'Soft cotton and linen shirts made for Indian weather. Great for office wear, outings, and daily use.',
    offer: 'BUY 2 SHIRTS AT ₹2,199 (SAVE 31%)',
    ctaText: 'Shop Men’s Shirts',
    ctaHref: '/mens',
    image: '/hero/banner%202%20(2).png',
    modelCaption: 'Daily Wear Shirts',
  },
  {
    id: 3,
    eyebrow: 'KC GARMENTS COMBO OFFERS',
    heading: 'Value Combo Packs for Every Family at Best Prices.',
    description:
      'Save more with our top-selling shirt packs and festival gift sets at special KC Garments prices every day.',
    offer: 'UP TO 31% OFF ON COMBO OFFERS',
    ctaText: 'See Combo Offers',
    ctaHref: '/combo',
    image: '/hero/banner%203%20(2).png',
    modelCaption: 'Value Combo Packs',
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
      'This linen-cotton shirt from Kumaran Shirts is very cool for Chennai heat. The stitching and collar look great for the price.',
  },
  {
    id: 2,
    name: 'Meenakshi Sundaram',
    location: 'Tiruchirappalli, Tamil Nadu',
    rating: 5,
    product: 'Grand Festive Shirt, Veshti & Thundu Set',
    quote:
      'Bought the 3-piece festival combo for my brother’s engagement. The gold border looks very nice and the box is ready for gifting.',
  },
  {
    id: 3,
    name: 'Arvind Raghavan',
    location: 'Bengaluru, Karnataka',
    rating: 5,
    product: 'Executive Cotton Shirt Duo',
    quote:
      'I bought four shirts from Kumaran Shirts this year. No shrinking after washing and the fit is very good.',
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
