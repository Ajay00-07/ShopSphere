import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import { env } from '../config/env.js';
import { User, IUserDocument } from '../modules/users/user.model.js';
import { Category } from '../modules/categories/category.model.js';
import { Product } from '../modules/products/product.model.js';

interface SellerSeed {
  name: string;
  email: string;
  password: string;
  storeName: string;
  storeDescription: string;
  gstNumber: string;
}

interface ProductSeed {
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  ratingsAverage: number;
  ratingsCount: number;
  sellerEmail: string;
  imageUrl: string;
  publicId: string;
}

interface CategorySeed {
  name: string;
  slug: string;
  description: string;
  products: ProductSeed[];
}

const SELLERS: SellerSeed[] = [
  {
    name: 'TechStore Official',
    email: 'techstore@shopsphere.com',
    password: 'Password123!',
    storeName: 'TechStore India',
    storeDescription:
      'Authorized multi-brand electronics, audio, laptops, smartphones, and fitness tech storefront.',
    gstNumber: '29AABCT1234F1Z5',
  },
  {
    name: 'LuxeApparel Studio',
    email: 'luxeapparel@shopsphere.com',
    password: 'Password123!',
    storeName: 'LuxeApparel & Footwear',
    storeDescription:
      'Curated global fashion, eyewear, leather goods, and flagship athletic footwear.',
    gstNumber: '27AABCL5678K1Z2',
  },
  {
    name: 'HomeLiving Collective',
    email: 'homeliving@shopsphere.com',
    password: 'Password123!',
    storeName: 'HomeLiving & Care',
    storeDescription:
      'Premium kitchen appliances, home decor, skincare, fragrances, and wellness essentials.',
    gstNumber: '07AABCH9012M1Z8',
  },
];

