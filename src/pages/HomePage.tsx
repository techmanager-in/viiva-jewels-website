import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import {
  HOMEPAGE_ASSETS,
  getProductsForCollection,
  PRODUCTS_BY_HANDLE,
  Product,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { ProductSlider } from '../components/ProductSlider';
import { NewsletterSection } from '../components/NewsletterSection';

export const HomePage: React.FC = () => {
  const [heroSlide, setHeroSlide] = useState(0);
  const [activeOccasion, setActiveOccasion] = useState(0);
  const [activeGifting, setActiveGifting] = useState(0);
  const [activeReelVideo, setActiveReelVideo] = useState<{
    video: string;
    productHandle: string;
  } | null>(null);

  const occasionTrackRef = useRef<HTMLDivElement>(null);
  const giftingTrackRef = useRef<HTMLDivElement>(null);
  const curatedTrackRef = useRef<HTMLDivElement>(null);

  const activeOccasionTab = HOMEPAGE_ASSETS.occasionTabs[activeOccasion];
  const occasionProducts = (
    activeOccasion === 0
      ? getProductsForCollection('homepage_sec1_date_night')
      : getProductsForCollection(activeOccasionTab.handle)
  ).slice(0, 8);

  const sig9ktProducts = getProductsForCollection('homepage_sec4_sig9kt').slice(0, 10);

  const activeGiftingTab = HOMEPAGE_ASSETS.giftingTabs[activeGifting];
  const giftingProducts = (
    activeGifting === 0
      ? getProductsForCollection('homepage_sec5_gifting')
      : getProductsForCollection(activeGiftingTab.handle)
  ).slice(0, 8);

  const madeForYoouProducts = getProductsForCollection('homepage_sec7_made_for_yoou').slice(0, 10);

  const scrollRef = (ref: React.RefObject<HTMLDivElement | null>, dir: number) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * Math.max(300, ref.current.clientWidth * 0.7), behavior: 'smooth' });
  };

  return (
    <main className="bg-white">
      {/* 1. HERO SLIDER */}
      <section className="relative w-full overflow-hidden bg-[#F9ECD8]">
        <div className="relative w-full">
          {heroSlide === 0 ? (
            <Link to={HOMEPAGE_ASSETS.hero.slide1Link} className="block w-full">
              <img
                src={HOMEPAGE_ASSETS.hero.slide1Desktop}
                alt="The Wedding Style Fest — Flat 25% Off on All Jewellery Making Charges"
                className="hidden md:block w-full h-[540px] lg:h-[640px] xl:h-[720px] object-cover object-center"
              />
              <img
                src={HOMEPAGE_ASSETS.hero.slide1Mobile}
                alt="The Wedding Style Fest"
                className="md:hidden w-full h-[540px] object-cover object-center"
              />
            </Link>
          ) : (
            <div className="w-full h-[540px] lg:h-[640px] xl:h-[720px] bg-black relative">
              <video
                autoPlay
                loop
                muted
                playsInline
                poster={HOMEPAGE_ASSETS.hero.slide2PosterDesktop}
                className="hidden md:block w-full h-full object-cover"
              >
                <source src={HOMEPAGE_ASSETS.hero.slide2VideoDesktop} type="video/mp4" />
              </video>
              <video
                autoPlay
                loop
                muted
                playsInline
                poster={HOMEPAGE_ASSETS.hero.slide2PosterMobile}
                className="md:hidden w-full h-full object-cover"
              >
                <source src={HOMEPAGE_ASSETS.hero.slide2VideoMobile} type="video/mp4" />
              </video>
            </div>
          )}

          {/* Hero Prev / Next Arrows */}
          <button
            type="button"
            onClick={() => setHeroSlide((s) => (s === 0 ? 1 : 0))}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#7A3717] flex items-center justify-center shadow-md transition-colors cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setHeroSlide((s) => (s === 0 ? 1 : 0))}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#7A3717] flex items-center justify-center shadow-md transition-colors cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* 2. OCCASION COLLECTION TABS (Overlapping #F4EAD2 Champagne Card) */}
      <section className="relative z-10 -mt-10 md:-mt-14">
        <div className="bg-[#F4EAD2] rounded-t-[28px] md:rounded-t-[40px] pt-7 pb-10 md:py-12 shadow-sm border-t border-[#E2BC63]/35">
          <div className="page-container">
            {/* 5 Circular Image Tabs */}
            <div className="flex items-center justify-start md:justify-center gap-4 md:gap-8 overflow-x-auto no-scrollbar pb-2">
              {HOMEPAGE_ASSETS.occasionTabs.map((tab, idx) => {
                const isActive = idx === activeOccasion;
                return (
                  <button
                    key={tab.handle}
                    type="button"
                    onClick={() => setActiveOccasion(idx)}
                    className="flex flex-col items-center gap-2 shrink-0 group cursor-pointer"
                  >
                    <div
                      className={`w-[88px] h-[72px] md:w-[132px] md:h-[96px] rounded-[28px] md:rounded-[36px] overflow-hidden border-[3px] transition-all ${
                        isActive
                          ? 'border-[#A67B1E] shadow-md scale-[1.03]'
                          : 'border-white/60 opacity-85 group-hover:opacity-100'
                      }`}
                    >
                      <img
                        src={tab.image}
                        alt={tab.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span
                      className={`text-[13px] md:text-[14.5px] transition-colors ${
                        isActive ? 'font-semibold text-[#5C4310]' : 'text-[#5C4310]/80'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Occasion Product Slider */}
            <div className="relative mt-7">
              <div
                ref={occasionTrackRef}
                className="flex gap-3.5 md:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-2"
              >
                {occasionProducts.map((product) => (
                  <div
                    key={product.handle}
                    className="w-[46%] sm:w-[31%] lg:w-[23.6%] shrink-0"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollRef(occasionTrackRef, -1)}
                aria-label="Previous occasion products"
                className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md text-[#5C4310] items-center justify-center hover:bg-[#FAF6EC] cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRef(occasionTrackRef, 1)}
                aria-label="Next occasion products"
                className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md text-[#5C4310] items-center justify-center hover:bg-[#FAF6EC] cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-7 flex justify-center">
              <Link
                to={`/collections/${activeOccasionTab.handle}`}
                className="px-8 py-2.5 rounded-full border border-[#A67B1E]/60 bg-white/75 hover:bg-[#2C2723] hover:text-[#FAF6EC] hover:border-[#2C2723] text-[#5C4310] text-[14px] transition-colors"
              >
                Explore All
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY (6 Columns) */}
      <section className="py-12 md:py-16 bg-white">
        <div className="page-container">
          <h2 className="font-lovan text-[30px] md:text-[42px] text-[#5C4310] text-center mb-8">
            Shop By Category
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
            {HOMEPAGE_ASSETS.shopByCategory.map((cat) => (
              <Link
                key={cat.handle}
                to={`/collections/${cat.handle}`}
                className="group block text-center"
              >
                <div className="aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden bg-[#FAF6EC] shadow-sm border border-[#EFE4C8]">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-[15px] md:text-[16px] text-[#1C1814] group-hover:text-[#A67B1E] transition-colors">
                  {cat.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE 9KT SLIDER */}
      <ProductSlider
        title="Signature 9KT"
        products={sig9ktProducts}
        exploreLink="/collections/9kt-gold-jewellery"
        exploreLabel="Explore all"
      />

      {/* 5. GIFTING MADE EFFORTLESS */}
      <section className="py-12 md:py-16 bg-[#FAF6EC]">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-5">
              <div className="rounded-[24px] md:rounded-[32px] overflow-hidden shadow-sm border border-[#EFE4C8]">
                <img
                  src={HOMEPAGE_ASSETS.giftingBanner}
                  alt="Gifting Made Effortless"
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <h2 className="font-lovan text-[32px] md:text-[44px] leading-tight text-[#5C4310]">
                Gifting Made Effortless
              </h2>
              <p className="mt-3 text-[15px] md:text-[16px] text-[#1C1814]/85 max-w-xl">
                Find jewellery they'll love in just a few steps. Choose an occasion, add a personal note, and send a gift they'll remember.
              </p>
              <Link
                to="/collections/jewellery-under-40k"
                className="inline-flex mt-6 px-7 py-3 rounded-full bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[14px] font-medium transition-colors"
              >
                Explore our Curated Gifting Collection
              </Link>

              {/* 6 Gifting Tabs */}
              <div className="mt-8 flex items-center gap-3 md:gap-4 overflow-x-auto no-scrollbar pb-2">
                {HOMEPAGE_ASSETS.giftingTabs.map((tab, idx) => {
                  const isActive = idx === activeGifting;
                  return (
                    <button
                      key={tab.handle}
                      type="button"
                      onClick={() => setActiveGifting(idx)}
                      className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group"
                    >
                      <div
                        className={`w-[72px] h-[72px] md:w-[88px] md:h-[88px] rounded-full overflow-hidden border-[3px] transition-all ${
                          isActive
                            ? 'border-[#A67B1E] shadow-md scale-105'
                            : 'border-white opacity-85 group-hover:opacity-100'
                        }`}
                      >
                        <img src={tab.image} alt={tab.label} className="w-full h-full object-cover" />
                      </div>
                      <span
                        className={`text-[12.5px] whitespace-nowrap ${
                          isActive ? 'font-semibold text-[#5C4310]' : 'text-[#5C4310]/80'
                        }`}
                      >
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              ref={giftingTrackRef}
              className="flex gap-3.5 md:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-2"
            >
              {giftingProducts.map((product) => (
                <div
                  key={product.handle}
                  className="w-[46%] sm:w-[31%] lg:w-[23.6%] shrink-0"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollRef(giftingTrackRef, -1)}
              aria-label="Previous gifting items"
              className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md text-[#5C4310] items-center justify-center cursor-pointer z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRef(giftingTrackRef, 1)}
              aria-label="Next gifting items"
              className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md text-[#5C4310] items-center justify-center cursor-pointer z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-7 flex justify-center">
            <Link
              to={`/collections/${activeGiftingTab.handle}`}
              className="px-8 py-2.5 rounded-full border border-[#A67B1E]/50 hover:bg-[#2C2723] hover:text-[#FAF6EC] hover:border-[#2C2723] text-[#1C1814] text-[14px] transition-colors"
            >
              Explore
            </Link>
          </div>
        </div>
      </section>

      {/* 6. SHOP BY PRICE (4 Circular Medallions) */}
      <section className="py-12 md:py-16 bg-white">
        <div className="page-container">
          <h2 className="font-lovan text-[30px] md:text-[42px] text-[#5C4310] text-center mb-10">
            Shop By Price
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 max-w-5xl mx-auto">
            {HOMEPAGE_ASSETS.shopByPrice.map((tier) => (
              <Link
                key={tier.handle}
                to={`/collections/${tier.handle}`}
                className="group block"
              >
                <div className="aspect-square rounded-full overflow-hidden shadow-md border-4 border-[#EFE4C8] group-hover:border-[#A67B1E] transition-all">
                  <img
                    src={tier.image}
                    alt={tier.label}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MADE FOR VIIVA SLIDER */}
      <ProductSlider
        title="Made For Viiva"
        products={madeForYoouProducts}
        exploreLink="/collections/made-for-yoou"
        exploreLabel="Explore all"
      />

      {/* 8. OUR CURATED COLLECTIONS */}
      <section className="curated-gradient py-12 md:py-16 mt-6">
        <div className="page-container">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="font-lovan text-[30px] md:text-[44px] text-[#2C2723]">
              Our Curated Collections
            </h2>
            <Link
              to="/collections"
              className="self-start sm:self-auto px-7 py-2.5 rounded-full border border-[#2C2723]/50 text-[#1C1814] bg-white/40 hover:bg-[#2C2723] hover:text-[#FAF6EC] text-[14px] transition-colors"
            >
              Explore All
            </Link>
          </div>

          <div className="relative">
            <div
              ref={curatedTrackRef}
              className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-2"
            >
              {HOMEPAGE_ASSETS.curatedCollections.map((col) => (
                <Link
                  key={col.handle}
                  to={`/collections/${col.handle}`}
                  className="w-[82%] sm:w-[48%] lg:w-[32%] shrink-0 rounded-[22px] overflow-hidden shadow-lg group block bg-white"
                >
                  <img
                    src={col.image}
                    alt={col.title}
                    loading="lazy"
                    className="w-full h-full object-cover aspect-[16/10] transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollRef(curatedTrackRef, -1)}
              aria-label="Previous curated collections"
              className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md text-[#5C4310] items-center justify-center cursor-pointer z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRef(curatedTrackRef, 1)}
              aria-label="Next curated collections"
              className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md text-[#5C4310] items-center justify-center cursor-pointer z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. STYLED IN VIIVA (Shoppable Video Reels) */}
      <section className="py-12 md:py-16 bg-white">
        <div className="page-container">
          <h2 className="font-lovan text-[30px] md:text-[42px] text-[#5C4310] text-center mb-8">
            Styled In Viiva
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HOMEPAGE_ASSETS.styledInYoouReels.map((reel) => {
              const linkedProduct: Product | undefined = PRODUCTS_BY_HANDLE.get(reel.productHandle);
              return (
                <div
                  key={reel.id}
                  onClick={() => setActiveReelVideo(reel)}
                  className="relative aspect-[9/15] rounded-2xl overflow-hidden bg-[#1C1814] shadow-md group cursor-pointer"
                >
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={reel.poster}
                    className="w-full h-full object-cover"
                  >
                    <source src={reel.video} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent flex flex-col justify-end p-4">
                    {linkedProduct && (
                      <Link
                        to={`/products/${linkedProduct.handle}`}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white/95 backdrop-blur-sm rounded-xl p-2 flex items-center gap-2.5 hover:bg-white transition-colors"
                      >
                        <img
                          src={linkedProduct.images[0]}
                          alt={linkedProduct.title}
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11.5px] text-[#1C1814] truncate font-medium">
                            {linkedProduct.title}
                          </p>
                          <p className="text-[11px] text-[#A67B1E] font-semibold">
                            Shop Look →
                          </p>
                        </div>
                      </Link>
                    )}
                  </div>
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-3.5 h-3.5 fill-white" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. WHAT MAKES VIIVA DIFFERENT (USP Banner) */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <img
          src={HOMEPAGE_ASSETS.usp.bg}
          alt="Viiva Jewels Boutique Interior"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#1E1A16]/82" />

        <div className="relative z-10 page-container text-center text-[#FAF6EC]">
          <h2 className="font-lovan text-[32px] md:text-[46px] leading-tight mb-10 md:mb-12 text-[#E2BC63]">
            What Makes Viiva Jewels Different
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
            {HOMEPAGE_ASSETS.usp.items.map((usp) => (
              <Link
                key={usp.label}
                to={usp.href}
                className="flex flex-col sm:flex-row items-center justify-center gap-3.5 group"
              >
                <div className="w-16 h-16 md:w-[74px] md:h-[74px] rounded-2xl bg-gradient-to-br from-[#C89B3C] to-[#8F6914] p-3 flex items-center justify-center shadow-lg border border-[#FAF6EC]/25 group-hover:scale-105 transition-transform shrink-0">
                  <img src={usp.icon} alt={usp.label} className="w-full h-full object-contain" />
                </div>
                <span className="text-[15px] md:text-[16px] font-medium text-[#FAF6EC] group-hover:text-[#E2BC63] transition-colors text-center sm:text-left">
                  {usp.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER */}
      <NewsletterSection heading="Join Viiva Jewels Today" />

      {/* Reel Lightbox Modal */}
      {activeReelVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75">
          <div className="relative w-full max-w-sm bg-black rounded-3xl overflow-hidden shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveReelVideo(null)}
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 text-[#1C1814] flex items-center justify-center font-bold cursor-pointer"
            >
              ✕
            </button>
            <video autoPlay controls loop playsInline className="w-full aspect-[9/16] object-cover">
              <source src={activeReelVideo.video} type="video/mp4" />
            </video>
            <div className="p-4 bg-white flex items-center justify-between gap-3">
              <Link
                to={`/products/${activeReelVideo.productHandle}`}
                onClick={() => setActiveReelVideo(null)}
                className="w-full text-center py-2.5 rounded-full bg-[#A67B1E] text-white text-[13.5px] font-medium"
              >
                View Featured Piece
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
