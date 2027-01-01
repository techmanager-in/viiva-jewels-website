import React from 'react';
import { Link } from 'react-router-dom';
import { ViivaLogo } from './ViivaLogo';

const FOOTER_COLUMNS = [
  {
    title: 'Know',
    links: [
      { label: 'Our Story', to: '/pages/our-story' },
      { label: 'Blogs', to: '/blogs/news' },
      { label: 'Careers', to: '/pages/careers' },
    ],
  },
  {
    title: 'Viiva Promises',
    links: [
      { label: '14-Day Returns', to: '/pages/trust#returns' },
      { label: 'Free Shipping', to: '/pages/trust#free-shipping' },
      { label: 'Certifications', to: '/pages/trust#certifications' },
      { label: 'Lifetime Buyback', to: '/pages/trust#lifetime-buyback' },
      { label: 'Lifetime Exchange', to: '/pages/trust#lifetime-exchange' },
      { label: 'FPP/DPP', to: '/pages/trust#fppdpp' },
      { label: 'Gold Exchange', to: '/pages/trust#gold-exchange' },
    ],
  },
  {
    title: 'Offer T&C*',
    links: [
      { label: 'Policies', to: '/pages/policies' },
      { label: 'Book Appointment', to: '/pages/book-appointment' },
      { label: 'Contact Us', to: '/pages/contact' },
      { label: 'Offer T&C*', to: '/pages/offer-t-c' },
    ],
  },
  {
    title: 'Education',
    links: [
      { label: 'Size Guide', to: '/pages/size-guide' },
      { label: 'Jewellery Care Guide', to: '/pages/jewellery-care-guide' },
      { label: 'Know Your Diamond', to: '/pages/know-your-diamond' },
      { label: 'Know Your Gemstone', to: '/pages/know-your-gemstone' },
      { label: 'Franchise', to: '/pages/franchise' },
    ],
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#231E1A] text-[#FAF6EC] pt-12 md:pt-16 pb-24 lg:pb-8 border-t border-[#E2BC63]/30">
      <div className="page-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[12px] font-semibold text-[#E2BC63] mb-4 tracking-wider uppercase">
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-[#FAF6EC]/90 hover:text-[#E2BC63] transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Center Logo & Social Icons */}
        <div className="mt-14 mb-10 flex flex-col items-center gap-5">
          <Link to="/" aria-label="Viiva Jewels">
            <ViivaLogo variant="light" className="h-28 md:h-32 w-auto" />
          </Link>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-[#1B1815] border border-[#E2BC63]/50 text-[#E2BC63] flex items-center justify-center hover:bg-[#A67B1E] hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="w-9 h-9 rounded-full bg-[#1B1815] border border-[#E2BC63]/50 text-[#E2BC63] flex items-center justify-center hover:bg-[#A67B1E] hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="border-t border-[#E2BC63]/20 pt-5 lg:pr-20 flex flex-col md:flex-row items-center justify-between gap-3 text-[11.5px] text-[#FAF6EC]/75">
          <p>© 2027 Viiva Jewels Pvt. Ltd. · All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/policies/privacy-policy" className="hover:text-[#E2BC63]">
              · Privacy Policy
            </Link>
            <Link to="/policies/terms-of-service" className="hover:text-[#E2BC63]">
              · Terms of Use
            </Link>
            <Link to="/policies/refund-policy" className="hover:text-[#E2BC63]">
              · Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