const CATEGORIES: CategorySeed[] = [
  {
    name: 'Electronics',
    slug: 'electronics',
    description: 'Flagship laptops, smartphones, ANC audio, tablets, and smart accessories.',
    products: [
      {
        name: 'Apple MacBook Pro 14 M3 Space Grey',
        slug: 'apple-macbook-pro-14-m3-space-grey',
        description:
          '14.2-inch Liquid Retina XDR display, Apple M3 chip, 16GB unified memory, 512GB SSD, and up to 22 hours of battery life.',
        price: 169900,
        stock: 14,
        ratingsAverage: 4.9,
        ratingsCount: 142,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp',
        publicId: 'seed/electronics-apple-macbook-pro-14',
      },
      {
        name: 'Apple AirPods Max Wireless ANC Headphones',
        slug: 'apple-airpods-max-silver',
        description:
          'Studio-grade over-ear headphones with computational audio, Active Noise Cancellation, Transparency mode, and Spatial Audio.',
        price: 59900,
        stock: 19,
        ratingsAverage: 4.8,
        ratingsCount: 96,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp',
        publicId: 'seed/electronics-apple-airpods-max',
      },
      {
        name: 'Apple iPhone 13 Pro 256GB',
        slug: 'apple-iphone-13-pro-256gb',
        description:
          '6.1-inch Super Retina XDR display with ProMotion 120Hz, A15 Bionic chip, and Pro triple-camera system.',
        price: 94900,
        stock: 24,
        ratingsAverage: 4.8,
        ratingsCount: 215,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp',
        publicId: 'seed/electronics-iphone-13-pro',
      },
      {
        name: 'Samsung Galaxy S10 Dual-SIM',
        slug: 'samsung-galaxy-s10-dual-sim',
        description:
          'Dynamic AMOLED Infinity-O display, ultrasonic in-display fingerprint sensor, and Wireless PowerShare.',
        price: 54999,
        stock: 28,
        ratingsAverage: 4.5,
        ratingsCount: 118,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/thumbnail.webp',
        publicId: 'seed/electronics-samsung-galaxy-s10',
      },
      {
        name: 'Samsung Galaxy Tab S8 Plus 5G',
        slug: 'samsung-galaxy-tab-s8-plus-grey',
        description:
          '12.4-inch Super AMOLED 120Hz tablet with included low-latency S Pen, Snapdragon 8 Gen 1, and DeX productivity mode.',
        price: 74999,
        stock: 4,
        ratingsAverage: 4.7,
        ratingsCount: 64,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/thumbnail.webp',
        publicId: 'seed/electronics-galaxy-tab-s8-plus',
      },
      {
        name: 'Apple HomePod Mini Smart Speaker',
        slug: 'apple-homepod-mini-cosmic-grey',
        description:
          '360-degree computational audio smart speaker with Siri voice control, Thread border router, and Intercom support.',
        price: 10900,
        stock: 32,
        ratingsAverage: 4.6,
        ratingsCount: 83,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/thumbnail.webp',
        publicId: 'seed/electronics-homepod-mini',
      },
      {
        name: 'Beats Flex All-Day Wireless Earphones',
        slug: 'beats-flex-wireless-earphones',
        description:
          'Magnetic earbuds with Apple W1 chip, Class 1 Bluetooth, 12-hour battery life, and USB-C Fast Fuel charging.',
        price: 5990,
        stock: 45,
        ratingsAverage: 4.3,
        ratingsCount: 74,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp',
        publicId: 'seed/electronics-beats-flex',
      },
      {
        name: 'Dell XPS 13 9300 Ultrabook',
        slug: 'dell-xps-13-9300-ultrabook',
        description:
          '13.4-inch InfinityEdge FHD+ display, 10th Gen Intel Core i7, CNC machined aluminum chassis, and Thunderbolt 3.',
        price: 124990,
        stock: 3,
        ratingsAverage: 4.6,
        ratingsCount: 52,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/thumbnail.webp',
        publicId: 'seed/electronics-dell-xps-13',
      },
    ],
  },
  {
    name: 'Fashion & Apparel',
    slug: 'fashion-apparel',
    description: 'Designer shirts, dresses, sunglasses, wristwatches, and leather bags.',
    products: [
      {
        name: "Levi's Blue & Black Check Flannel Shirt",
        slug: 'levis-blue-black-check-shirt',
        description:
          '100% brushed cotton regular-fit check shirt with buttoned cuffs and curved hem for effortless layering.',
        price: 2799,
        stock: 40,
        ratingsAverage: 4.4,
        ratingsCount: 63,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/thumbnail.webp',
        publicId: 'seed/fashion-levis-check-shirt',
      },
      {
        name: 'Ray-Ban Classic Polarized Sunglasses',
        slug: 'rayban-classic-polarized-sunglasses',
        description:
          'Iconic acetate frame sunglasses with UV400 polarized lenses that cut glare and sharpen outdoor contrast.',
        price: 8990,
        stock: 22,
        ratingsAverage: 4.7,
        ratingsCount: 91,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/thumbnail.webp',
        publicId: 'seed/fashion-rayban-sunglasses',
      },
      {
        name: 'Heshe Genuine Leather Shoulder Tote',
        slug: 'heshe-genuine-leather-tote',
        description:
          'Full-grain cowhide leather handbag with dual top handles, detachable crossbody strap, and brass hardware.',
        price: 6499,
        stock: 16,
        ratingsAverage: 4.6,
        ratingsCount: 48,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/thumbnail.webp",
        publicId: 'seed/fashion-heshe-leather-bag',
      },
      {
        name: 'Zara Tartan Midi A-Line Dress',
        slug: 'zara-tartan-midi-dress',
        description:
          'Tailored tartan plaid midi dress crafted in a soft viscose-blend weave with concealed back zip.',
        price: 3990,
        stock: 4,
        ratingsAverage: 4.3,
        ratingsCount: 37,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/tops/tartan-dress/thumbnail.webp',
        publicId: 'seed/fashion-tartan-dress',
      },
      {
        name: 'Fossil Heritage Brown Leather Watch',
        slug: 'fossil-heritage-brown-leather-watch',
        description:
          '42mm stainless steel case with mineral crystal dial, Japanese quartz movement, and stitched leather strap.',
        price: 11495,
        stock: 15,
        ratingsAverage: 4.5,
        ratingsCount: 59,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp',
        publicId: 'seed/fashion-fossil-leather-watch',
      },
      {
        name: 'Tommy Hilfiger Plaid Casual Shirt',
        slug: 'tommy-hilfiger-plaid-casual-shirt',
        description:
          'Breathable Oxford cotton button-down plaid shirt with tailored silhouette and embroidered chest detail.',
        price: 3499,
        stock: 29,
        ratingsAverage: 4.4,
        ratingsCount: 42,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/thumbnail.webp',
        publicId: 'seed/fashion-tommy-plaid-shirt',
      },
      {
        name: 'Prada Saffiano Structured Handbag',
        slug: 'prada-saffiano-structured-handbag',
        description:
          'Minimalist structured tote in crosshatch-textured finish with dual interior pockets and snap closure.',
        price: 24999,
        stock: 8,
        ratingsAverage: 4.8,
        ratingsCount: 29,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/thumbnail.webp',
        publicId: 'seed/fashion-prada-handbag',
      },
      {
        name: 'Mango Summer Breeze Wrap Dress',
        slug: 'mango-summer-breeze-wrap-dress',
        description:
          'Lightweight breathable summer dress with flattering waist tie and airy short-sleeve cut.',
        price: 2990,
        stock: 33,
        ratingsAverage: 4.2,
        ratingsCount: 31,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/thumbnail.webp',
        publicId: 'seed/fashion-mango-summer-dress',
      },
    ],
  },
  {
    name: 'Footwear',
    slug: 'footwear',
    description: 'High-top sneakers, retro runners, training shoes, and formal heels.',
    products: [
      {
        name: 'Nike Air Jordan 1 Retro High OG',
        slug: 'nike-air-jordan-1-retro-high',
        description:
          'Full-grain leather upper with encapsulated Air-Sole unit in the heel and iconic Chicago-inspired colorway.',
        price: 16995,
        stock: 11,
        ratingsAverage: 4.9,
        ratingsCount: 184,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp',
        publicId: 'seed/footwear-nike-air-jordan-1',
      },
      {
        name: 'Puma Future Rider Play On Trainers',
        slug: 'puma-future-rider-play-on',
        description:
          'Slim Federbein outsole and Rider Foam midsole with nylon, suede, and leather overlays for all-day street comfort.',
        price: 6999,
        stock: 27,
        ratingsAverage: 4.5,
        ratingsCount: 72,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/thumbnail.webp',
        publicId: 'seed/footwear-puma-future-rider',
      },
      {
        name: 'Nike Alpha Huarache Baseball Cleats',
        slug: 'nike-alpha-huarache-cleats',
        description:
          'Lightweight mesh-and-synthetic upper with responsive foam cushioning and high-traction molded studs.',
        price: 8495,
        stock: 18,
        ratingsAverage: 4.4,
        ratingsCount: 38,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/thumbnail.webp',
        publicId: 'seed/footwear-nike-cleats',
      },
      {
        name: 'New Balance 550 Off-White & Crimson',
        slug: 'new-balance-550-off-white-red',
        description:
          'Low-top 1989 court silhouette featuring perforated leather panels, EVA wedge cushioning, and non-marking rubber sole.',
        price: 11999,
        stock: 5,
        ratingsAverage: 4.7,
        ratingsCount: 68,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/thumbnail.webp',
        publicId: 'seed/footwear-nb-550',
      },
      {
        name: 'Adidas Forum Low Classic White-Red',
        slug: 'adidas-forum-low-white-red',
        description:
          '80s B-ball heritage trainer with coated leather upper, cushioned OrthoLite sockliner, and grippy cupsole.',
        price: 9999,
        stock: 21,
        ratingsAverage: 4.6,
        ratingsCount: 54,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/thumbnail.webp',
        publicId: 'seed/footwear-adidas-forum-low',
      },
      {
        name: 'Calvin Klein Sculpted Block Heels',
        slug: 'calvin-klein-sculpted-heels',
        description:
          'Sleek pointed-toe dress pumps with memory-foam footbed and stable 3-inch architectural heel.',
        price: 8999,
        stock: 13,
        ratingsAverage: 4.4,
        ratingsCount: 34,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/thumbnail.webp',
        publicId: 'seed/footwear-ck-heels',
      },
      {
        name: 'Converse Crimson Canvas Low-Top',
        slug: 'converse-crimson-canvas-low',
        description:
          'Classic vulcanized rubber sole and breathable canvas upper with OrthoLite cushioning for everyday wear.',
        price: 4499,
        stock: 36,
        ratingsAverage: 4.5,
        ratingsCount: 89,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/thumbnail.webp',
        publicId: 'seed/footwear-converse-crimson',
      },
      {
        name: 'Aldo Metallic Gold Stiletto Pumps',
        slug: 'aldo-metallic-gold-pumps',
        description:
          'Festive metallic-finish evening heels with padded heel counter and slip-resistant outsole.',
        price: 6499,
        stock: 2,
        ratingsAverage: 4.2,
        ratingsCount: 23,
        sellerEmail: 'luxeapparel@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/thumbnail.webp',
        publicId: 'seed/footwear-aldo-gold-heels',
      },
    ],
  },
  {
    name: 'Home & Kitchen',
    slug: 'home-kitchen',
    description: 'Countertop appliances, cookware, lighting, and modern home essentials.',
    products: [
      {
        name: 'Philips ProBlend 800W Countertop Blender',
        slug: 'philips-problend-800w-blender',
        description:
          'Crushes ice and tough ingredients with 6-star stainless steel blades, 1.5L jar, and 5 speed settings.',
        price: 4999,
        stock: 20,
        ratingsAverage: 4.5,
        ratingsCount: 67,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/thumbnail.webp',
        publicId: 'seed/home-philips-blender',
      },
      {
        name: 'Samsung 23L Solo Microwave Oven',
        slug: 'samsung-23l-solo-microwave',
        description:
          'Ceramic enamel interior with Triple Distribution System, Auto Defrost, and Eco Mode standby.',
        price: 8490,
        stock: 3,
        ratingsAverage: 4.6,
        ratingsCount: 82,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/thumbnail.webp',
        publicId: 'seed/home-samsung-microwave',
      },
      {
        name: 'Philips Viva Hand Blender 650W',
        slug: 'philips-viva-hand-blender',
        description:
          'ProMix triangular blending shaft with anti-splash blade guard and ergonomic one-touch turbo trigger.',
        price: 2799,
        stock: 34,
        ratingsAverage: 4.4,
        ratingsCount: 51,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/kitchen-accessories/hand-blender/thumbnail.webp',
        publicId: 'seed/home-philips-hand-blender',
      },
      {
        name: 'Prestige 2000W Induction Electric Stove',
        slug: 'prestige-2000w-induction-stove',
        description:
          'Micro-crystal glass cooktop with Indian menu presets, automatic voltage regulator, and dual heat sensors.',
        price: 3499,
        stock: 26,
        ratingsAverage: 4.3,
        ratingsCount: 44,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/thumbnail.webp',
        publicId: 'seed/home-prestige-stove',
      },
      {
        name: 'IKEA Hemmings Warm Ambient Table Lamp',
        slug: 'ikea-warm-ambient-table-lamp',
        description:
          'Diffused textile shade and weighted ceramic base engineered to cast cozy warm-white bedside lighting.',
        price: 2199,
        stock: 29,
        ratingsAverage: 4.6,
        ratingsCount: 39,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp',
        publicId: 'seed/home-ikea-table-lamp',
      },
      {
        name: 'Meyer Pre-Seasoned Carbon Steel Wok',
        slug: 'meyer-carbon-steel-wok',
        description:
          '34cm flat-base carbon steel wok built for rapid high-heat searing with riveted stay-cool handle.',
        price: 2499,
        stock: 25,
        ratingsAverage: 4.7,
        ratingsCount: 47,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/kitchen-accessories/carbon-steel-wok/thumbnail.webp',
        publicId: 'seed/home-meyer-wok',
      },
      {
        name: 'Stanley Insulated Stainless Tumbler Cup',
        slug: 'stanley-insulated-tumbler-cup',
        description:
          '18/8 food-grade double-wall vacuum insulated tumbler keeping beverages cold for 11 hours or hot for 7 hours.',
        price: 2999,
        stock: 41,
        ratingsAverage: 4.8,
        ratingsCount: 109,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/kitchen-accessories/black-aluminium-cup/thumbnail.webp',
        publicId: 'seed/home-stanley-tumbler',
      },
      {
        name: 'Joseph Joseph Rotating Spice Rack Set',
        slug: 'joseph-rotating-spice-rack',
        description:
          'Space-saving countertop carousel with 12 airtight glass spice jars and labeled stainless steel caps.',
        price: 1899,
        stock: 18,
        ratingsAverage: 4.4,
        ratingsCount: 33,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/kitchen-accessories/spice-rack/thumbnail.webp',
        publicId: 'seed/home-spice-rack',
      },
    ],
  },
  {
    name: 'Beauty & Personal Care',
    slug: 'beauty-personal-care',
    description: 'Skincare, cosmetics, body care, and luxury fragrances.',
    products: [
      {
        name: 'Essence Lash Princess False Lash Mascara',
        slug: 'essence-lash-princess-mascara',
        description:
          'Cruelty-free volumizing and lengthening mascara with sculpted conic fiber brush for dramatic definition.',
        price: 499,
        stock: 72,
        ratingsAverage: 4.7,
        ratingsCount: 156,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp',
        publicId: 'seed/beauty-essence-mascara',
      },
      {
        name: 'Urban Decay Naked Eyeshadow Palette',
        slug: 'urban-decay-eyeshadow-palette',
        description:
          '12-pan ultra-blendable matte and shimmer neutral eyeshadows with built-in full-size mirror.',
        price: 3499,
        stock: 22,
        ratingsAverage: 4.6,
        ratingsCount: 68,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp',
        publicId: 'seed/beauty-eyeshadow-palette',
      },
      {
        name: 'MAC Ruby Matte Classic Red Lipstick',
        slug: 'mac-ruby-matte-lipstick',
        description:
          'Richly pigmented long-wear matte lipstick delivering intense velvet color without feathering.',
        price: 1950,
        stock: 44,
        ratingsAverage: 4.8,
        ratingsCount: 121,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp',
        publicId: 'seed/beauty-mac-lipstick',
      },
      {
        name: 'Olay Ultra Moisture Shea Butter Body Wash',
        slug: 'olay-ultra-moisture-body-wash',
        description:
          'Formulated with Vitamin B3 Complex and shea butter to lock in 24-hour skin hydration after every shower.',
        price: 699,
        stock: 58,
        ratingsAverage: 4.6,
        ratingsCount: 84,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/thumbnail.webp',
        publicId: 'seed/beauty-olay-body-wash',
      },
      {
        name: 'CeraVe Daily Moisturizing Lotion',
        slug: 'cerave-daily-moisturizing-lotion',
        description:
          'Oil-free, fragrance-free barrier repair lotion with 3 essential ceramides and hyaluronic acid.',
        price: 1299,
        stock: 4,
        ratingsAverage: 4.9,
        ratingsCount: 193,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/thumbnail.webp',
        publicId: 'seed/beauty-cerave-lotion',
      },
      {
        name: 'The Ordinary Botanical Hand Cleanser',
        slug: 'the-ordinary-botanical-hand-cleanser',
        description:
          'pH-balanced gentle foaming cleanser enriched with plant-derived surfactants and soothing leaf extracts.',
        price: 899,
        stock: 39,
        ratingsAverage: 4.5,
        ratingsCount: 47,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/thumbnail.webp',
        publicId: 'seed/beauty-hand-cleanser',
      },
      {
        name: 'Calvin Klein CK One Eau de Toilette',
        slug: 'calvin-klein-ck-one-edt',
        description:
          'Iconic unisex citrus-aromatic fragrance blending bergamot, green tea, jasmine, and clean musk.',
        price: 4299,
        stock: 23,
        ratingsAverage: 4.7,
        ratingsCount: 98,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp',
        publicId: 'seed/beauty-ck-one',
      },
      {
        name: "Dior J'adore Eau de Parfum 100ml",
        slug: 'dior-jadore-eau-de-parfum',
        description:
          'Luminous floral bouquet featuring ylang-ylang, Damascus rose, and jasmine grandiflorum.',
        price: 11900,
        stock: 12,
        ratingsAverage: 4.9,
        ratingsCount: 77,
        sellerEmail: 'homeliving@shopsphere.com',
        imageUrl:
          "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/thumbnail.webp",
        publicId: 'seed/beauty-dior-jadore',
      },
    ],
  },
  {
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    description: 'Smart fitness wearables, court rackets, cricket gear, and match balls.',
    products: [
      {
        name: 'Garmin Forerunner GPS Fitness Smartwatch',
        slug: 'garmin-forerunner-gps-watch',
        description:
          'Built-in GPS, wrist-based heart rate, VO2 max estimation, and 7-day smartwatch battery for runners.',
        price: 24990,
        stock: 15,
        ratingsAverage: 4.8,
        ratingsCount: 88,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/thumbnail.webp',
        publicId: 'seed/sports-garmin-watch',
      },
      {
        name: 'Yonex Astrox Graphite Tennis Racket',
        slug: 'yonex-astrox-tennis-racket',
        description:
          'Isometric graphite frame engineered for explosive power, enlarged sweet spot, and crisp baseline control.',
        price: 5499,
        stock: 18,
        ratingsAverage: 4.6,
        ratingsCount: 43,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/sports-accessories/tennis-racket/thumbnail.webp',
        publicId: 'seed/sports-yonex-racket',
      },
      {
        name: 'Yonex Aerosensa Feather Shuttlecocks',
        slug: 'yonex-aerosensa-shuttlecocks',
        description:
          'Tournament-grade natural goose feather shuttlecocks delivering consistent flight trajectory and speed.',
        price: 1899,
        stock: 50,
        ratingsAverage: 4.7,
        ratingsCount: 64,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/sports-accessories/feather-shuttlecock/thumbnail.webp',
        publicId: 'seed/sports-yonex-shuttlecock',
      },
      {
        name: 'SG Scorer English Willow Cricket Bat',
        slug: 'sg-scorer-cricket-bat',
        description:
          'Hand-selected Grade 2 willow blade with thick edges, Sarawak cane handle, and toe guard.',
        price: 4999,
        stock: 21,
        ratingsAverage: 4.6,
        ratingsCount: 57,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/sports-accessories/cricket-bat/thumbnail.webp',
        publicId: 'seed/sports-sg-cricket-bat',
      },
      {
        name: 'Adidas Al Rihla Pro Match Football',
        slug: 'adidas-al-rihla-match-football',
        description:
          'FIFA Quality Pro thermally bonded seamless Size 5 football with Speedshell textured PU cover.',
        price: 2499,
        stock: 38,
        ratingsAverage: 4.7,
        ratingsCount: 79,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/sports-accessories/football/thumbnail.webp',
        publicId: 'seed/sports-adidas-football',
      },
      {
        name: 'Spalding NBA Official Indoor Basketball',
        slug: 'spalding-nba-basketball',
        description:
          'Size 7 composite leather basketball with deep pebbling and butyl bladder for superior air retention.',
        price: 2199,
        stock: 31,
        ratingsAverage: 4.5,
        ratingsCount: 49,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/sports-accessories/basketball/thumbnail.webp',
        publicId: 'seed/sports-spalding-basketball',
      },
      {
        name: 'Optimum Nutrition Gold Standard Whey 2lb',
        slug: 'optimum-nutrition-whey-2lb',
        description:
          '24g fast-digesting whey protein isolate & concentrate per serving with 5.5g naturally occurring BCAAs.',
        price: 3299,
        stock: 5,
        ratingsAverage: 4.9,
        ratingsCount: 214,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/groceries/protein-powder/thumbnail.webp',
        publicId: 'seed/sports-on-whey-protein',
      },
      {
        name: 'Cosco Pro-Grip Match Volleyball',
        slug: 'cosco-pro-grip-volleyball',
        description:
          '18-panel soft-touch synthetic leather volleyball designed for indoor court and beach play.',
        price: 1199,
        stock: 44,
        ratingsAverage: 4.3,
        ratingsCount: 32,
        sellerEmail: 'techstore@shopsphere.com',
        imageUrl:
          'https://cdn.dummyjson.com/product-images/sports-accessories/volleyball/thumbnail.webp',
        publicId: 'seed/sports-cosco-volleyball',
      },
    ],
  },
];

