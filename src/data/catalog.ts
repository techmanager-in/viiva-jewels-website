import productsData from './products.json';
import collectionsBundle from './collections.json';
import staticPagesData from './staticPages.json';

export interface ProductVariant {
  id: number;
  title: string;
  price: number;
  compareAtPrice: number;
  sku: string;
  available: boolean;
}

export interface ProductOption {
  name: string;
  position: number;
  values: string[];
}

export interface Product {
  id: number;
  handle: string;
  title: string;
  vendor: string;
  category: string;
  description: string;
  images: string[];
  options: ProductOption[];
  tags: string[];
  variants: ProductVariant[];
  price: number;
  compareAtPrice: number;
  available: boolean;
  isNew: boolean;
  discountPct: number;
}

export interface Collection {
  id: number;
  handle: string;
  title: string;
  description: string;
  image: string | null;
  productsCount: number;
}

export interface StoreLocation {
  slug: string;
  name: string;
  city: 'Pune' | 'Mumbai' | 'Goa' | 'Maharashtra';
  area: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
}

export const ALL_PRODUCTS: Product[] = (productsData as Product[]).map((p) => ({
  ...p,
  vendor: 'VIIVA JEWELS',
}));
export const ALL_COLLECTIONS: Collection[] = (collectionsBundle.collections as Collection[]).map((c) => ({
  ...c,
  title: c.title.replace(/YOOU/gi, 'Viiva').replace(/Yoou/g, 'Viiva'),
}));
export const COLLECTION_HANDLES_MAP: Record<string, string[]> = collectionsBundle.collectionHandlesMap as Record<string, string[]>;
export const STATIC_PAGES = staticPagesData;

export const PRODUCTS_BY_HANDLE = new Map<string, Product>(
  ALL_PRODUCTS.map((p) => [p.handle, p])
);

