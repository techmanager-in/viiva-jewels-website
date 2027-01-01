import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ALL_PRODUCTS, ALL_COLLECTIONS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQ);

  const q = (searchParams.get('q') || '').trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return ALL_PRODUCTS.slice(0, 16);
    return ALL_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [q]);

  const matchedCols = useMemo(() => {
    if (!q) return [];
    return ALL_COLLECTIONS.filter((c) => c.title.toLowerCase().includes(q)).slice(0, 6);
  }, [q]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container py-10 md:py-14">
        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-6">
          Search Jewellery
        </h1>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto relative mb-10">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rings, 9KT, mangalsutra, diamond studs..."
            className="w-full h-12 pl-5 pr-12 rounded-full border border-[#DFD2B6] text-[15px] outline-none focus:border-[#A67B1E]"
          />
          <button
            type="submit"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5C4310] cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>
        </form>

        {matchedCols.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2.5">
            {matchedCols.map((c) => (
              <Link
                key={c.handle}
                to={`/collections/${c.handle}`}
                className="px-4 py-1.5 rounded-full bg-[#FAF6EC] text-[#5C4310] text-[13px] hover:bg-[#F4EAD2]"
              >
                {c.title}
              </Link>
            ))}
          </div>
        )}

        <p className="text-[13.5px] text-[#8E8477] mb-5">
          {q ? `Showing ${results.length} results for "${searchParams.get('q')}"` : 'Popular Designs'}
        </p>

        {results.length === 0 ? (
          <div className="py-16 text-center bg-[#FAF6EC] rounded-3xl">
            <p className="font-lovan text-[28px] text-[#5C4310]">No results found</p>
            <p className="text-[14px] text-[#8E8477] mt-1">
              Try searching for "9kt", "ring", "mangalsutra", or "earrings".
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {results.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        )}
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};