async function upsertSeller(seller: SellerSeed): Promise<IUserDocument> {
  const existing = await User.findOne({ email: seller.email });

  if (existing) {
    existing.name = seller.name;
    existing.role = 'SELLER';
    existing.isActive = true;
    existing.sellerProfile = {
      storeName: seller.storeName,
      storeDescription: seller.storeDescription,
      gstNumber: seller.gstNumber,
      approvalStatus: 'APPROVED',
    };
    return existing.save();
  }

  return User.create({
    name: seller.name,
    email: seller.email,
    password: seller.password,
    role: 'SELLER',
    isActive: true,
    sellerProfile: {
      storeName: seller.storeName,
      storeDescription: seller.storeDescription,
      gstNumber: seller.gstNumber,
      approvalStatus: 'APPROVED',
    },
  });
}

async function verifyImageUrl(url: string): Promise<{ ok: boolean; status: number }> {
  try {
    let res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) {
      res = await fetch(url, { method: 'GET' });
    }
    return { ok: res.status === 200, status: res.status };
  } catch {
    return { ok: false, status: 0 };
  }
}

async function uploadToCloudinary(
  imageUrl: string,
  publicId: string
): Promise<{ url: string; publicId: string }> {
  const cleanPublicId = publicId.replace(/^seed\//, '');
  const result = await cloudinary.uploader.upload(imageUrl, {
    folder: 'shopsphere/seed',
    public_id: cleanPublicId,
    overwrite: true,
    resource_type: 'image',
  });
  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
}

async function seedDatabase(): Promise<void> {
  const shouldUploadCloudinary = process.argv.includes('--upload-cloudinary');

  if (shouldUploadCloudinary) {
    cloudinary.config({
      cloud_name: env.CLOUDINARY_CLOUD_NAME,
      api_key: env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET,
    });
    console.log('Cloudinary upload mode enabled (--upload-cloudinary).');
  }

  try {
    await mongoose.connect(env.MONGO_URI);
    console.log('Connected to MongoDB.');

    // Verify all product image URLs up front
    const allProducts = CATEGORIES.flatMap((c) => c.products);
    const failedImages: Array<{ name: string; url: string; status: number }> = [];

    await Promise.all(
      allProducts.map(async (prod) => {
        const check = await verifyImageUrl(prod.imageUrl);
        if (!check.ok) {
          failedImages.push({ name: prod.name, url: prod.imageUrl, status: check.status });
        }
      })
    );

    if (failedImages.length > 0) {
      console.warn(`Image verification warnings (${failedImages.length} failed):`);
      console.table(failedImages);
    } else {
      console.log(`Image URL health check passed (${allProducts.length}/${allProducts.length} HTTP 200).`);
    }

    // Upsert approved sellers
    const sellerMap = new Map<string, mongoose.Types.ObjectId>();
    for (const sellerData of SELLERS) {
      const seller = await upsertSeller(sellerData);
      sellerMap.set(sellerData.email, seller._id as mongoose.Types.ObjectId);
    }

    const summaryRows: Array<{
      Category: string;
      Slug: string;
      ProductsSeeded: number;
      LowStockItems: number;
    }> = [];

    let totalProducts = 0;

    for (const catData of CATEGORIES) {
      const category = await Category.findOneAndUpdate(
        { $or: [{ slug: catData.slug }, { name: catData.name }] },
        {
          $set: {
            name: catData.name,
            slug: catData.slug,
            description: catData.description,
            isActive: true,
          },
        },
        { upsert: true, returnDocument: 'after', runValidators: true }
      );

      let catProductCount = 0;
      let lowStockCount = 0;

      for (const prodData of catData.products) {
        const sellerId = sellerMap.get(prodData.sellerEmail);
        if (!sellerId) {
          throw new Error(`Seller not found for email: ${prodData.sellerEmail}`);
        }

        let imageEntry = {
          url: prodData.imageUrl,
          publicId: prodData.publicId,
        };

        if (shouldUploadCloudinary) {
          imageEntry = await uploadToCloudinary(prodData.imageUrl, prodData.publicId);
        }

        await Product.findOneAndUpdate(
          { slug: prodData.slug },
          {
            $set: {
              seller: sellerId,
              category: category._id,
              name: prodData.name,
              slug: prodData.slug,
              description: prodData.description,
              price: prodData.price,
              stock: prodData.stock,
              images: [imageEntry],
              ratingsAverage: prodData.ratingsAverage,
              ratingsCount: prodData.ratingsCount,
              isActive: true,
            },
          },
          { upsert: true, returnDocument: 'after', runValidators: true }
        );

        catProductCount++;
        totalProducts++;
        if (prodData.stock <= 5) {
          lowStockCount++;
        }
      }

      summaryRows.push({
        Category: catData.name,
        Slug: catData.slug,
        ProductsSeeded: catProductCount,
        LowStockItems: lowStockCount,
      });
    }

    console.log('\n--- ShopSphere Seed Summary ---');
    console.table(summaryRows);
    console.log(
      `Totals -> Sellers: ${sellerMap.size} | Categories: ${CATEGORIES.length} | Products: ${totalProducts} | Failed Image URLs: ${failedImages.length}`
    );
  } finally {
    await mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
}

seedDatabase().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
