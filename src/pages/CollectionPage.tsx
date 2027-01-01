import React, { useState, useMemo, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import {
  ALL_COLLECTIONS,
  ALL_PRODUCTS,
  getProductsForCollection,
  formatINR,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { ProductSlider } from '../components/ProductSlider';
import { NewsletterSection } from '../components/NewsletterSection';

const PURITY_OPTIONS = [
  '14KT Rose Gold',
  '18KT Rose Gold',
  '14KT White Gold',
  '18KT White Gold',
  '9KT Yellow Gold',
  '14KT Yellow Gold',
  '18KT Yellow Gold',
  '22KT Yellow Gold',
];

const DISCOUNT_OPTIONS = [10, 20, 25];
const STONE_OPTIONS = ['FG-VS', 'FG-VVS', 'GH-SI'];

export const AllCollectionsDirectoryPage: React.FC = () => {
  const featuredHandles = [
    'all-jewellery',
    '9kt-gold-jewellery',
    'earrings',
    'rings',
    'neckwear',
    'bracelets-and-bangles',
    'mangalsutra',
    'nosepins',
    'diamond-jewellery',
    'made-for-yoou',
    'office-wear-jewellery-collections',
    'party-glam-collections',
    'everyday-collections',
    'festive-luxe-collections',
    'jewellery-under-20k',
    'jewellery-under-40k',
    'jewellery-under-60k',
    'jewellery-under-1l',
  ];

  const featured = featuredHandles
    .map((h) => ALL_COLLECTIONS.find((c) => c.handle === h))
    .filter(Boolean);

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container py-8 md:py-12">
        <div className="text-[12.5px] text-[#8E8477] mb-3">
          <Link to="/" className="hover:text-[#5C4310]">Home</Link>
          <span className="mx-2">&gt;</span>
          <span className="text-[#5C4310]">Collections</span>
        </div>

        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-10">
          Collections
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {featured.map((col) => {
            if (!col) return null;
            const sampleProduct = getProductsForCollection(col.handle)[0];
            const img = col.image || sampleProduct?.images[0] || '';
            return (
              <Link
                key={col.handle}
                to={`/collections/${col.handle}`}
                className="yoou-card overflow-hidden group block"
              >
                <div className="aspect-square bg-[#FAF6EC] overflow-hidden">
                  {img && (
                    <img
                      src={img}
                      alt={col.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-4 text-center">
                  <h2 className="text-[15px] font-medium text-[#1C1814] group-hover:text-[#A67B1E]">
                    {col.title}
                  </h2>
                  <p className="text-[12px] text-[#8E8477] mt-0.5">
                    {col.productsCount > 0 ? `${col.productsCount} designs` : 'Explore Collection'}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};

export const CollectionPage: React.FC = () => {
  const { handle = 'all-jewellery' } = useParams();
  const collectionMeta = ALL_COLLECTIONS.find((c) => c.handle === handle);
  const rawProducts = useMemo(() => getProductsForCollection(handle), [handle]);

  const maxAvailablePrice = useMemo(
    () => Math.max(100000, ...rawProducts.map((p) => p.price)),
    [rawProducts]
  );

  const [selectedPurities, setSelectedPurities] = useState<string[]>([]);
  const [selectedDiscounts, setSelectedDiscounts] = useState<number[]>([]);
  const [selectedStones, setSelectedStones] = useState<string[]>([]);
  const [selectedAvail, setSelectedAvail] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(maxAvailablePrice);
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(16);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [openFacets, setOpenFacets] = useState({
    purity: true,
    discount: false,
    price: false,
    stone: false,
    availability: false,
  });

  useEffect(() => {
    setSelectedPurities([]);
    setSelectedDiscounts([]);
    setSelectedStones([]);
    setSelectedAvail([]);
    setPriceMin(0);
    setPriceMax(maxAvailablePrice);
    setVisibleCount(16);
  }, [handle, maxAvailablePrice]);

  const filteredProducts = useMemo(() => {
    const res = rawProducts.filter((p) => {
      if (selectedPurities.length > 0) {
        const purities = p.options.find((o) => o.name.toLowerCase().includes('purity'))?.values || [];
        const hasPurity = selectedPurities.some(
          (sp) => purities.includes(sp) || p.variants.some((v) => v.title.includes(sp))
        );
        if (!hasPurity) return false;
      }

      if (selectedDiscounts.length > 0) {
        const minDisc = Math.min(...selectedDiscounts);
        if (p.discountPct < minDisc && !p.tags.some((t) => t.toLowerCase().includes('festive'))) {
          return false;
        }
      }

      if (selectedStones.length > 0) {
        const stones = p.options.find((o) => o.name.toLowerCase() === 'stone')?.values || [];
        const hasStone = selectedStones.some(
          (st) => stones.includes(st) || p.variants.some((v) => v.title.includes(st))
        );
        if (!hasStone) return false;
      }

      if (selectedAvail.length > 0) {
        const wantIn = selectedAvail.includes('in');
        const wantOut = selectedAvail.includes('out');
        if (wantIn && !wantOut && !p.available) return false;
        if (wantOut && !wantIn && p.available) return false;
      }

      if (p.price < priceMin || p.price > priceMax) return false;
      return true;
    });

    const sorted = [...res];
    if (sortBy === 'title-asc') sorted.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortBy === 'title-desc') sorted.sort((a, b) => b.title.localeCompare(a.title));
    else if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'created-desc') sorted.sort((a, b) => b.id - a.id);
    else if (sortBy === 'created-asc') sorted.sort((a, b) => a.id - b.id);
    else if (sortBy === 'best-selling') sorted.sort((a, b) => (b.available ? 1 : 0) - (a.available ? 1 : 0));

    return sorted;
  }, [rawProducts, selectedPurities, selectedDiscounts, selectedStones, selectedAvail, priceMin, priceMax, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const titleText = collectionMeta?.title || handle.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const toggleItem = <T,>(arr: T[], setArr: React.Dispatch<React.SetStateAction<T[]>>, val: T) => {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const renderFilterPanel = () => (
    <div className="space-y-4 text-[13.5px] text-[#1C1814]">
      <div className="flex items-center justify-between border-b border-[#EFE4C8] pb-3">
        <span className="font-medium text-[#1C1814]">Filter:</span>
        {(selectedPurities.length > 0 ||
          selectedDiscounts.length > 0 ||
          selectedStones.length > 0 ||
          selectedAvail.length > 0 ||
          priceMin > 0 ||
          priceMax < maxAvailablePrice) && (
          <button
            type="button"
            onClick={() => {
              setSelectedPurities([]);
              setSelectedDiscounts([]);
              setSelectedStones([]);
              setSelectedAvail([]);
              setPriceMin(0);
              setPriceMax(maxAvailablePrice);
            }}
            className="text-[12px] text-[#A67B1E] underline cursor-pointer"
          >
            Reset all
          </button>
        )}
      </div>

      {/* Metal Purity */}
      <div className="border-b border-[#EFE4C8] pb-3">
        <button
          type="button"
          onClick={() => setOpenFacets((f) => ({ ...f, purity: !f.purity }))}
          className="w-full flex items-center justify-between py-1 font-medium cursor-pointer"
        >
          <span>Metal Purity</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${openFacets.purity ? 'rotate-180' : ''}`} />
        </button>
        {openFacets.purity && (
          <div className="mt-2.5 space-y-2">
            {PURITY_OPTIONS.map((purity) => {
              const count = rawProducts.filter(
                (p) =>
                  p.options.some((o) => o.values.includes(purity)) ||
                  p.variants.some((v) => v.title.includes(purity))
              ).length;
              return (
                <label key={purity} className="flex items-center gap-2.5 cursor-pointer text-[13px]">
                  <input
                    type="checkbox"
                    checked={selectedPurities.includes(purity)}
                    onChange={() => toggleItem(selectedPurities, setSelectedPurities, purity)}
                    className="w-4 h-4 accent-[#A67B1E] rounded"
                  />
                  <span className="text-[#5C4310]">
                    {purity} ({count})
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Discount */}
      <div className="border-b border-[#EFE4C8] pb-3">
        <button
          type="button"
          onClick={() => setOpenFacets((f) => ({ ...f, discount: !f.discount }))}
          className="w-full flex items-center justify-between py-1 font-medium cursor-pointer"
        >
          <span>Discount</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${openFacets.discount ? 'rotate-180' : ''}`} />
        </button>
        {openFacets.discount && (
          <div className="mt-2.5 space-y-2">
            {DISCOUNT_OPTIONS.map((disc) => (
              <label key={disc} className="flex items-center gap-2.5 cursor-pointer text-[13px]">
                <input
                  type="checkbox"
                  checked={selectedDiscounts.includes(disc)}
                  onChange={() => toggleItem(selectedDiscounts, setSelectedDiscounts, disc)}
                  className="w-4 h-4 accent-[#A67B1E]"
                />
                <span className="text-[#5C4310]">{disc}%</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price */}
      <div className="border-b border-[#EFE4C8] pb-3">
        <button
          type="button"
          onClick={() => setOpenFacets((f) => ({ ...f, price: !f.price }))}
          className="w-full flex items-center justify-between py-1 font-medium cursor-pointer"
        >
          <span>Price</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${openFacets.price ? 'rotate-180' : ''}`} />
        </button>
        {openFacets.price && (
          <div className="mt-3 space-y-3">
            <p className="text-[12px] text-[#8E8477]">
              The highest price is {formatINR(maxAvailablePrice)}
            </p>
            <input
              type="range"
              min={0}
              max={maxAvailablePrice}
              step={500}
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full yoou-range"
            />
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] text-[#8E8477]">From</label>
                <input
                  type="number"
                  value={priceMin}
                  onChange={(e) => setPriceMin(Math.max(0, Number(e.target.value)))}
                  className="w-full h-9 px-2.5 border border-[#DFD2B6] rounded-lg text-[13px]"
                />
              </div>
              <div>
                <label className="text-[11px] text-[#8E8477]">To</label>
                <input
                  type="number"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Math.max(priceMin, Number(e.target.value)))}
                  className="w-full h-9 px-2.5 border border-[#DFD2B6] rounded-lg text-[13px]"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Stone */}
      <div className="border-b border-[#EFE4C8] pb-3">
        <button
          type="button"
          onClick={() => setOpenFacets((f) => ({ ...f, stone: !f.stone }))}
          className="w-full flex items-center justify-between py-1 font-medium cursor-pointer"
        >
          <span>Stone</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${openFacets.stone ? 'rotate-180' : ''}`} />
        </button>
        {openFacets.stone && (
          <div className="mt-2.5 space-y-2">
            {STONE_OPTIONS.map((st) => {
              const count = rawProducts.filter(
                (p) =>
                  p.options.some((o) => o.values.includes(st)) ||
                  p.variants.some((v) => v.title.includes(st))
              ).length;
              return (
                <label key={st} className="flex items-center gap-2.5 cursor-pointer text-[13px]">
                  <input
                    type="checkbox"
                    checked={selectedStones.includes(st)}
                    onChange={() => toggleItem(selectedStones, setSelectedStones, st)}
                    className="w-4 h-4 accent-[#A67B1E]"
                  />
                  <span className="text-[#5C4310]">
                    {st} ({count})
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Availability */}
      <div className="pb-2">
        <button
          type="button"
          onClick={() => setOpenFacets((f) => ({ ...f, availability: !f.availability }))}
          className="w-full flex items-center justify-between py-1 font-medium cursor-pointer"
        >
          <span>Availability</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${openFacets.availability ? 'rotate-180' : ''}`} />
        </button>
        {openFacets.availability && (
          <div className="mt-2.5 space-y-2">
            <label className="flex items-center gap-2.5 cursor-pointer text-[13px]">
              <input
                type="checkbox"
                checked={selectedAvail.includes('in')}
                onChange={() => toggleItem(selectedAvail, setSelectedAvail, 'in')}
                className="w-4 h-4 accent-[#A67B1E]"
              />
              <span className="text-[#5C4310]">
                In stock ({rawProducts.filter((p) => p.available).length})
              </span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer text-[13px]">
              <input
                type="checkbox"
                checked={selectedAvail.includes('out')}
                onChange={() => toggleItem(selectedAvail, setSelectedAvail, 'out')}
                className="w-4 h-4 accent-[#A67B1E]"
              />
              <span className="text-[#5C4310]">
                Out of stock ({rawProducts.filter((p) => !p.available).length})
              </span>
            </label>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container pt-6 pb-12">
        {/* Breadcrumb */}
        <div className="text-[12.5px] text-[#8E8477] text-center mb-3">
          <Link to="/" className="hover:text-[#5C4310]">Home</Link>
          <span className="mx-2">&gt;</span>
          <span className="text-[#5C4310]">{titleText}</span>
        </div>

        {/* Collection H1 */}
        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-2">
          {titleText}
        </h1>
        {collectionMeta?.description && (
          <p className="text-center text-[14px] text-[#8E8477] max-w-2xl mx-auto mb-6">
            {collectionMeta.description}
          </p>
        )}

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 xl:col-span-2">
            {renderFilterPanel()}
          </aside>

          {/* Right Product Grid Area */}
          <div className="lg:col-span-9 xl:col-span-10">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#DFD2B6] text-[13px] text-[#5C4310]"
                >
                  <SlidersHorizontal className="w-4 h-4" /> Filter
                </button>
                <span className="text-[13px] text-[#5C4310]">
                  {filteredProducts.length} products
                  {collectionMeta && collectionMeta.productsCount > filteredProducts.length
                    ? ` (catalogue total: ${collectionMeta.productsCount})`
                    : ''}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="h-10 px-4 rounded-xl border border-[#DFD2B6] bg-white text-[13.5px] text-[#5C4310] outline-none cursor-pointer"
                >
                  <option value="featured">Most relevant</option>
                  <option value="best-selling">Best selling</option>
                  <option value="title-asc">Alphabetically, A-Z</option>
                  <option value="title-desc">Alphabetically, Z-A</option>
                  <option value="price-asc">Price, low to high</option>
                  <option value="price-desc">Price, high to low</option>
                  <option value="created-asc">Date, old to new</option>
                  <option value="created-desc">Date, new to old</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {displayedProducts.length === 0 ? (
              <div className="py-16 text-center bg-[#FAF6EC] rounded-3xl">
                <p className="font-lovan text-[28px] text-[#5C4310]">No matching designs found</p>
                <p className="text-[14px] text-[#8E8477] mt-1">
                  Try clearing some filters to explore more jewellery.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5 md:gap-5">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.handle} product={product} />
                ))}
              </div>
            )}

            {/* Pagination / Load More */}
            {visibleCount < filteredProducts.length && (
              <div className="mt-10 text-center">
                <p className="text-[13px] text-[#8E8477] mb-3">
                  Showing {displayedProducts.length} of {filteredProducts.length}
                </p>
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + 16)}
                  className="px-8 py-2.5 rounded-full border border-[#A67B1E] text-[#5C4310] hover:bg-[#A67B1E] hover:text-white text-[14px] transition-colors cursor-pointer"
                >
                  Load More
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Curated for Viiva Slider */}
      <ProductSlider
        title="Curated for Viiva Jewels"
        products={ALL_PRODUCTS.slice(0, 10)}
        exploreLink="/collections/made-for-yoou"
        centered
      />

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/45" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative w-[85%] max-w-sm bg-white h-full overflow-y-auto p-6 z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-lovan text-[24px] text-[#5C4310]">Filters</h3>
              <button type="button" onClick={() => setMobileFilterOpen(false)}>
                <X className="w-5 h-5 text-[#5C4310]" />
              </button>
            </div>
            {renderFilterPanel()}
          </div>
        </div>
      )}
    </main>
  );
};
