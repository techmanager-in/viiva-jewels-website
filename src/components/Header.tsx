import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, ChevronDown, Menu, X, TrendingUp, MapPin, Diamond } from 'lucide-react';
import {
  HEADER_NAV,
  METAL_RATES,
  ALL_PRODUCTS,
  ALL_COLLECTIONS,
  formatINR,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ViivaLogo } from './ViivaLogo';

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const {
    cartCount,
    setIsCartOpen,
    wishlist,
    setIsWishlistOpen,
    isMetalRatesOpen,
    setIsMetalRatesOpen,
    setIsAccountOpen,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState<string | null>(null);

  const searchWrapperRef = useRef<HTMLDivElement>(null);
  const metalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkScroll = () => {
      const y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      setScrolled(y > 40);
    };
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    document.addEventListener('scroll', checkScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      document.removeEventListener('scroll', checkScroll, { capture: true });
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setSearchFocused(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (metalRef.current && !metalRef.current.contains(e.target as Node)) {
        setIsMetalRatesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setIsMetalRatesOpen]);

  const showTransparent = isHome && !scrolled;

  const trimmed = searchQuery.trim().toLowerCase();
  const matchedProducts = trimmed
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.tags.some((t) => t.toLowerCase().includes(trimmed))
      ).slice(0, 4)
    : [];

  const matchedCollections = trimmed
    ? ALL_COLLECTIONS.filter((c) => c.title.toLowerCase().includes(trimmed)).slice(0, 4)
    : [];

  const suggestions = trimmed
    ? [`9kt ${trimmed}`, `${trimmed} gold`, `diamond ${trimmed}`].slice(0, 3)
    : ['9kt band gold ring', '9kt gold ring', 'diamond stud earrings'];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchFocused(false);
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header className={`${isHome ? 'fixed' : 'sticky'} top-0 left-0 right-0 z-40 transition-all duration-200`}>
        {/* Top Utility Bar */}
        <div
          className={`relative z-50 transition-colors duration-200 ${
            showTransparent ? 'bg-[#1B1815]/55 backdrop-blur-[4px]' : 'bg-[#1B1815]'
          }`}
        >
          <div className="page-container h-11 flex items-center justify-between text-[#FAF6EC] text-[13px]">
            <Link
              to="/pages/our-story"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2C2723] border border-[#E2BC63]/40 text-[#E2BC63] text-[11.5px] tracking-wider uppercase font-medium hover:bg-[#A67B1E] hover:text-white transition-colors"
            >
              <Diamond className="w-3.5 h-3.5" />
              <span>Viiva Jewels</span>
            </Link>

            <div className="flex items-center gap-4 text-[13px] font-normal">
              <div className="relative" ref={metalRef}>
                <button
                  type="button"
                  onClick={() => setIsMetalRatesOpen(!isMetalRatesOpen)}
                  className="hover:text-[#E2BC63] transition-colors cursor-pointer"
                  aria-label="Live metal prices"
                >
                  Metal Rates
                </button>

                {isMetalRatesOpen && (
                  <div className="absolute right-0 mt-3 w-[300px] bg-white text-[#1C1814] rounded-2xl shadow-2xl border border-[#E8DEC5] p-5 z-50">
                    <h3 className="text-[17px] font-semibold text-center text-[#5C4310] mb-3">
                      Today's Metal Rates
                    </h3>
                    <div className="divide-y divide-[#EFE4C8]">
                      {METAL_RATES.map((item) => (
                        <div key={item.metal} className="py-2.5 flex items-center justify-between text-[14px]">
                          <span className="text-[#1C1814]">{item.metal}</span>
                          <span className="font-semibold text-[#5C4310]">{item.rate}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 text-center text-[11px] text-[#8E8477] leading-snug">
                      <p className="font-medium text-[#A67B1E]">Applicable for online purchase only</p>
                      <p className="mt-0.5">Updated on 30 Dec 2026 03:37 PM</p>
                    </div>
                  </div>
                )}
              </div>

              <span className="opacity-35">|</span>

              <Link to="/pages/store-list" className="hover:text-[#E2BC63] transition-colors">
                Store Locator
              </Link>
            </div>
          </div>
        </div>

        {/* Main Header Bar */}
        <div
          className={`relative z-40 transition-all duration-200 ${
            showTransparent
              ? 'bg-gradient-to-b from-[#1B1815]/60 via-[#1B1815]/25 to-transparent text-white'
              : 'header-gradient text-white rounded-b-[20px] md:rounded-b-[24px] shadow-lg'
          }`}
        >
          <div className="page-container h-16 md:h-[74px] flex items-center justify-between gap-3 md:gap-5">
            {/* Left: Mobile Hamburger + Viiva Jewels Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1.5 -ml-1.5 text-[#E2BC63] cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>

              <Link to="/" className="flex items-center" aria-label="Viiva Jewels Home">
                <ViivaLogo variant="light" className="h-11 md:h-[52px] w-auto" />
              </Link>
            </div>

            {/* Center: Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13.5px] xl:text-[14px] font-normal">
              {HEADER_NAV.map((item) => {
                const hasChildren = item.children.length > 0;
                const isOpen = openDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                    onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                  >
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1 py-2 whitespace-nowrap hover:text-[#E2BC63] transition-colors"
                    >
                      <span>{item.label}</span>
                      {hasChildren && <ChevronDown className="w-3.5 h-3.5 opacity-80" />}
                    </Link>

                    {hasChildren && isOpen && (
                      <div className="absolute left-0 top-full pt-1 w-56 z-50">
                        <div className="bg-white text-[#1C1814] rounded-2xl shadow-xl border border-[#EFE4C8] py-2 overflow-hidden">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              to={sub.href}
                              className="block px-4 py-2 text-[13.5px] hover:bg-[#FAF6EC] hover:text-[#A67B1E] transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right: Search + Icons */}
            <div className="flex items-center gap-3 md:gap-4 shrink-0">
              <div className="relative hidden sm:block" ref={searchWrapperRef}>
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchFocused(true);
                    }}
                    placeholder="Search"
                    className="w-44 md:w-56 xl:w-64 h-9 md:h-10 pl-4 pr-9 rounded-full bg-[#FAF6EC] text-[#1C1814] placeholder-[#8E8477] text-[13px] outline-none shadow-sm border border-[#E2BC63]/35"
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C4310] cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </form>

                {searchFocused && (
                  <div className="absolute right-0 mt-2 w-[360px] md:w-[540px] bg-white text-[#1C1814] rounded-2xl shadow-2xl border border-[#EFE4C8] overflow-hidden z-50">
                    <div className="p-4 border-b border-[#EFE4C8]">
                      <p className="text-[11px] font-semibold tracking-wider uppercase text-[#8E8477] mb-2">
                        Suggestions
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {suggestions.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => {
                              setSearchQuery(s);
                              setSearchFocused(false);
                              navigate(`/search?q=${encodeURIComponent(s)}`);
                            }}
                            className="text-[13px] text-[#1C1814] bg-[#FAF6EC] hover:bg-[#F4EAD2] px-3 py-1 rounded-full transition-colors cursor-pointer"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EFE4C8]">
                      <div className="p-4">
                        <p className="text-[11px] font-semibold tracking-wider uppercase text-[#8E8477] mb-2">
                          Products
                        </p>
                        {matchedProducts.length > 0 ? (
                          <div className="space-y-2.5">
                            {matchedProducts.map((p) => (
                              <Link
                                key={p.handle}
                                to={`/products/${p.handle}`}
                                onClick={() => setSearchFocused(false)}
                                className="flex items-center gap-3 group"
                              >
                                <img
                                  src={p.images[0]}
                                  alt={p.title}
                                  className="w-12 h-12 rounded-lg object-cover shrink-0 bg-[#FAF6EC]"
                                />
                                <div className="min-w-0">
                                  <p className="text-[10px] uppercase tracking-wide text-[#8E8477]">VIIVA JEWELS</p>
                                  <p className="text-[13px] text-[#1C1814] group-hover:text-[#A67B1E] truncate">
                                    {p.title}
                                  </p>
                                  <div className="flex items-center gap-1.5 text-[12px]">
                                    <span className="font-medium text-[#1C1814]">{formatINR(p.price)}</span>
                                    {p.compareAtPrice > p.price && (
                                      <span className="text-[#8E8477] line-through">
                                        {formatINR(p.compareAtPrice)}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[12.5px] text-[#8E8477]">
                            {trimmed ? 'No matching products found.' : 'Start typing to search 9KT, diamond rings, mangalsutra...'}
                          </p>
                        )}
                      </div>

                      <div className="p-4">
                        <p className="text-[11px] font-semibold tracking-wider uppercase text-[#8E8477] mb-2">
                          Collections
                        </p>
                        <div className="space-y-2">
                          {(matchedCollections.length > 0
                            ? matchedCollections
                            : ALL_COLLECTIONS.filter((c) =>
                                ['earrings', 'rings', 'neckwear', '9kt-gold-jewellery'].includes(c.handle)
                              )
                          ).map((c) => (
                            <Link
                              key={c.handle}
                              to={`/collections/${c.handle}`}
                              onClick={() => setSearchFocused(false)}
                              className="block text-[13.5px] text-[#1C1814] hover:text-[#A67B1E] py-0.5"
                            >
                              {c.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                      }}
                      className="w-full py-2.5 text-center text-[13px] font-medium text-[#5C4310] bg-[#FAF6EC] hover:bg-[#F4EAD2] border-t border-[#EFE4C8] cursor-pointer"
                    >
                      View All
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => navigate('/search')}
                className="sm:hidden p-1.5 text-white cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-1.5 text-white hover:text-[#E2BC63] transition-colors cursor-pointer"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" strokeWidth={1.75} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#A67B1E] text-white text-[10px] flex items-center justify-center font-semibold">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative p-1.5 text-white hover:text-[#E2BC63] transition-colors cursor-pointer"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" strokeWidth={1.75} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#A67B1E] text-white text-[10px] flex items-center justify-center font-semibold">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsAccountOpen(true)}
                className="hidden sm:inline-flex p-1.5 text-white hover:text-[#E2BC63] transition-colors cursor-pointer"
                aria-label="Account"
              >
                <User className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-[84%] max-w-sm bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="header-gradient text-white px-5 py-4 flex items-center justify-between">
              <ViivaLogo variant="light" className="h-11 w-auto" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-[#E2BC63] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 flex-1 divide-y divide-[#EFE4C8]">
              {HEADER_NAV.map((item) => {
                const hasChildren = item.children.length > 0;
                const expanded = mobileSubOpen === item.label;
                return (
                  <div key={item.label} className="py-2.5">
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.href}
                        className="text-[15px] font-medium text-[#1C1814] py-1 flex-1"
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() => setMobileSubOpen(expanded ? null : item.label)}
                          className="p-1.5 text-[#A67B1E]"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>
                    {hasChildren && expanded && (
                      <div className="pl-3 pt-1 pb-2 space-y-1.5">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            to={sub.href}
                            className="block text-[13.5px] text-[#5C4310] py-1"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-4 bg-[#FAF6EC] space-y-2.5 text-[13.5px]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsMetalRatesOpen(true);
                }}
                className="flex items-center gap-2 text-[#5C4310] font-medium w-full py-1"
              >
                <TrendingUp className="w-4 h-4 text-[#A67B1E]" /> Today's Metal Rates
              </button>
              <Link to="/pages/store-list" className="flex items-center gap-2 text-[#5C4310] font-medium py-1">
                <MapPin className="w-4 h-4 text-[#A67B1E]" /> Store Locator
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
