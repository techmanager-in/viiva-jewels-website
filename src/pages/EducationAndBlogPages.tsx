import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { STATIC_PAGES, HOMEPAGE_ASSETS } from '../data/catalog';
import { NewsletterSection } from '../components/NewsletterSection';

const RING_SIZES = [
  ['1', '1.61', '40.8', '0.51', '13.0'],
  ['4', '1.73', '44.0', '0.55', '14.0'],
  ['7', '1.86', '47.1', '0.59', '15.0'],
  ['10', '1.97', '50.0', '0.63', '15.9'],
  ['12', '2.04', '51.8', '0.65', '16.5'],
  ['14', '2.13', '54.0', '0.68', '17.2'],
  ['16', '2.20', '55.9', '0.70', '17.8'],
  ['18', '2.28', '57.8', '0.72', '18.4'],
  ['20', '2.36', '60.0', '0.75', '19.1'],
  ['22', '2.44', '61.9', '0.78', '19.7'],
  ['24', '2.51', '63.8', '0.80', '20.3'],
  ['26', '2.60', '66.0', '0.83', '21.0'],
  ['28', '2.67', '67.9', '0.85', '21.6'],
  ['30', '2.76', '70.1', '0.88', '22.3'],
];

const BANGLE_SIZES = [
  ['2-2', '6.67', '169.4', '2.125', '54.0'],
  ['2-4', '7.06', '179.3', '2.250', '57.2'],
  ['2-6', '7.46', '189.5', '2.375', '60.3'],
  ['2-8', '7.85', '199.4', '2.500', '63.5'],
  ['2-10', '8.25', '209.6', '2.625', '66.7'],
  ['3-0', '9.42', '239.3', '3.000', '76.3'],
];