export const HOMEPAGE_ASSETS = {
  logos: {
    pngPill: '/viiva-logo.jpg',
    header: '/viiva-logo.jpg',
    footer: '/viiva-logo.jpg',
    org: '/viiva-logo.jpg',
  },
  hero: {
    slide1Desktop: 'https://yooubypng.com/cdn/shop/files/1__New_website_Desktop_banner-10.jpg?v=1796129499&width=3840',
    slide1Mobile: 'https://yooubypng.com/cdn/shop/files/1__New_website-Mobile_banner-11.jpg?v=1796129610&width=1500',
    slide1Link: '/collections/all-jewellery',
    slide2VideoDesktop: 'https://yooubypng.com/cdn/shop/videos/c/vp/ad433af329ac4452bb6c3f2aba325aaf/ad433af329ac4452bb6c3f2aba325aaf.HD-720p-2.1Mbps-93060929.mp4?v=0',
    slide2PosterDesktop: 'https://yooubypng.com/cdn/shop/files/preview_images/ad433af329ac4452bb6c3f2aba325aaf.thumbnail.0000000000_1600x.jpg?v=1788166557',
    slide2VideoMobile: 'https://yooubypng.com/cdn/shop/videos/c/vp/54e5bec5c700469cabc3a03fab415f83/54e5bec5c700469cabc3a03fab415f83.HD-1080p-3.3Mbps-93061008.mp4?v=0',
    slide2PosterMobile: 'https://yooubypng.com/cdn/shop/files/preview_images/54e5bec5c700469cabc3a03fab415f83.thumbnail.0000000000_1600x.jpg?v=1788166617',
  },
  occasionTabs: [
    {
      label: 'Date night',
      handle: 'main-homepage-date-night',
      image: 'https://yooubypng.com/cdn/shop/files/1__1-_DATE_NIGHT.png?v=1785585560&width=280',
    },
    {
      label: 'Office Wear',
      handle: 'main-homepage-office-wear',
      image: 'https://yooubypng.com/cdn/shop/files/1__2-_OFFICE_WEAR.png?v=1785585580&width=280',
    },
    {
      label: 'Daily Wear',
      handle: 'main-homepage-daily-wear',
      image: 'https://yooubypng.com/cdn/shop/files/1__3-_DAILY_WEAR.png?v=1785585597&width=280',
    },
    {
      label: 'Party Wear',
      handle: 'main-homepage-party-wear',
      image: 'https://yooubypng.com/cdn/shop/files/1__4_-_PARTY_WEAR.png?v=1785585622&width=280',
    },
    {
      label: 'Brunch',
      handle: 'main-homepage-brunch',
      image: 'https://yooubypng.com/cdn/shop/files/1__5_-_KITTY_PARTY.png?v=1785585637&width=280',
    },
  ],
  shopByCategory: [
    {
      label: 'Necklaces',
      handle: 'shop-by-category-necklaces',
      image: 'https://yooubypng.com/cdn/shop/files/1__4-_NECKLACES.png?v=1785586166&width=1200',
    },
    {
      label: 'Bracelets',
      handle: 'shop-by-category-bracelets',
      image: 'https://yooubypng.com/cdn/shop/files/1__3-_BRACELETS.png?v=1785586131&width=1200',
    },
    {
      label: 'Earrings',
      handle: 'shop-by-category-earrings',
      image: 'https://yooubypng.com/cdn/shop/files/1__2-_EARRINGS.png?v=1785586102&width=1200',
    },
    {
      label: 'Pendant',
      handle: 'shop-by-category-pendant',
      image: 'https://yooubypng.com/cdn/shop/files/1__5-_Pendant.png?v=1785586182&width=1200',
    },
    {
      label: 'Rings',
      handle: 'shop-by-category-rings',
      image: 'https://yooubypng.com/cdn/shop/files/1__1-_RINGS.png?v=1785586051&width=1200',
    },
    {
      label: 'Mangalsutra',
      handle: 'shop-by-category-mangalsutra',
      image: 'https://yooubypng.com/cdn/shop/files/27379d1c-2ca2-4e08-9da3-a7d9a998c868.png?v=1785757518&width=1200',
    },
  ],
  giftingBanner: 'https://yooubypng.com/cdn/shop/files/1644623e-4b80-4b7d-bd51-44ad873f8240.png?v=1785837604&width=700',
  giftingTabs: [
    {
      label: 'New Beginning',
      handle: 'new-beginning-jewellery-gifting',
      image: 'https://yooubypng.com/cdn/shop/files/1__1-_FESTIVE-JEWELLERY.png?v=1785743899&width=280',
    },
    {
      label: 'Anniversary',
      handle: 'anniversary-jewellery-gifting',
      image: 'https://yooubypng.com/cdn/shop/files/1__2-_ANNIVERSARY.png?v=1785586325&width=280',
    },
    {
      label: 'Birthday',
      handle: 'birthday-jewellery-gifting',
      image: 'https://yooubypng.com/cdn/shop/files/1__3-_BIRTHDAY.png?v=1785586401&width=280',
    },
    {
      label: 'For Her',
      handle: 'jewellery-for-her',
      image: 'https://yooubypng.com/cdn/shop/files/1__5-_for_her.png?v=1785586376&width=280',
    },
    {
      label: 'For Him',
      handle: 'jewellery-for-him',
      image: 'https://yooubypng.com/cdn/shop/files/1__6-_for_him.png?v=1785586354&width=280',
    },
    {
      label: 'First Salary',
      handle: 'first-salary-jewellery-gifting',
      image: 'https://yooubypng.com/cdn/shop/files/1__4-_First_Salary.png?v=1785586427&width=280',
    },
  ],
  shopByPrice: [
    {
      label: 'UNDER 20K',
      handle: 'jewellery-under-20k',
      image: 'https://yooubypng.com/cdn/shop/files/1__1-_UNDER-_20K.png?v=1785586907&width=1200',
    },
    {
      label: 'UNDER 40K',
      handle: 'jewellery-under-40k',
      image: 'https://yooubypng.com/cdn/shop/files/1__2-_UNDER-_40K.png?v=1785586980&width=1200',
    },
    {
      label: 'UNDER 60K',
      handle: 'jewellery-under-60k',
      image: 'https://yooubypng.com/cdn/shop/files/1__3-_UNDER-_60K.png?v=1785587007&width=1200',
    },
    {
      label: 'UNDER 1L',
      handle: 'jewellery-under-1l',
      image: 'https://yooubypng.com/cdn/shop/files/1__4-_UNDER-_1L.png?v=1785587037&width=1200',
    },
  ],
  curatedCollections: [
    {
      title: 'The 9 to 5 Collection',
      handle: 'office-wear-jewellery-collections',
      image: 'https://yooubypng.com/cdn/shop/files/1__1-_9_TO_5_THE_Collection.png?v=1785587338&width=900',
    },
    {
      title: 'The Glam Collection',
      handle: 'party-glam-collections',
      image: 'https://yooubypng.com/cdn/shop/files/1__2-_Glam_THE_Collection.png?v=1785587355&width=900',
    },
    {
      title: 'The Everyday Collection',
      handle: 'everyday-collections',
      image: 'https://yooubypng.com/cdn/shop/files/1__3-_Everyday_The_Collection.png?v=1785587371&width=900',
    },
    {
      title: 'The Luxe Collection',
      handle: 'festive-luxe-collections',
      image: 'https://yooubypng.com/cdn/shop/files/1__4-_The-_Luxe_Collection.png?v=1785587411&width=900',
    },
  ],
  styledInYoouReels: [
    {
      id: 1,
      video: 'https://yooubypng.com/cdn/shop/videos/c/vp/e31c2e5cf94e49c6aaff31782eef710d/e31c2e5cf94e49c6aaff31782eef710d.HD-720p-4.5Mbps-90332533.mp4?v=0',
      poster: 'https://yooubypng.com/cdn/shop/files/preview_images/e31c2e5cf94e49c6aaff31782eef710d.thumbnail.0000000000_800x.jpg?v=1785412524',
      productHandle: 'adira-duo-diamond-gold-casual-ring-for-women',
    },
    {
      id: 2,
      video: 'https://yooubypng.com/cdn/shop/videos/c/vp/5ff3699aec444ad5be60b757408942ce/5ff3699aec444ad5be60b757408942ce.HD-720p-4.5Mbps-90332534.mp4?v=0',
      poster: 'https://yooubypng.com/cdn/shop/files/preview_images/5ff3699aec444ad5be60b757408942ce.thumbnail.0000000000_800x.jpg?v=1785412567',
      productHandle: 'crystal-stream-diamond-gold-stud-earrings-for-women',
    },
    {
      id: 3,
      video: 'https://yooubypng.com/cdn/shop/videos/c/vp/8fae993353dd4793a294dc24b938d7ea/8fae993353dd4793a294dc24b938d7ea.HD-720p-4.5Mbps-90609149.mp4?v=0',
      poster: 'https://yooubypng.com/cdn/shop/files/preview_images/8fae993353dd4793a294dc24b938d7ea.thumbnail.0000000000_800x.jpg?v=1785744490',
      productHandle: 'cherished-bond-9kt-gold-mangalsutra',
    },
    {
      id: 4,
      video: 'https://yooubypng.com/cdn/shop/videos/c/vp/a47e22c14c9841f4b81335c8b4111b6e/a47e22c14c9841f4b81335c8b4111b6e.HD-720p-4.5Mbps-90332535.mp4?v=0',
      poster: 'https://yooubypng.com/cdn/shop/files/preview_images/a47e22c14c9841f4b81335c8b4111b6e.thumbnail.0000000000_800x.jpg?v=1785412566',
      productHandle: 'bloom-glow-diamond-gold-flexible-bracelet-for-women',
    },
  ],
  usp: {
    bg: 'https://yooubypng.com/cdn/shop/files/Frame_2147223556_ef3cade1-d3fd-4136-a652-25c447d53614.png?v=1783405951&width=2400',
    items: [
      {
        label: '14 Day Easy Returns',
        icon: 'https://yooubypng.com/cdn/shop/files/1-_14_Day_Easy-Returns.png?v=1785824195&width=200',
        href: '/pages/trust#returns',
      },
      {
        label: 'Lifetime Exchange',
        icon: 'https://yooubypng.com/cdn/shop/files/1-_Lifetime_Exchange.png?v=1785824264&width=200',
        href: '/pages/trust#lifetime-exchange',
      },
      {
        label: 'Free Shipping',
        icon: 'https://yooubypng.com/cdn/shop/files/1-_Free_Shipping.png?v=1785824054&width=200',
        href: '/pages/trust#free-shipping',
      },
      {
        label: '100% Certified',
        icon: 'https://yooubypng.com/cdn/shop/files/1-_100_Certified.png?v=1785824150&width=200',
        href: '/pages/trust#certifications',
      },
    ],
  },
  newsletterImage: '/viiva-logo.jpg',
};

