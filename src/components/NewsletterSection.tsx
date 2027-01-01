import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface NewsletterSectionProps {
  heading?: string;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({
  heading = 'Join Viiva Jewels Today',
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="page-container">
        <div className="rounded-[24px] md:rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-md border border-[#E8DEC5]">
          <div className="lg:col-span-5 bg-[#2C2723] flex items-center justify-center p-6 min-h-[280px]">
            <img
              src="/viiva-logo.jpg"
              alt="Viiva Jewels Signature Emblem"
              className="w-full max-w-[320px] h-auto object-contain rounded-2xl"
              loading="lazy"
            />
          </div>

          <div className="lg:col-span-7 bg-[#F4EAD2] px-6 sm:px-10 md:px-14 py-10 md:py-14 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
            <h2 className="font-lovan text-[32px] md:text-[42px] leading-tight text-[#1C1814]">
              {heading}
            </h2>
            <p className="mt-3 text-[14.5px] md:text-[15.5px] text-[#5C4310]/90 max-w-lg">
              Stay in the loop with our latest gold &amp; diamond collections, exclusive privileges, and offers — straight to your inbox.
            </p>

            {subscribed ? (
              <div className="mt-6 bg-white/90 text-[#5C4310] px-6 py-3.5 rounded-full text-[14px] font-medium border border-[#A67B1E]/30">
                Thank you for subscribing to the Viiva Jewels community!
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 w-full max-w-lg flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 h-12 px-5 rounded-full bg-white/95 border border-[#A67B1E]/35 text-[#1C1814] placeholder-[#8E8477] text-[14px] outline-none focus:border-[#A67B1E]"
                />
                <button
                  type="submit"
                  className="h-12 px-8 rounded-full bg-[#2C2723] hover:bg-[#A67B1E] text-[#FAF6EC] text-[14.5px] font-medium transition-colors cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}

            <p className="mt-4 text-[12px] text-[#1C1814]/80">
              You can unsubscribe anytime. For more details read our{' '}
              <Link to="/policies/privacy-policy" className="underline hover:text-[#A67B1E]">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