export const SizeGuidePage: React.FC = () => {
  const [tab, setTab] = useState<'ring' | 'bangle'>('ring');

  return (
    <main className="bg-white min-h-screen">
      <div className="w-full h-56 md:h-72 overflow-hidden relative bg-[#2C2723]">
        <img
          src={HOMEPAGE_ASSETS.usp.bg}
          alt="Size Guide"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1B1815]/70 flex items-center justify-center">
          <h1 className="font-lovan text-[38px] md:text-[52px] text-[#E2BC63]">Size Guide</h1>
        </div>
      </div>

      <div className="page-container max-w-4xl py-10 md:py-14">
        <div className="flex justify-center gap-3 mb-8">
          <button
            type="button"
            onClick={() => setTab('ring')}
            className={`px-7 py-2.5 rounded-full text-[14px] font-medium cursor-pointer ${
              tab === 'ring' ? 'bg-[#A67B1E] text-white' : 'bg-[#FAF6EC] text-[#5C4310]'
            }`}
          >
            Ring Size
          </button>
          <button
            type="button"
            onClick={() => setTab('bangle')}
            className={`px-7 py-2.5 rounded-full text-[14px] font-medium cursor-pointer ${
              tab === 'bangle' ? 'bg-[#A67B1E] text-white' : 'bg-[#FAF6EC] text-[#5C4310]'
            }`}
          >
            Bangles Size
          </button>
        </div>

        {tab === 'ring' ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="bg-[#FAF6EC] p-6 rounded-3xl border border-[#E2BC63]/50">
                <h2 className="font-lovan text-[26px] text-[#5C4310] mb-2">How to measure your finger size</h2>
                <p className="text-[14px] text-[#1C1814]/85 leading-relaxed">
                  Cut a thin strip of paper or thread, wrap it around the base of your finger, mark where it meets, and measure the length with a ruler in mm. Compare with the Indian Ring Size Chart below.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="https://yooubypng.com/cdn/shop/files/Procedure_1_600x600.webp?v=1783977119"
                  alt="Step 1"
                  className="rounded-2xl border border-[#EFE4C8]"
                />
                <img
                  src="https://yooubypng.com/cdn/shop/files/Procedure_1_step_2_600x600.webp?v=1783977119"
                  alt="Step 2"
                  className="rounded-2xl border border-[#EFE4C8]"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#EFE4C8]">
              <table className="w-full text-center text-[13.5px]">
                <thead className="bg-[#FAF6EC] text-[#5C4310]">
                  <tr>
                    <th className="p-3.5">Indian Size</th>
                    <th className="p-3.5">Circumference (In)</th>
                    <th className="p-3.5">Circumference (MM)</th>
                    <th className="p-3.5">Diameter (In)</th>
                    <th className="p-3.5">Diameter (MM)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE4C8]">
                  {RING_SIZES.map((row) => (
                    <tr key={row[0]}>
                      <td className="p-3 font-semibold text-[#5C4310]">{row[0]}</td>
                      <td className="p-3">{row[1]}</td>
                      <td className="p-3">{row[2]}</td>
                      <td className="p-3">{row[3]}</td>
                      <td className="p-3">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[#EFE4C8]">
            <table className="w-full text-center text-[13.5px]">
              <thead className="bg-[#FAF6EC] text-[#5C4310]">
                <tr>
                  <th className="p-3.5">Bangle Size</th>
                  <th className="p-3.5">Circumference (In)</th>
                  <th className="p-3.5">Circumference (MM)</th>
                  <th className="p-3.5">Inner Diameter (In)</th>
                  <th className="p-3.5">Inner Diameter (MM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE4C8]">
                {BANGLE_SIZES.map((row) => (
                  <tr key={row[0]}>
                    <td className="p-3 font-semibold text-[#5C4310]">{row[0]}</td>
                    <td className="p-3">{row[1]}</td>
                    <td className="p-3">{row[2]}</td>
                    <td className="p-3">{row[3]}</td>
                    <td className="p-3">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};

export const CareGuidePage: React.FC = () => (
  <main className="bg-white min-h-screen">
    <div className="page-container max-w-4xl py-12">
      <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-3">
        Jewellery Care Guide
      </h1>
      <p className="text-center text-[15px] text-[#5C4310]/85 mb-10">
        How to handle your fine jewellery?
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          'Put on your jewellery after you’ve applied your cosmetics like creams and perfumes.',
          'Every piece of jewellery should be stored separately, preferably lined with cloth or velvet.',
          'Get your jewellery washed to get rid of unwanted dirt from time to time.',
        ].map((tip, i) => (
          <div key={i} className="p-7 rounded-3xl bg-[#FAF6EC] border border-[#E2BC63]/50">
            <span className="font-lovan text-[32px] text-[#A67B1E]">0{i + 1}</span>
            <p className="text-[14.5px] text-[#1C1814] mt-2 leading-relaxed">{tip}</p>
          </div>
        ))}
      </div>
    </div>
    <NewsletterSection heading="Join the Viiva Jewels Community Today" />
  </main>
);

export const KnowYourDiamondPage: React.FC = () => (
  <main className="bg-white min-h-screen">
    {STATIC_PAGES.diamondImages[0] && (
      <img src={STATIC_PAGES.diamondImages[0]} alt="Diamond Guide" className="w-full h-auto object-cover" />
    )}

    <div className="page-container max-w-4xl py-12 space-y-10">
      <div className="text-center">
        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310]">Diamond Guide</h1>
        <p className="mt-3 text-[15px] text-[#1C1814]/85 leading-relaxed">
          {STATIC_PAGES.diamondText[3]}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[
          ['Cut', 'Determines how well a diamond reflects light — unlocking brilliance, fire, and scintillation.'],
          ['Color', 'Graded from D (colorless) to Z. Viiva Jewels diamonds are curated in bright FG and GH grades.'],
          ['Clarity', 'Measures natural inclusions. We offer VVS, VS, and SI certified clarity options.'],
          ['Carat Weight', 'The standard unit of weight for diamonds (1 carat = 200 milligrams).'],
        ].map(([title, desc]) => (
          <div key={title} className="p-6 rounded-3xl bg-[#FAF6EC] border border-[#E2BC63]/50">
            <h2 className="font-lovan text-[26px] text-[#5C4310] mb-1.5">{title}</h2>
            <p className="text-[14px] text-[#1C1814]/85">{desc}</p>
          </div>
        ))}
      </div>

      {STATIC_PAGES.diamondImages[1] && (
        <img src={STATIC_PAGES.diamondImages[1]} alt="Diamond 4Cs" className="w-full rounded-3xl" />
      )}
    </div>
    <NewsletterSection heading="Join the Viiva Jewels Community Today" />
  </main>
);

const BIRTHSTONE_DETAILS: Record<string, string> = {
  garnet: 'Garnet (January) symbolizes protection, strength, and lasting friendship.',
  amethyst: 'Amethyst (February) is cherished for calm clarity and royal violet hues.',
  'aquamarine and bloodstone': 'Aquamarine (March) evokes serene ocean blues and courage.',
  diamond: 'Diamond (April) is the forever gem of brilliance, clarity, and strength.',
  emerald: 'Emerald (May) is the royal green gemstone of renewal and prosperity.',
  'pearl, alexandrite and moonstone': 'Pearl (June) brings timeless luminous elegance.',
  ruby: 'Ruby (July) is the romantic crimson gem of passion and vitality.',
  'peridot, spinel and sardonyx': 'Peridot (August) radiates fresh olive-green warmth.',
  sapphire: 'Sapphire (September) signifies wisdom, serenity, and prosperity.',
  'opal and tourmaline': 'Opal & Tourmaline (October) celebrate creativity and color.',
  'topaz and citrine': 'Topaz & Citrine (November) bring golden warmth and joy.',
  'tanzanite, turquoise and zircon': 'Tanzanite & Turquoise (December) inspire fortune and reflection.',
};

export const KnowYourGemstonePage: React.FC = () => {
  const birthstones = STATIC_PAGES.gemstoneBirthstones;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = birthstones[selectedIdx];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container max-w-5xl py-12 space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310]">Know Your Gemstone</h1>
          <p className="mt-3 text-[15px] text-[#1C1814]/85 leading-relaxed">
            Gemstones are minerals, rocks, or organic materials prized for appeal, toughness, and rarity. All gemstones at Viiva Jewels are examined by expert gemologists and backed by leading certificates (IGI, GTL, GIA, GRS).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            ['Ruby', 'The Romantic Gem — prized for rich crimson hue and royal heritage.'],
            ['Emerald', 'The Original Royal — coveted for its lush, versatile green glow.'],
            ['Diamond', 'The Forever Gem — highest brilliance and hardness on Earth.'],
            ['Sapphire', 'The Prosperity Gem — timeless deep blue clarity and wisdom.'],
          ].map(([name, desc]) => (
            <div key={name} className="p-6 rounded-3xl bg-[#FAF6EC] border border-[#E2BC63]/50">
              <h2 className="font-lovan text-[24px] text-[#5C4310] mb-1.5">{name}</h2>
              <p className="text-[13.5px] text-[#1C1814]/85">{desc}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="font-lovan text-[28px] text-[#5C4310] text-center mb-6">
            Birthstones by Month
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {birthstones.map((b, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedIdx(i)}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  i === selectedIdx
                    ? 'border-[#A67B1E] bg-[#FAF6EC] shadow-sm'
                    : 'border-[#EFE4C8] bg-white hover:bg-[#FAF6EC]/60'
                }`}
              >
                <img src={b.src} alt={b.alt} className="w-12 h-12 mx-auto object-contain" />
                <p className="text-[12.5px] font-medium text-[#5C4310] mt-1.5">{months[i]}</p>
              </button>
            ))}
          </div>

          {active && (
            <div className="mt-6 p-6 rounded-3xl bg-[#F4EAD2]/65 border border-[#E2BC63]/50 flex flex-col sm:flex-row items-center gap-5">
              <img src={active.src} alt={active.alt} className="w-20 h-20 object-contain shrink-0" />
              <div>
                <p className="text-[12px] uppercase tracking-wider text-[#A67B1E] font-semibold">
                  {months[selectedIdx]} Birthstone
                </p>
                <h3 className="font-lovan text-[26px] text-[#5C4310] capitalize">{active.alt}</h3>
                <p className="text-[14px] text-[#1C1814]/85 mt-1">
                  {BIRTHSTONE_DETAILS[active.alt.replace(/\u00a0/g, ' ').toLowerCase()] ||
                    'Certified natural birthstone curated by Viiva Jewels expert gemologists.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};

export const BlogsPage: React.FC = () => {
  const { slug } = useParams();
  const articles = STATIC_PAGES.articles;
  const activeArticle = slug ? articles.find((a) => a.slug === slug) : null;

  if (activeArticle) {
    return (
      <main className="bg-white min-h-screen">
        <article className="page-container max-w-3xl py-12">
          <Link to="/blogs/news" className="text-[13px] text-[#A67B1E] hover:underline">
            ← Back to all stories
          </Link>
          <h1 className="font-lovan text-[32px] md:text-[42px] text-[#5C4310] mt-4 mb-6 leading-tight">
            {activeArticle.slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
          </h1>
          <img src={activeArticle.img} alt={activeArticle.slug} className="w-full rounded-3xl mb-6" />
          <p className="text-[15.5px] text-[#1C1814]/90 leading-relaxed">{activeArticle.rawText}</p>
        </article>
        <NewsletterSection heading="Join the Viiva Jewels Community Today" />
      </main>
    );
  }

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container py-12">
        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-10">
          Viiva Jewels Journal &amp; Stories
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((art) => (
            <Link
              key={art.slug}
              to={`/blogs/news/${art.slug}`}
              className="yoou-card overflow-hidden flex flex-col group"
            >
              <div className="aspect-[16/10] bg-[#FAF6EC] overflow-hidden">
                <img
                  src={art.img}
                  alt={art.slug}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-[14px] text-[#1C1814] leading-relaxed line-clamp-4">{art.rawText}</p>
                <span className="mt-4 inline-block text-[13px] font-medium text-[#A67B1E]">
                  Read Article →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};