export const METAL_RATES = [
  { metal: '24K Gold', rate: '₹12387' },
  { metal: '22K Gold', rate: '₹11465' },
  { metal: '18K Gold', rate: '₹9695' },
  { metal: '14K Gold', rate: '₹7415' },
  { metal: '9K Gold', rate: '₹4798' },
  { metal: 'Platinum', rate: '₹5960' },
  { metal: 'Silver', rate: '₹148' },
];

export const HEADER_NAV = [
  { label: 'All Jewellery', href: '/collections/all-jewellery', children: [] },
  {
    label: 'Earrings',
    href: '/collections/earrings',
    children: [
      { label: 'All Earrings', href: '/collections/earrings' },
      { label: 'Studs', href: '/collections/studs' },
      { label: 'Hoops & Huggies', href: '/collections/hoops' },
      { label: 'Drops & Danglers', href: '/collections/drops-danglers-earrings' },
      { label: 'Jhumkas', href: '/collections/jhumkas' },
      { label: 'Suidhaga', href: '/collections/suidhaga' },
    ],
  },
  {
    label: 'Rings',
    href: '/collections/rings',
    children: [
      { label: 'All Rings', href: '/collections/rings' },
      { label: 'Daily Wear Rings', href: '/collections/daily-wear-rings' },
      { label: 'Fashion Rings', href: '/collections/fashion-rings' },
      { label: 'Band Rings', href: '/collections/band-rings' },
      { label: 'Heart Rings', href: '/collections/heart-rings' },
      { label: 'Eternity Rings', href: '/collections/eternity-rings' },
      { label: "Men's Rings", href: '/collections/mens-rings' },
    ],
  },
  {
    label: 'Neckwear',
    href: '/collections/neckwear',
    children: [
      { label: 'All Neckwear', href: '/collections/neckwear' },
      { label: 'Mangalsutra', href: '/collections/mangalsutra' },
      { label: 'Pendants', href: '/collections/pendants' },
      { label: 'Necklaces', href: '/collections/necklace' },
      { label: 'Pendant Sets', href: '/collections/pendant-sets' },
      { label: 'Gold Chains', href: '/collections/gold-chains' },
    ],
  },
  {
    label: 'Bracelets',
    href: '/collections/bracelets-and-bangles',
    children: [
      { label: 'All Bracelets & Bangles', href: '/collections/bracelets-and-bangles' },
      { label: 'Flexible Bracelets', href: '/collections/flexible-bracelets' },
      { label: 'Oval Bracelets', href: '/collections/oval-bracelets' },
      { label: 'Bangles', href: '/collections/bangles' },
      { label: "Men's Bracelets", href: '/collections/bracelets-mens' },
      { label: 'Kids Bracelets', href: '/collections/kids-bracelets' },
    ],
  },
  { label: 'Nosepins', href: '/collections/nosepins', children: [] },
  { label: '9KT Collections', href: '/collections/9kt-gold-jewellery', children: [] },
];

