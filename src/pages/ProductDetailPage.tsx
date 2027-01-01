import React, { useState, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Heart,
  Share2,
  TrendingUp,
  Truck,
  Tag,
  ChevronDown,
  RotateCcw,
  ShieldCheck,
  Repeat,
  X,
} from 'lucide-react';
import {
  PRODUCTS_BY_HANDLE,
  ALL_PRODUCTS,
  computeProductDetails,
  formatINR,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductSlider } from '../components/ProductSlider';
import { NewsletterSection } from '../components/NewsletterSection';

export const ProductDetailPage: React.FC = () => {
  const { handle = '' } = useParams();
  const product = PRODUCTS_BY_HANDLE.get(handle) || ALL_PRODUCTS[0];

  const {
    addToCart,
    isWishlisted,
    toggleWishlist,
    recentlyViewed,
    addRecentlyViewed,
  } = useStore();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [breakupOpen, setBreakupOpen] = useState(true);
  const [descOpen, setDescOpen] = useState(true);
  const [shipOpen, setShipOpen] = useState(false);
  const [priceHistoryOpen, setPriceHistoryOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    const defaults: Record<string, string> = {};
    product.options.forEach((opt) => {
      defaults[opt.name] = opt.values[0] || '';
    });
    setSelectedOptions(defaults);
    addRecentlyViewed(product.handle);
    window.scrollTo(0, 0);
  }, [product.handle]);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectedVariant = useMemo(() => {
    const chosenTitleParts = product.options.map((o) => selectedOptions[o.name] || o.values[0]);
    const exactMatch = product.variants.find((v) =>
      chosenTitleParts.every((part) => v.title.includes(part))
    );
    if (exactMatch) return exactMatch;

    const base = product.variants[0];
    if (!base) {
      return {
        id: product.id,
        title: chosenTitleParts.join(' / ') || 'Standard',
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        sku: `VIIVA-${product.id}`,
        available: product.available,
      };
    }

    let multiplier = 1;
    const purityVal = selectedOptions['Metal Purity'] || '';
    if (purityVal.includes('18KT') && !base.title.includes('18KT')) multiplier *= 1.16;
    if (purityVal.includes('14KT') && base.title.includes('18KT')) multiplier *= 0.86;
    const stoneVal = selectedOptions['Stone'] || '';
    if (stoneVal === 'FG-VS' && !base.title.includes('FG-VS')) multiplier *= 1.04;
    if (stoneVal === 'FG-VVS' && !base.title.includes('FG-VVS')) multiplier *= 1.14;

    return {
      ...base,
      id: base.id + Math.round(multiplier * 100),
      title: chosenTitleParts.join(' / '),
      price: Math.round(base.price * multiplier),
      compareAtPrice: Math.round(base.compareAtPrice * multiplier),
    };
  }, [product, selectedOptions]);

  const details = useMemo(
    () => computeProductDetails(product, selectedVariant),
    [product, selectedVariant]
  );

  const wished = isWishlisted(product.handle);
  const galleryImages = product.images.length > 0 ? product.images : [''];

  const similarProducts = useMemo(
    () =>
      ALL_PRODUCTS.filter(
        (p) => p.handle !== product.handle && p.category === product.category
      ).slice(0, 10),
    [product]
  );

  const lastViewedProducts = useMemo(
    () =>
      recentlyViewed
        .filter((h) => h !== product.handle)
        .map((h) => PRODUCTS_BY_HANDLE.get(h))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [recentlyViewed, product.handle]
  );

  return (
    <main className="bg-[#FAF6EC] min-h-screen">
      <div className="page-container pt-6 pb-12">
        {/* Breadcrumb */}
        <div className="text-[12.5px] text-[#8E8477] mb-6 flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-[#5C4310]">Home</Link>
          <span>&gt;</span>
          <Link to={`/collections/${product.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="hover:text-[#5C4310]">
            {product.category}
          </Link>
          <span>&gt;</span>
          <span className="text-[#5C4310] truncate">{product.title}</span>
        </div>

        {/* Main 2-Column PDP Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* Left: Vertical Thumbnails + Main Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible no-scrollbar shrink-0">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-xl overflow-hidden border-2 shrink-0 bg-white cursor-pointer ${
                    idx === selectedImageIdx ? 'border-[#A67B1E]' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.title} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div className="relative flex-1 aspect-square rounded-[24px] overflow-hidden bg-white shadow-sm border border-[#EFE4C8]">
              {galleryImages[selectedImageIdx] && (
                <img
                  src={galleryImages[selectedImageIdx]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => toggleWishlist(product.handle)}
                aria-label="Toggle wishlist"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 shadow-md flex items-center justify-center cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${wished ? 'fill-[#A67B1E] text-[#A67B1E]' : 'text-[#5C4310]'}`}
                />
              </button>
            </div>
          </div>

          {/* Right: Info, Variant Pickers, Add to Cart, Details */}
          <div className="lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[13.5px] font-medium text-[#A67B1E] mb-1">
                  {product.category}
                </p>
                <h1 className="text-[24px] md:text-[28px] leading-snug text-[#1C1814] font-normal">
                  {product.title}
                </h1>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(window.location.href)}
                  title="Copy link"
                  className="w-9 h-9 rounded-full bg-white border border-[#E2BC63] text-[#A67B1E] flex items-center justify-center hover:bg-[#F4EAD2] cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Price & Price History */}
            <div className="mt-4 flex items-center flex-wrap gap-3">
              <span className="text-[26px] md:text-[30px] font-normal text-[#1C1814]">
                {formatINR(selectedVariant.price)}
              </span>
              {selectedVariant.compareAtPrice > selectedVariant.price && (
                <span className="text-[16px] text-[#8E8477] line-through">
                  {formatINR(selectedVariant.compareAtPrice)}
                </span>
              )}
              <button
                type="button"
                onClick={() => setPriceHistoryOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#A67B1E]/50 bg-white text-[12px] text-[#5C4310] hover:bg-[#F4EAD2] cursor-pointer"
              >
                <TrendingUp className="w-3.5 h-3.5 text-[#A67B1E]" /> Price History
              </button>
            </div>
            <p className="text-[11.5px] text-[#8E8477] mt-0.5">(Inclusive of all taxes)</p>

            {/* Dispatch & Promo Lines */}
            <div className="mt-5 space-y-2.5 text-[13.5px] text-[#5C4310]">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#A67B1E]" />
                <span>Dispatch in 21 days</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Tag className="w-4 h-4 text-[#A67B1E]" />
                <span>Flat 10% off on making charge</span>
              </div>
            </div>

            {/* Option Selectors */}
            {product.options.length > 0 && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {product.options.map((opt) => (
                  <div key={opt.name}>
                    <label className="block text-[12px] text-[#5C4310] text-center mb-1.5">
                      {opt.name}
                    </label>
                    <select
                      value={selectedOptions[opt.name] || opt.values[0]}
                      onChange={(e) =>
                        setSelectedOptions((prev) => ({ ...prev, [opt.name]: e.target.value }))
                      }
                      className="w-full h-11 px-3 rounded-xl border border-[#D9C79E] bg-white text-[13px] text-[#1C1814] outline-none focus:border-[#A67B1E] cursor-pointer"
                    >
                      {opt.values.map((val) => (
                        <option key={val} value={val}>
                          {val}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}

            {/* ADD TO CART */}
            <button
              type="button"
              disabled={!selectedVariant.available}
              onClick={() => addToCart(product, selectedVariant, 1)}
              className="mt-6 w-full h-12 rounded-xl bg-[#A67B1E] hover:bg-[#2C2723] disabled:bg-[#8E8477] text-white text-[14px] font-medium tracking-wider uppercase transition-colors cursor-pointer"
            >
              {selectedVariant.available ? 'ADD TO CART' : 'SOLD OUT'}
            </button>

            {/* Product Details Spec Box */}
            <div className="mt-7 bg-white rounded-2xl border border-[#EFE4C8] overflow-hidden">
              <div className="p-5 border-b border-[#EFE4C8]">
                <h2 className="text-[16px] font-medium text-[#1C1814]">Product Details</h2>
                <p className="text-[12px] text-[#A67B1E] mt-0.5">SKU {selectedVariant.sku}</p>
                <p className="text-[13px] text-[#5C4310] mt-1">
                  Set in {details.purity} ({details.netWeight} g)
                  {details.stone ? ` with diamonds (${details.stone})` : ''}
                </p>
              </div>

              <div className="grid grid-cols-2 divide-x divide-y divide-[#EFE4C8] text-[13px]">
                <div className="p-4">
                  <p className="font-medium text-[#5C4310] mb-1">Gold</p>
                  <p className="text-[#1C1814]">{details.purity}</p>
                  <p className="text-[#8E8477]">{details.netWeight} g (Net wt)</p>
                </div>
                <div className="p-4">
                  <p className="font-medium text-[#5C4310] mb-1">Dimensions</p>
                  <p className="text-[#1C1814]">{details.grossWeight} g (Gross wt)</p>
                </div>
                {details.diamondCount > 0 && (
                  <div className="p-4 col-span-2">
                    <p className="font-medium text-[#5C4310] mb-1">Diamond</p>
                    <p className="text-[#1C1814]">
                      {details.diamondCount} diamonds · Total Weight - {details.diamondCarat} ct · Size - .001-.069
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Price Breakup Accordion */}
            <div className="mt-4 bg-white rounded-2xl border border-[#EFE4C8] overflow-hidden">
              <button
                type="button"
                onClick={() => setBreakupOpen(!breakupOpen)}
                className="w-full px-5 py-4 flex items-center justify-between text-[14.5px] font-medium text-[#1C1814] cursor-pointer"
              >
                <span>View price breakup</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${breakupOpen ? 'rotate-180' : ''}`} />
              </button>
              {breakupOpen && (
                <div className="px-5 pb-5 pt-1 space-y-2.5 text-[13.5px] border-t border-[#EFE4C8]">
                  <div className="flex justify-between">
                    <span className="text-[#8E8477]">Metal Price</span>
                    <span>{formatINR(details.breakup.metalPrice)}</span>
                  </div>
                  {details.breakup.diamondPrice > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#8E8477]">Diamond / Stone</span>
                      <span>{formatINR(details.breakup.diamondPrice)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#8E8477]">
                      Making Charges{' '}
                      <span className="text-[11px] bg-[#F4EAD2] text-[#5C4310] px-2 py-0.5 rounded-full ml-1">
                        10% OFF
                      </span>
                    </span>
                    <span>
                      <span className="text-[#8E8477] line-through mr-2">
                        {formatINR(details.breakup.makingOriginal)}
                      </span>
                      {formatINR(details.breakup.makingDiscounted)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8E8477]">Tax (3% GST)</span>
                    <span>{formatINR(details.breakup.tax)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#1C1814] pt-2 border-t border-[#EFE4C8]">
                    <span>Net Price</span>
                    <span>{formatINR(details.breakup.netTotal)}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Description Accordion */}
            <div className="mt-4 bg-white rounded-2xl border border-[#EFE4C8] overflow-hidden">
              <button
                type="button"
                onClick={() => setDescOpen(!descOpen)}
                className="w-full px-5 py-4 flex items-center justify-between text-[14.5px] font-medium text-[#1C1814] cursor-pointer"
              >
                <span>Description</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${descOpen ? 'rotate-180' : ''}`} />
              </button>
              {descOpen && (
                <div className="px-5 pb-5 text-[13.5px] text-[#5C4310]/90 border-t border-[#EFE4C8] pt-3 leading-relaxed">
                  {product.description}
                </div>
              )}
            </div>

            {/* Shipping & Returns Accordion */}
            <div className="mt-4 bg-white rounded-2xl border border-[#EFE4C8] overflow-hidden">
              <button
                type="button"
                onClick={() => setShipOpen(!shipOpen)}
                className="w-full px-5 py-4 flex items-center justify-between text-[14.5px] font-medium text-[#1C1814] cursor-pointer"
              >
                <span>Shipping &amp; Returns</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${shipOpen ? 'rotate-180' : ''}`} />
              </button>
              {shipOpen && (
                <div className="px-5 pb-5 text-[13.5px] text-[#5C4310]/90 border-t border-[#EFE4C8] pt-3 space-y-2">
                  <p>Complimentary insured Pan-India shipping on all Viiva Jewels orders.</p>
                  <p>14-Day 100% Return &amp; Exchange policy, plus Lifetime Buyback across all Viiva Jewels stores.</p>
                </div>
              )}
            </div>

            {/* 4 Trust Badges */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              {[
                { icon: RotateCcw, label: '14 Day Easy Returns' },
                { icon: Truck, label: 'Free Shipping' },
                { icon: Repeat, label: 'Lifetime Exchange' },
                { icon: ShieldCheck, label: '100% Certified Products' },
              ].map((b) => (
                <div
                  key={b.label}
                  className="bg-white rounded-2xl p-3.5 border border-[#EFE4C8] flex flex-col items-center gap-2"
                >
                  <b.icon className="w-5 h-5 text-[#A67B1E]" />
                  <span className="text-[11.5px] text-[#5C4310] leading-tight">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Last Viewed Products */}
      {lastViewedProducts.length > 0 && (
        <div className="bg-white">
          <ProductSlider title="Last Viewed Products" products={lastViewedProducts} />
        </div>
      )}

      {/* Explore Similar Products */}
      <div className="bg-white">
        <ProductSlider
          title="Explore Similar Products"
          products={similarProducts.length > 0 ? similarProducts : ALL_PRODUCTS.slice(0, 10)}
          exploreLink="/collections/all-jewellery"
          exploreLabel="View All"
        />
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />

      {/* Price History Modal */}
      {priceHistoryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45" onClick={() => setPriceHistoryOpen(false)} />
          <div className="relative bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl z-10">
            <button
              type="button"
              onClick={() => setPriceHistoryOpen(false)}
              className="absolute top-4 right-4 text-[#5C4310] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-lovan text-[26px] text-[#5C4310] mb-1">Price History</h3>
            <p className="text-[13.5px] text-[#1C1814] font-medium">
              Current: {formatINR(selectedVariant.price)} ·{' '}
              <span className="text-emerald-700">
                ↓ {formatINR(Math.max(450, selectedVariant.compareAtPrice - selectedVariant.price))} (
                {Math.max(2.1, product.discountPct).toFixed(1)}%) since 10 Dec
              </span>
            </p>
            <div className="mt-4 space-y-2 text-[13px] bg-[#FAF6EC] rounded-2xl p-4">
              <div className="flex justify-between">
                <span>10 Dec 2026</span>
                <span className="font-medium">{formatINR(selectedVariant.compareAtPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span>20 Dec 2026 (Wedding Style Fest)</span>
                <span className="font-medium">{formatINR(selectedVariant.price + 240)}</span>
              </div>
              <div className="flex justify-between font-semibold text-[#5C4310]">
                <span>Today</span>
                <span>{formatINR(selectedVariant.price)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Purchase Bar */}
      {showStickyBar && (
        <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 z-30 bg-white border-t border-[#EFE4C8] shadow-2xl py-3">
          <div className="page-container flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={galleryImages[0]}
                alt={product.title}
                className="w-11 h-11 rounded-lg object-cover shrink-0 hidden sm:block"
              />
              <div className="min-w-0">
                <p className="text-[14px] font-medium text-[#1C1814] truncate">{product.title}</p>
                <p className="text-[12px] text-[#8E8477] truncate">{selectedVariant.title}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="text-[18px] font-semibold text-[#1C1814]">
                {formatINR(selectedVariant.price)}
              </span>
              <button
                type="button"
                disabled={!selectedVariant.available}
                onClick={() => addToCart(product, selectedVariant, 1)}
                className="px-6 py-2.5 rounded-full bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[13px] font-medium uppercase tracking-wider cursor-pointer"
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
