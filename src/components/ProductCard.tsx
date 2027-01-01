import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Product, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

function optimizeCdnUrl(url: string, width: number): string {
  if (!url) return '';
  if (url.includes('cdn.shopify.com') && !url.includes('width=')) {
    return `${url}${url.includes('?') ? '&' : '?'}width=${width}`;
  }
  return url;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isWishlisted, toggleWishlist, addToCart } = useStore();
  const navigate = useNavigate();
  const wished = isWishlisted(product.handle);
  const isSingleVariant = product.variants.length <= 1;
  const primaryImage = optimizeCdnUrl(product.images[0] || '', 600);
  const hoverImage = optimizeCdnUrl(product.images[1] || product.images[0] || '', 600);

  const handleQuickAction = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.available) {
      navigate(`/products/${product.handle}`);
      return;
    }
    if (isSingleVariant) {
      addToCart(product, product.variants[0], 1);
    } else {
      navigate(`/products/${product.handle}`);
    }
  };

  return (
    <div className="yoou-card group relative flex flex-col h-full">
      <Link to={`/products/${product.handle}`} className="block relative aspect-square overflow-hidden rounded-t-[16px] md:rounded-t-[24px] bg-[#FAF6EC]">
        {primaryImage && (
          <img
            src={primaryImage}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {hoverImage && hoverImage !== primaryImage && (
          <img
            src={hoverImage}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}

        {/* Top-left Badges */}
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 z-10">
          {product.isNew && (
            <span className="bg-[#A67B1E] text-white text-[10px] font-medium px-3 py-1 rounded-full leading-none tracking-wide shadow-sm">
              New
            </span>
          )}
          {!product.available && (
            <span className="bg-[#2C2723] text-[#FAF6EC] text-[10px] font-medium px-3 py-1 rounded-full leading-none tracking-wide">
              Sold out
            </span>
          )}
        </div>

        {/* Top-right Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.handle);
          }}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-[#1C1814] hover:scale-105 transition-transform cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${wished ? 'fill-[#A67B1E] text-[#A67B1E]' : 'text-[#5C4310]'}`}
            strokeWidth={1.75}
          />
        </button>
      </Link>

      <div className="p-3.5 md:p-4 flex flex-col flex-1 justify-between gap-2.5">
        <Link to={`/products/${product.handle}`} className="block">
          <h3 className="text-[13px] md:text-[14px] leading-[18px] tracking-[0.02em] text-[#1C1814] line-clamp-1 font-normal">
            {product.title}
          </h3>
          <div className="mt-1.5 flex items-baseline gap-2 flex-wrap">
            <span className="text-[16px] md:text-[21px] font-normal text-[#1C1814] leading-tight">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice > product.price && (
              <span className="text-[11px] md:text-[12px] text-[#8E8477] line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>
        </Link>

        {/* Desktop Quick Action Pill */}
        <button
          type="button"
          onClick={handleQuickAction}
          className="quick-add-btn hidden lg:flex w-full items-center justify-center rounded-full min-h-[36px] text-[13px] font-normal cursor-pointer opacity-90 group-hover:opacity-100"
        >
          {!product.available ? 'View Product' : isSingleVariant ? 'Add to cart' : 'View Product'}
        </button>
      </div>
    </div>
  );
};