export const STORES: StoreLocation[] = [
  {
    slug: 'yoou-by-png-pune-jm-road',
    name: 'Viiva Jewels – Pune, JM Road',
    city: 'Pune',
    area: 'Jangli Maharaj Road',
    address: 'Ground Floor, JM Road, Shivajinagar, Pune, Maharashtra 411004',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=JM+Road+Pune',
  },
  {
    slug: 'yoou-by-png-pune-viman-nagar',
    name: 'Viiva Jewels – Pune, Viman Nagar',
    city: 'Pune',
    area: 'Viman Nagar',
    address: 'Phoenix Marketcity / Viman Nagar Main Road, Pune, Maharashtra 411014',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Viman+Nagar+Pune',
  },
  {
    slug: 'yoou-by-png-pimpri-chinchwad-wakad',
    name: 'Viiva Jewels – Pimpri Chinchwad, Wakad',
    city: 'Pune',
    area: 'Wakad',
    address: 'Millennium Mall / Wakad High Street, Pimpri-Chinchwad, Pune, Maharashtra 411057',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Wakad+Pune',
  },
  {
    slug: 'litestyle-by-png-pune-nyati-enthral-mall-kharadi',
    name: 'Viiva Jewels – Pune, Nyati Enthral Mall Kharadi',
    city: 'Pune',
    area: 'Kharadi',
    address: 'Nyati Enthral Mall, Kharadi Bypass Road, Pune, Maharashtra 411014',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Nyati+Enthral+Mall+Kharadi+Pune',
  },
  {
    slug: 'yoou-by-png-aundh-pune',
    name: 'Viiva Jewels – Aundh, Pune',
    city: 'Pune',
    area: 'Aundh',
    address: 'ITI Road, Near Parihar Chowk, Aundh, Pune, Maharashtra 411007',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Aundh+Pune',
  },
  {
    slug: 'yoou-by-png-hadapsar-amanora-mall',
    name: 'Viiva Jewels – Hadapsar, Amanora Mall',
    city: 'Pune',
    area: 'Hadapsar',
    address: 'Amanora Mall, Hadapsar-Kharadi Bypass, Pune, Maharashtra 411028',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Amanora+Mall+Hadapsar+Pune',
  },
  {
    slug: 'yoou-by-png-navi-mumbai-kharghar',
    name: 'Viiva Jewels – Navi Mumbai, Kharghar',
    city: 'Mumbai',
    area: 'Kharghar, Navi Mumbai',
    address: 'Sector 7, Station Road, Kharghar, Navi Mumbai, Maharashtra 410210',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Kharghar+Navi+Mumbai',
  },
  {
    slug: 'yoou-by-png-navi-mumbai-vashi',
    name: 'Viiva Jewels – Navi Mumbai, Vashi',
    city: 'Mumbai',
    area: 'Vashi, Navi Mumbai',
    address: 'Inorbit Mall / Sector 17, Vashi, Navi Mumbai, Maharashtra 400703',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Vashi+Navi+Mumbai',
  },
  {
    slug: 'yoou-by-png-mumbai-ghatkopar-east',
    name: 'Viiva Jewels – Mumbai, Ghatkopar East',
    city: 'Mumbai',
    area: 'Ghatkopar East',
    address: 'MG Road, Near Railway Station, Ghatkopar East, Mumbai, Maharashtra 400077',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Ghatkopar+East+Mumbai',
  },
  {
    slug: 'yoou-by-png-mumbai-mulund',
    name: 'Viiva Jewels – Mumbai, Mulund',
    city: 'Mumbai',
    area: 'Mulund West',
    address: 'LBS Marg, Mulund West, Mumbai, Maharashtra 400080',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Mulund+Mumbai',
  },
  {
    slug: 'yoou-by-png-goa-porvorim',
    name: 'Viiva Jewels – Goa, Porvorim',
    city: 'Goa',
    area: 'Porvorim',
    address: 'Mall de Goa / Chogm Road, Alto Porvorim, Goa 403521',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Porvorim+Goa',
  },
  {
    slug: 'yoou-by-png-kolhapur-railway-station',
    name: 'Viiva Jewels – Kolhapur, Railway Station',
    city: 'Maharashtra',
    area: 'Kolhapur',
    address: 'Station Road, Shahupuri, Kolhapur, Maharashtra 416001',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Station+Road+Kolhapur',
  },
  {
    slug: 'yoou-by-png-nashik-canada-corner',
    name: 'Viiva Jewels – Nashik, Canada Corner',
    city: 'Maharashtra',
    area: 'Canada Corner, Nashik',
    address: 'Sharanpur Road, Canada Corner, Nashik, Maharashtra 422005',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Canada+Corner+Nashik',
  },
  {
    slug: 'yoou-by-png-chhatrapati-sambhaji-nagar-prozone-mall',
    name: 'Viiva Jewels – Chhatrapati Sambhaji Nagar, Prozone Mall',
    city: 'Maharashtra',
    area: 'Chikalthana MIDC',
    address: 'Prozone Mall, API Road, Chikalthana MIDC, Chhatrapati Sambhaji Nagar, Maharashtra 431006',
    phone: '1800 233 5005',
    hours: 'Monday – Sunday, 10:30 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Prozone+Mall+Chhatrapati+Sambhaji+Nagar',
  },
];

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

