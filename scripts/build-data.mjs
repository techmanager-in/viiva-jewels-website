import fs from 'fs';
import path from 'path';

const OUT_DIR = 'C:/Users/Deepak/.gemini/antigravity/brain/b570eb37-f08b-44f9-8f73-35a7145688eb/browser_sandbox/outputs';
const DEST_DIR = path.resolve('src/data');
fs.mkdirSync(DEST_DIR, { recursive: true });

function readStep(name) {
  return JSON.parse(fs.readFileSync(path.join(OUT_DIR, name), 'utf8')).value;
}

const s62 = readStep('step_62.json');
const s72 = readStep('step_72.json');
const s181 = readStep('step_181.json');
const s183 = readStep('step_183.json');
const s187 = readStep('step_187.json');
const s193 = readStep('step_193.json');
const s195 = readStep('step_195.json');
const s197 = readStep('step_197.json');
const s226 = readStep('step_226.json');
const s228 = readStep('step_228.json');
const s230 = readStep('step_230.json');
const s234 = readStep('step_234.json');
const s238 = readStep('step_238.json');
const s240 = readStep('step_240.json');
const s242 = readStep('step_242.json');
const s244 = readStep('step_244.json');
const s246 = readStep('step_246.json');
const s248 = readStep('step_248.json');
const s250 = readStep('step_250.json');

// 1. Consolidate products
const productBatches = [
  ...s197.products,
  ...s234.earrings,
  ...s238.rings,
  ...s240.neckwear,
  ...s242.bracelets,
  ...s244.items,
  ...s246.items,
  ...s248.nosepins,
  ...s248.forHim,
  ...s250.dateNight,
  ...s250.newBeginning,
];

const productsMap = new Map();

function inferCategory(p) {
  const t = (p.title + ' ' + (p.tags || []).join(' ')).toLowerCase();
  if (t.includes('mangalsutra')) return 'Mangalsutra';
  if (t.includes('nosepin') || t.includes('nose pin') || t.includes('nose ring')) return 'Nosepins';
  if (t.includes('earring') || t.includes('stud') || t.includes('hoop') || t.includes('dangler') || t.includes('jhumka') || t.includes('drops')) return 'Earrings';
  if (t.includes('bracelet') || t.includes('bangle')) return 'Bracelets & Bangles';
  if (t.includes('pendant')) return 'Pendants';
  if (t.includes('necklace') || t.includes('chain')) return 'Necklaces';
  if (t.includes('ring')) return 'Rings';
  return 'Jewellery';
}

function normalizeProduct(raw) {
  const variants = (raw.variants || []).map((v) => {
    const price = Number(v.price) || 0;
    const compareAt = Number(v.compare_at_price) || price;
    return {
      id: v.id,
      title: v.title,
      price,
      compareAtPrice: compareAt > price ? compareAt : price,
      sku: v.sku || `YOOU-${raw.id}`,
      available: v.available !== false,
    };
  });

  const firstVar = variants[0] || { price: 15000, compareAtPrice: 16000, sku: `YOOU-${raw.id}`, available: true };
  const anyAvailable = variants.some((v) => v.available);
  const tags = raw.tags || [];
  const lowerTags = tags.map((x) => x.toLowerCase());
  const isNew = lowerTags.some((x) => x.includes('new arrival') || x === '9kt' || x.includes('new-arrival'));
  const discountPct = firstVar.compareAtPrice > firstVar.price
    ? Math.round(((firstVar.compareAtPrice - firstVar.price) / firstVar.compareAtPrice) * 100)
    : 0;

  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    vendor: raw.vendor || 'YOOU BY PNG',
    category: inferCategory(raw),
    description: raw.description || 'Crafted in fine gold with contemporary silhouettes designed for everyday brilliance and effortless elegance.',
    images: raw.images || [],
    options: raw.options || [],
    tags,
    variants,
    price: firstVar.price,
    compareAtPrice: firstVar.compareAtPrice,
    available: anyAvailable,
    isNew,
    discountPct,
  };
}

for (const raw of productBatches) {
  if (!raw || !raw.handle) continue;
  const norm = normalizeProduct(raw);
  const existing = productsMap.get(norm.handle);
  if (!existing || norm.variants.length > existing.variants.length || norm.images.length > existing.images.length) {
    productsMap.set(norm.handle, norm);
  }
}

const allProducts = Array.from(productsMap.values());

// 2. Collection handles mapping
const collectionHandlesMap = {
  ...s193.collectionHandlesMap,
  ...s195.collectionHandlesMap,
  homepage_sec1_date_night: s181.handlesInDom.sec1,
  homepage_sec4_sig9kt: s181.handlesInDom.sec4_sig9kt,
  homepage_sec5_gifting: s181.handlesInDom.sec5_gifting,
  homepage_sec7_made_for_yoou: s181.handlesInDom.sec7_madeForYoou,
};

// 3. Collections metadata
const collections = s62.collections.map((c) => ({
  id: c.id,
  handle: c.handle,
  title: c.title,
  description: c.description || '',
  image: c.image || null,
  productsCount: c.products_count,
}));

// 4. Static pages & editorial content
const staticPages = {
  ourStory: s183.ourStory,
  trust: s183.trust,
  contact: s183.contact,
  offerTc: s183.offerTc,
  careersText: s187.careersText,
  careText: s226.careText,
  franchiseText: s226.franchiseText,
  bookApptText: s230.bookApptText,
  diamondText: s234.diamondHeadingsAndP,
  diamondImages: s234.diamondImgSrcs.map((i) => i.src).filter(Boolean).map((u) => (u.startsWith('//') ? 'https:' + u : u)),
  gemstoneText: s193.gemstoneFullSlice,
  gemstoneBirthstones: s234.gemBirthstoneImgs.map((b) => ({
    alt: b.alt,
    src: b.src.startsWith('//') ? 'https:' + b.src : b.src,
  })),
  policies: s230.policies,
  returnPolicyFull: s228.policiesPart1,
  privacyPolicy: s240.privacy || '',
  termsOfService: s240.tos || '',
  refundPolicy: s238.shopifyRefund || '',
  articles: Array.from(
    new Map(
      s187.articles.map((a, idx) => [
        a.text.slice(0, 45),
        {
          url: s72.articles[Math.floor(idx / 2)] || '',
          slug: (s72.articles[Math.floor(idx / 2)] || '').split('/').pop() || `article-${idx}`,
          img: a.img.startsWith('//') ? 'https:' + a.img : a.img,
          rawText: a.text,
        },
      ])
    ).values()
  ),
  storeSlugs: s72.pages.filter((p) => p.includes('yoou-by-png') || p.includes('litestyle-by-png')),
};

fs.writeFileSync(path.join(DEST_DIR, 'products.json'), JSON.stringify(allProducts, null, 2));
fs.writeFileSync(path.join(DEST_DIR, 'collections.json'), JSON.stringify({ collections, collectionHandlesMap }, null, 2));
fs.writeFileSync(path.join(DEST_DIR, 'staticPages.json'), JSON.stringify(staticPages, null, 2));

console.log(`Consolidated ${allProducts.length} unique products, ${collections.length} collections, ${Object.keys(collectionHandlesMap).length} handle maps.`);
