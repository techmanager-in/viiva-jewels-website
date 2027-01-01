import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, Clock, Phone, Search, CheckCircle2 } from 'lucide-react';
import { STORES } from '../data/catalog';
import { NewsletterSection } from '../components/NewsletterSection';

export const StoreLocatorPage: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [query, setQuery] = useState('');

  const cities = ['All', 'Pune', 'Mumbai', 'Goa', 'Maharashtra'];

  const filtered = STORES.filter((s) => {
    if (selectedCity !== 'All' && s.city !== selectedCity) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.area.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <main className="bg-white min-h-screen">
      <div className="bg-[#FAF6EC] py-10 md:py-14 border-b border-[#EFE4C8]">
        <div className="page-container text-center">
          <div className="text-[12.5px] text-[#8E8477] mb-2">
            <Link to="/" className="hover:text-[#5C4310]">Home</Link>
            <span className="mx-2">&gt;</span>
            <span className="text-[#5C4310]">Store Locator</span>
          </div>
          <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310]">
            Find a Viiva Jewels Store
          </h1>
          <p className="text-[14.5px] text-[#5C4310]/80 mt-2 max-w-xl mx-auto">
            Visit any of our 14 Viiva Jewels boutiques across Pune, Mumbai, Goa, and Maharashtra.
          </p>

          <div className="mt-6 max-w-lg mx-auto relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by City, Pincode or Locality"
              className="w-full h-12 pl-5 pr-12 rounded-full bg-white border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
            />
            <Search className="w-5 h-5 text-[#5C4310] absolute right-4 top-1/2 -translate-y-1/2" />
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCity(c)}
                className={`px-5 py-2 rounded-full text-[13.5px] transition-colors cursor-pointer ${
                  selectedCity === c
                    ? 'bg-[#A67B1E] text-white font-medium'
                    : 'bg-white text-[#5C4310] border border-[#DFD2B6] hover:bg-[#F4EAD2]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="page-container py-10 md:py-14">
        <p className="text-[13.5px] text-[#8E8477] mb-5">
          Showing {filtered.length} store{filtered.length === 1 ? '' : 's'}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((store) => (
            <div
              key={store.slug}
              className="rounded-3xl border border-[#EFE4C8] bg-white p-6 shadow-sm flex flex-col justify-between hover:border-[#A67B1E]/60 transition-colors"
            >
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F4EAD2] text-[#5C4310] mb-3">
                  {store.city}
                </span>
                <h2 className="text-[18px] font-medium text-[#1C1814]">{store.name}</h2>
                <div className="mt-3 space-y-2 text-[13.5px] text-[#5C4310]/85">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#A67B1E] shrink-0 mt-0.5" />
                    <span>{store.address}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#A67B1E] shrink-0" />
                    <span>{store.hours}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#A67B1E] shrink-0" />
                    <span>{store.phone}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EFE4C8] flex items-center gap-3">
                <Link
                  to={`/pages/${store.slug}`}
                  className="flex-1 text-center py-2.5 rounded-full bg-[#FAF6EC] hover:bg-[#A67B1E] hover:text-white text-[#1C1814] text-[13px] font-medium transition-colors"
                >
                  Store Details
                </Link>
                <Link
                  to="/pages/book-appointment"
                  className="flex-1 text-center py-2.5 rounded-full border border-[#A67B1E] text-[#A67B1E] hover:bg-[#A67B1E] hover:text-white text-[13px] font-medium transition-colors"
                >
                  Book Visit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};

export const SingleStorePage: React.FC = () => {
  const { slug = '' } = useParams();
  const store = STORES.find((s) => s.slug === slug) || STORES[0];

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container py-10 md:py-14 max-w-4xl">
        <div className="text-[12.5px] text-[#8E8477] mb-3">
          <Link to="/" className="hover:text-[#5C4310]">Home</Link>
          <span className="mx-2">&gt;</span>
          <Link to="/pages/store-list" className="hover:text-[#5C4310]">Stores</Link>
          <span className="mx-2">&gt;</span>
          <span className="text-[#5C4310]">{store.name}</span>
        </div>

        <h1 className="font-lovan text-[32px] md:text-[44px] text-[#5C4310] mb-6">{store.name}</h1>

        <div className="rounded-3xl bg-[#FAF6EC] p-6 md:p-8 border border-[#E2BC63]/50 mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3 text-[14.5px] text-[#1C1814]">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-[#A67B1E] shrink-0 mt-0.5" />
              <span>{store.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-[#A67B1E] shrink-0" />
              <span>{store.hours}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-5 h-5 text-[#A67B1E] shrink-0" />
              <span>{store.phone}</span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col justify-center gap-3">
            <Link
              to="/pages/book-appointment"
              className="text-center py-3 px-6 rounded-full bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[14px] font-medium"
            >
              Book In-Store Appointment
            </Link>
            <a
              href={store.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="text-center py-3 px-6 rounded-full border border-[#5C4310] text-[#5C4310] hover:bg-[#5C4310] hover:text-white text-[14px] font-medium"
            >
              Get Directions
            </a>
          </div>
        </div>

        <section className="space-y-4 text-[15px] text-[#5C4310]/90">
          <h2 className="font-lovan text-[28px] text-[#5C4310]">About Store</h2>
          <p>
            Viiva Jewels is a trusted destination for fine jewellery and exceptional craftsmanship. From traditional gold to contemporary diamond pieces, every Viiva Jewels boutique blends heritage artistry with modern luxury.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              'BIS-hallmarked gold jewellery',
              'Certified diamond and platinum designs',
              'Silver coins & pooja accessories',
              'Jewellery repair and customization',
              'Easy exchange & EMI options',
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-2.5 bg-[#FAF6EC] p-3.5 rounded-2xl text-[14px]">
                <CheckCircle2 className="w-4 h-4 text-[#A67B1E] shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="font-lovan text-[28px] text-[#5C4310]">Frequently Asked Questions</h2>
          <div className="space-y-3 text-[14.5px]">
            <div className="p-5 rounded-2xl border border-[#EFE4C8]">
              <p className="font-semibold text-[#1C1814]">
                Q1. What are the store timings for Viiva Jewels?
              </p>
              <p className="text-[#5C4310]/85 mt-1">
                Most Viiva Jewels boutiques operate Monday to Sunday, typically between 10:30 AM and 8:30 PM.
              </p>
            </div>
            <div className="p-5 rounded-2xl border border-[#EFE4C8]">
              <p className="font-semibold text-[#1C1814]">
                Q2. Does Viiva Jewels offer jewellery repair or customization?
              </p>
              <p className="text-[#5C4310]/85 mt-1">
                Yes, all Viiva Jewels stores provide repair services such as resizing, polishing, and made-to-order jewellery customization.
              </p>
            </div>
          </div>
        </section>
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};