export function formatINRDecimal(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function getProductsForCollection(handle: string): Product[] {
  if (!handle || handle === 'all-jewellery' || handle === 'frontpage' || handle === 'yoou' || handle === 'yoou-rts-products') {
    return ALL_PRODUCTS;
  }

  // 1. Direct handle map hits
  const mappedHandles = COLLECTION_HANDLES_MAP[handle] || [];
  const picked: Product[] = [];
  const seen = new Set<string>();

  for (const h of mappedHandles) {
    const p = PRODUCTS_BY_HANDLE.get(h);
    if (p && !seen.has(p.handle)) {
      picked.push(p);
      seen.add(p.handle);
    }
  }

  // 2. Tag / category / price inference so every collection is generously populated
  const hLower = handle.toLowerCase();
  for (const p of ALL_PRODUCTS) {
    if (seen.has(p.handle)) continue;
    const tags = p.tags.map((t) => t.toLowerCase());
    const title = p.title.toLowerCase();

    let match = false;
    if (hLower.includes('9kt') && (tags.includes('9kt') || title.includes('9kt'))) match = true;
    else if ((hLower === 'earrings' || hLower === 'shop-by-category-earrings') && p.category === 'Earrings') match = true;
    else if (hLower === 'studs' || hLower === 'stud-earrings') match = title.includes('stud') || tags.includes('studs');
    else if (hLower === 'hoops' || hLower === 'hoops-huggies-earrings') match = title.includes('hoop') || tags.some((t) => t.includes('hoops'));
    else if (hLower === 'drops' || hLower === 'drops-danglers-earrings' || hLower === 'danglers') match = title.includes('drop') || title.includes('dangler');
    else if (hLower === 'jhumkas') match = title.includes('jhumka') || p.category === 'Earrings';
    else if (hLower === 'suidhaga') match = title.includes('suidhaga') || title.includes('dangler');
    else if (hLower === 'chandboli') match = p.category === 'Earrings';
    else if ((hLower === 'rings' || hLower === 'shop-by-category-rings') && p.category === 'Rings') match = true;
    else if (hLower === 'band-rings') match = title.includes('band') || tags.includes('band');
    else if (hLower === 'daily-wear-rings') match = p.category === 'Rings' && tags.includes('daily wear');
    else if (hLower === 'fashion-rings') match = p.category === 'Rings' && (tags.includes('fashion') || title.includes('fashion'));
    else if (hLower === 'heart-rings') match = p.category === 'Rings' && title.includes('heart');
    else if (hLower === 'eternity-rings' || hLower === 'engagement-rings' || hLower === 'pearl-rings') match = p.category === 'Rings';
    else if (hLower === 'mens-rings') match = p.category === 'Rings' && (tags.includes("men's") || tags.includes('for him'));
    else if (hLower === 'neckwear') match = p.category === 'Mangalsutra' || p.category === 'Pendants' || p.category === 'Necklaces';
    else if (hLower.includes('mangalsutra') || hLower === 'tanmaniya-mangalsutras' || hLower === 'modern-mangalsutras' || hLower === 'lariat-mangalsutras' || hLower === 'multi-layered-mangalsutras' || hLower === 'bracelets-mangalsutras') match = p.category === 'Mangalsutra';
    else if (hLower.includes('pendant')) match = p.category === 'Pendants' || title.includes('pendant');
    else if (hLower.includes('necklace') || hLower.includes('chain')) match = p.category === 'Necklaces' || p.category === 'Pendants';
    else if (hLower.includes('bracelet') || hLower === 'bangles' || hLower === 'oval-bracelets' || hLower === 'flexible-bracelets' || hLower === 'charm-bracelets' || hLower === 'kids-bracelets') match = p.category === 'Bracelets & Bangles';
    else if (hLower.includes('nose')) match = p.category === 'Nosepins';
    else if (hLower.includes('under-20k')) match = p.price <= 20000;
    else if (hLower.includes('under-40k')) match = p.price <= 40000;
    else if (hLower.includes('under-60k')) match = p.price <= 60000;
    else if (hLower.includes('under-1l')) match = p.price <= 100000;
    else if (hLower.includes('date-night')) match = tags.includes('date night');
    else if (hLower.includes('office-wear')) match = tags.includes('office wear');
    else if (hLower.includes('daily-wear') || hLower === 'everyday-collections') match = tags.includes('daily wear');
    else if (hLower.includes('party-wear') || hLower === 'party-glam-collections') match = tags.includes('party wear');
    else if (hLower.includes('brunch')) match = tags.includes('brunch') || tags.includes('bruch');
    else if (hLower.includes('anniversary')) match = tags.includes('anniversary');
    else if (hLower.includes('birthday')) match = tags.includes('birthday');
    else if (hLower.includes('first-salary')) match = tags.includes('first salary');
    else if (hLower.includes('new-beginning')) match = tags.includes('new beginnings');
    else if (hLower.includes('for-him') || hLower === 'men-jewellery') match = tags.includes('for him') || tags.includes("men's");
    else if (hLower.includes('for-her') || hLower === 'womens-jewellery') match = tags.includes('for her') || tags.includes('for women');
    else if (hLower === 'diamond-jewellery' || hLower === 'diamond-earrings') match = tags.includes('diamond');
    else if (hLower === 'made-for-yoou' || hLower === 'our-picks' || hLower === 'best-sellers' || hLower === 'trending') match = tags.includes('made for yoou') || p.isNew;
    else if (hLower.includes('festive') || hLower === 'offers' || hLower === 'younique-offer' || hLower === 'new-arrivals') match = p.discountPct > 0 || tags.includes('festive offer_2026');

    if (match) {
      picked.push(p);
      seen.add(p.handle);
    }
  }

  // Fallback so no collection page is ever empty
  if (picked.length === 0) {
    return ALL_PRODUCTS.slice(0, 16);
  }
  return picked;
}

export function computeProductDetails(product: Product, variant: ProductVariant) {
  const purity = variant.title.split('/')[0]?.trim() || '14KT Yellow Gold';
  const stoneOpt = variant.title.includes('FG-') || variant.title.includes('GH-')
    ? variant.title.split('/').find((s) => s.includes('GH') || s.includes('FG'))?.trim() || 'GH-SI'
    : product.tags.some((t) => t.toLowerCase() === 'diamond')
      ? 'GH-SI'
      : null;

  // Deterministic weight & diamond specs from product id + price
  const seed = (product.id % 100) / 100;
  const netWeight = Number((1.15 + (variant.price / 28000) * 1.15 + seed * 0.6).toFixed(2));
  const grossWeight = Number((netWeight + (product.category === 'Mangalsutra' ? 0.85 : 0.04)).toFixed(2));
  const diamondCount = stoneOpt ? Math.max(4, Math.round(6 + seed * 18)) : 0;
  const diamondCarat = stoneOpt ? Number((0.04 + (variant.price / 90000) * 0.16).toFixed(2)) : 0;

  const tax = Math.round(variant.price * 0.03 / 1.03);
  const preTax = variant.price - tax;
  const makingDiscounted = Math.round(preTax * 0.18);
  const makingOriginal = Math.round(makingDiscounted / 0.9);
  const diamondPrice = stoneOpt ? Math.round(preTax * 0.34) : 0;
  const metalPrice = Math.max(1200, preTax - makingDiscounted - diamondPrice);

  return {
    purity,
    stone: stoneOpt,
    netWeight,
    grossWeight,
    diamondCount,
    diamondCarat,
    breakup: {
      metalPrice,
      diamondPrice,
      makingOriginal,
      makingDiscounted,
      tax,
      originalTotal: variant.compareAtPrice,
      netTotal: variant.price,
    },
  };
}
