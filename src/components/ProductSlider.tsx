import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface ProductSliderProps {
  title: string;
  products: Product[];
  exploreLink?: string;
  exploreLabel?: string;
  centered?: boolean;
}

export const ProductSlider: React.FC<ProductSliderProps> = ({
  title,
  products,
  exploreLink,
  exploreLabel = 'Explore all',
  centered = false,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: number) => {
    if (!trackRef.current) return;
    const width = trackRef.current.clientWidth;
    trackRef.current.scrollBy({ left: dir * Math.max(300, width * 0.75), behavior: 'smooth' });
  };

  return (
    <section className="py-10 md:py-14">
      <div className="page-container">
        <div
          className={`flex flex-wrap items-center gap-4 mb-6 ${
            centered ? 'justify-center text-center' : 'justify-between'
          }`}
        >
          <h2 className="font-lovan text-[28px] md:text-[40px] leading-tight text-[#5C4310]">
            {title}
          </h2>

          <div className="flex items-center gap-3">
            {exploreLink && (
              <Link
                to={exploreLink}
                className="px-6 py-2 rounded-full border border-[#A67B1E]/50 text-[#1C1814] hover:bg-[#A67B1E] hover:text-white text-[13.5px] transition-colors"
              >
                {exploreLabel}
              </Link>
            )}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByAmount(-1)}
                aria-label="Previous products"
                className="w-9 h-9 rounded-full bg-[#FAF6EC] hover:bg-[#F4EAD2] text-[#5C4310] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(1)}
                aria-label="Next products"
                className="w-9 h-9 rounded-full bg-[#FAF6EC] hover:bg-[#F4EAD2] text-[#5C4310] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-3.5 md:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-3"
        >
          {products.map((product) => (
            <div
              key={product.handle}
              className="w-[46%] sm:w-[31%] lg:w-[23.6%] shrink-0"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
