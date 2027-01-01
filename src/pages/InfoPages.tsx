import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ShieldCheck, Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { STATIC_PAGES, STORES } from '../data/catalog';
import { NewsletterSection } from '../components/NewsletterSection';

function rebrandText(txt: string): string {
  return txt
    .replace(/YOOU\s+By\s+PNG\s+Jewellers/gi, 'Viiva Jewels')
    .replace(/YOOU\s+by\s+PNG/gi, 'Viiva Jewels')
    .replace(/P\s*N\s*Gadgil\s+Jewellers\s*(Limited|Ltd)?/gi, 'Viiva Jewels Pvt. Ltd.')
    .replace(/PNG\s+Jewellers/gi, 'Viiva Jewels')
    .replace(/PNG/g, 'Viiva Jewels')
    .replace(/YOOU/g, 'Viiva Jewels')
    .replace(/https:\/\/yooubypng\.com/gi, 'https://viivajewels.com')
    .replace(/cs@yooubypng\.com/gi, 'cs@viivajewels.com')
    .replace(/customerservice@pngadgil\.com/gi, 'cs@viivajewels.com');
}

export const OurStoryPage: React.FC = () => (
  <main className="bg-white min-h-screen">
    <div className="bg-[#FAF6EC] py-12 md:py-16 border-b border-[#EFE4C8]">
      <div className="page-container max-w-4xl text-center">
        <h1 className="font-lovan text-[36px] md:text-[50px] text-[#5C4310]">Our Story</h1>
        <p className="mt-4 text-[15.5px] text-[#5C4310]/90 leading-relaxed">
          From an artisanal studio founded on ethics, artistry, and purity to a celebrated modern fine-jewellery house, the journey of Viiva Jewels blends timeless heritage craftsmanship with effortless contemporary luxury.
        </p>
      </div>
    </div>

    <div className="page-container max-w-4xl py-12 space-y-10 text-[15px] text-[#1C1814]/90 leading-relaxed">
      <p>
        Years of dedication to fine jewellery have taught us that values like trust, transparency, and certified purity are far more precious than any gemstone. At Viiva Jewels, we craft pieces designed to move seamlessly from daily moments to unforgettable milestones.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-[#FAF6EC] border border-[#E2BC63]/50">
          <h2 className="font-lovan text-[26px] text-[#5C4310] mb-2">Our Core Values</h2>
          <p className="text-[14px]">
            Inspired by trust, purity, and precision. Our master artisans and gemologists combine classic goldsmithing with fresh contemporary silhouettes.
          </p>
        </div>
        <div className="p-6 rounded-3xl bg-[#FAF6EC] border border-[#E2BC63]/50">
          <h2 className="font-lovan text-[26px] text-[#5C4310] mb-2">Vision</h2>
          <p className="text-[14px]">
            Building from rich craftsmanship and design expertise, we commit to being a preferred fine jewellery house delighting our patrons worldwide.
          </p>
        </div>
        <div className="p-6 rounded-3xl bg-[#FAF6EC] border border-[#E2BC63]/50">
          <h2 className="font-lovan text-[26px] text-[#5C4310] mb-2">Mission</h2>
          <p className="text-[14px]">
            Offering a curated range of 9KT, 14KT, 18KT, and 22KT gold &amp; certified diamond designs — making boutique and online jewellery shopping effortless.
          </p>
        </div>
      </div>
    </div>

    <NewsletterSection heading="Join the Viiva Jewels Community Today" />
  </main>
);

export const TrustPage: React.FC = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  const pillars = [
    {
      id: 'returns',
      title: '14-Day Returns',
      body: "Viiva Jewels offers a 14-day Return Policy on all jewellery purchases within India. The entire amount is refunded to your account within 10 working days of receiving the return.",
    },
    {
      id: 'free-shipping',
      title: 'Free Shipping',
      body: 'Complimentary insured shipping on all online purchases from Viiva Jewels within India, including returns or exchanges within 14 days.',
    },
    {
      id: 'certifications',
      title: 'Certifications',
      body: 'Every gold piece is BIS Hallmarked. Diamonds in Viiva Jewels collections come with GSI (Gemological Science International) authenticity certificates, and solitaires carry GIA certification.',
    },
    {
      id: 'lifetime-buyback',
      title: 'Lifetime Buyback',
      body: 'We offer a Lifetime Buyback Policy on all Viiva Jewels purchases within India so you have complete freedom to upgrade your collection at fair market rates.',
    },
    {
      id: 'lifetime-exchange',
      title: 'Lifetime Exchange',
      body: 'Your jewellery, along with the original invoice and diamond certificate, can be exchanged anytime based on prevailing market value as per policy.',
    },
    {
      id: 'fppdpp',
      title: 'FPP/DPP',
      body: 'Viiva Jewels offers flexible gold saving plans (FPP and DPP) helping patrons accumulate value effortlessly towards their dream designs.',
    },
    {
      id: 'gold-exchange',
      title: 'Gold Exchange',
      body: 'Viiva Jewels offers transparent storewide exchange value for 22KT old gold verified on our 100% accurate Karat Meter.',
    },
  ];

  return (
    <main className="bg-white min-h-screen">
      <div className="bg-[#FAF6EC] py-12 border-b border-[#EFE4C8] text-center">
        <div className="page-container max-w-3xl">
          <h1 className="font-lovan text-[36px] md:text-[50px] text-[#5C4310]">Viiva Promises</h1>
          <p className="mt-2 text-[16px] text-[#5C4310]/85">Guaranteed Purity, Transparency &amp; Care</p>
        </div>
      </div>

      <div className="page-container max-w-4xl py-12 space-y-6">
        {pillars.map((p) => (
          <section
            key={p.id}
            id={p.id}
            className="p-6 md:p-8 rounded-3xl border border-[#EFE4C8] bg-white shadow-sm scroll-mt-28"
          >
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheck className="w-6 h-6 text-[#A67B1E]" />
              <h2 className="font-lovan text-[26px] text-[#5C4310]">{p.title}</h2>
            </div>
            <p className="text-[14.5px] text-[#1C1814]/85 leading-relaxed">{p.body}</p>
          </section>
        ))}
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};

export const PoliciesPage: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const policyEntries = Object.entries(STATIC_PAGES.policies) as [string, string][];
  const tabs = [
    'Return Policy',
    'Refund Policy',
    'Exchange Policy',
    'Cancellation Policy',
    'Schemes Policies',
    'Buyback Policy',
    'Disclaimer Policy',
    'Privacy Policy',
    'Terms and Conditions',
    'Shipping Policies',
    'Grievances',
  ];

  const [activeTab, setActiveTab] = useState(initialTab || 'Return Policy');

  const getTabContent = (tab: string): string => {
    if (tab === 'Return Policy') return rebrandText(STATIC_PAGES.returnPolicyFull);
    if (tab === 'Refund Policy') return rebrandText(STATIC_PAGES.refundPolicy || STATIC_PAGES.returnPolicyFull);
    if (tab === 'Privacy Policy') return rebrandText(STATIC_PAGES.privacyPolicy || STATIC_PAGES.policies['Privacy Policy'] || '');
    if (tab === 'Terms and Conditions') return rebrandText(STATIC_PAGES.termsOfService || 'All purchases made on Viiva Jewels are governed by Viiva Jewels Pvt. Ltd. terms and Indian jurisdiction (Pune).');
    if (tab === 'Shipping Policies') return 'Viiva Jewels provides complimentary, 100% insured Pan-India shipping via trusted logistics partners. Orders are dispatched within the timeline specified on each product page (typically 15–21 days for made-to-order pieces or 48 hours for ready-to-ship designs).';
    if (tab === 'Grievances') return 'For any grievances or escalation, please write to our Grievance Officer at cs@viivajewels.com or call +1800 233 5005 / +91 8669660639 (Mon–Sun, 10:00 AM to 7:00 PM).';
    const match = policyEntries.find(([k]) => k === tab);
    return rebrandText(match?.[1] || 'Details governed by Viiva Jewels Pvt. Ltd. standard policy.');
  };

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container py-10 md:py-14 max-w-5xl">
        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-8">
          Policies
        </h1>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-[13px] transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#A67B1E] text-white font-medium'
                  : 'bg-[#FAF6EC] text-[#5C4310] hover:bg-[#F4EAD2]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-[#EFE4C8] bg-[#FFFDF8] p-6 md:p-10 shadow-sm">
          <h2 className="font-lovan text-[28px] text-[#5C4310] mb-4">{activeTab}</h2>
          <p className="text-[14.5px] text-[#1C1814]/90 leading-relaxed whitespace-pre-line">
            {getTabContent(activeTab)}
          </p>
        </div>
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container py-10 md:py-14 max-w-5xl">
        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center">
          We'd Love to Hear from You!
        </h1>
        <p className="text-center text-[15px] text-[#5C4310]/80 mt-2 max-w-2xl mx-auto">
          From choosing an engagement ring or gift to providing in-store appointments and styling advice, our Viiva Jewels client experts are pleased to assist you.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-5 bg-[#FAF6EC] p-7 rounded-3xl border border-[#E2BC63]/50">
            <div>
              <h2 className="font-semibold text-[#5C4310] text-[15px] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A67B1E]" /> Corporate Office Address
              </h2>
              <p className="text-[14px] text-[#1C1814] mt-1">
                Viiva Jewels Pvt. Ltd., 694, Narayan Peth, Laxmi Road, Pune 411030, Maharashtra, India
              </p>
            </div>
            <div>
              <h2 className="font-semibold text-[#5C4310] text-[15px] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A67B1E]" /> Marketing / e-Commerce / Studio
              </h2>
              <p className="text-[14px] text-[#1C1814] mt-1">
                Viiva Classic, Baner Balewadi Road, Pune, Maharashtra – 411045
              </p>
            </div>
            <div className="pt-2 space-y-2 text-[14px]">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#A67B1E]" />
                <span><strong>Call Us:</strong> 18002335005, 8669660639</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#A67B1E]" />
                <span><strong>Business Hours:</strong> Monday - Sunday : 10:00 AM to 7:00 PM</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#A67B1E]" />
                <span><strong>Write Us:</strong> cs@viivajewels.com</span>
              </p>
            </div>
          </div>

          <div className="p-7 rounded-3xl border border-[#EFE4C8]">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-3" />
                <h3 className="font-lovan text-[26px] text-[#5C4310]">Message Received</h3>
                <p className="text-[14px] text-[#5C4310]/85 mt-1">
                  Our Viiva Jewels client care specialist will respond within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-3.5"
              >
                <h2 className="font-lovan text-[26px] text-[#5C4310] mb-2">Send a Message</h2>
                <input
                  required
                  placeholder="Your Name"
                  className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                />
                <input
                  placeholder="Phone Number"
                  className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="How can we assist you?"
                  className="w-full p-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[14px] font-medium cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};

export const OfferTcPage: React.FC = () => (
  <main className="bg-white min-h-screen">
    <div className="page-container max-w-3xl py-12">
      <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-6">
        Offer T&amp;C
      </h1>
      <div className="rounded-3xl bg-[#FAF6EC] p-7 md:p-10 border border-[#E2BC63]/50 text-[14.5px] leading-relaxed text-[#1C1814] whitespace-pre-line">
        {rebrandText(STATIC_PAGES.offerTc)}
      </div>
    </div>
    <NewsletterSection heading="Join the Viiva Jewels Community Today" />
  </main>
);

export const CareersPage: React.FC = () => {
  const [appliedRole, setAppliedRole] = useState<string | null>(null);
  const roles = [
    { title: 'Area Business Manager – Pune', qual: 'Graduate', exp: '15 to 20 years of Jewellery experience', req: '1610' },
    { title: 'Manager – Secretarial', qual: 'CS Complete', exp: '6 to 7 years of experience in CS role in listed entity', req: '1807' },
    { title: 'Manager – L&D', qual: 'Post Graduation', exp: '7 to 8 years of experience in L&D', req: '1692' },
    { title: 'Manager – Taxation', qual: 'CA compulsory', exp: '5 to 6 years of experience in taxation', req: '1825' },
    { title: 'Manager – Estate Management', qual: 'Graduate', exp: '5 to 6 years of experience of property handling', req: '1870' },
    { title: 'Officer – L&D', qual: 'Post Graduation', exp: '4 to 5 years of experience of Product and Process training', req: '1863' },
    { title: 'Associate – Graphic Designer', qual: 'BFA', exp: "3 to 4 years’ experience as Graphic Designer", req: '1864' },
  ];

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container max-w-5xl py-12">
        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-4">
          Careers at Viiva Jewels
        </h1>
        <p className="text-center text-[15px] text-[#5C4310]/85 max-w-3xl mx-auto">
          Known for purity, surety &amp; bespoke jewellery design, Viiva Jewels brings together craftspeople, gemologists, and digital storytellers.
        </p>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
          {[
            ['A', 'Act with integrity'],
            ['B', 'Be collaborative'],
            ['C', 'Customer Centric'],
            ['D', 'Drive Excellence'],
            ['E', 'Engage with society'],
          ].map(([letter, text]) => (
            <div key={letter} className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#E2BC63]/50">
              <p className="font-lovan text-[32px] text-[#A67B1E] leading-none">{letter}</p>
              <p className="text-[12.5px] font-medium text-[#5C4310] mt-1.5">{text}</p>
            </div>
          ))}
        </div>

        <h2 className="font-lovan text-[28px] text-[#5C4310] mt-12 mb-4">Open Positions</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#EFE4C8]">
          <table className="w-full text-left text-[13.5px]">
            <thead className="bg-[#FAF6EC] text-[#5C4310]">
              <tr>
                <th className="p-4 font-semibold">Name of the Position</th>
                <th className="p-4 font-semibold">Qualification</th>
                <th className="p-4 font-semibold">Years of Experience</th>
                <th className="p-4 font-semibold">Req #</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE4C8]">
              {roles.map((r) => (
                <tr key={r.req} className="hover:bg-[#FAF6EC]/60">
                  <td className="p-4 font-medium text-[#1C1814]">{r.title}</td>
                  <td className="p-4 text-[#5C4310]">{r.qual}</td>
                  <td className="p-4 text-[#5C4310]">{r.exp}</td>
                  <td className="p-4 text-[#8E8477]">{r.req}</td>
                  <td className="p-4 text-right">
                    <button
                      type="button"
                      onClick={() => setAppliedRole(r.title)}
                      className="px-4 py-1.5 rounded-full bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[12px] cursor-pointer"
                    >
                      {appliedRole === r.title ? 'Applied ✓' : 'Apply'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};

export const FranchisePage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container max-w-4xl py-12">
        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-8">
          Why Partner with Viiva Jewels?
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            'Trust & Craftsmanship',
            'Fashion Forward',
            'Certified Jewellery',
            'Minimum Investment',
          ].map((item) => (
            <div key={item} className="p-6 rounded-3xl bg-[#FAF6EC] border border-[#E2BC63]/50 text-center">
              <p className="font-lovan text-[22px] text-[#5C4310]">{item}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-[#EFE4C8] p-7 md:p-10 max-w-xl mx-auto">
          {submitted ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <h2 className="font-lovan text-[26px] text-[#5C4310]">Franchise Inquiry Submitted</h2>
              <p className="text-[14px] text-[#5C4310]/85 mt-1">
                Our business expansion team will reach out shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-3.5"
            >
              <h2 className="font-lovan text-[26px] text-[#5C4310] text-center mb-2">
                Franchise Inquiry Form
              </h2>
              <input required placeholder="Full Name" className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px]" />
              <input required type="email" placeholder="Email Address" className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px]" />
              <input required placeholder="City & State" className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px]" />
              <input required placeholder="Mobile Number" className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px]" />
              <button type="submit" className="w-full py-3 rounded-full bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[14px] font-medium cursor-pointer">
                Submit Application
              </button>
            </form>
          )}
        </div>
      </div>
      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};

export const BookAppointmentPage: React.FC = () => {
  const [booked, setBooked] = useState(false);
  const [selectedStore, setSelectedStore] = useState(STORES[0].name);
  const [date, setDate] = useState('2027-01-05');
  const [slot, setSlot] = useState('11:30 AM');

  return (
    <main className="bg-white min-h-screen">
      <div className="page-container max-w-4xl py-12">
        <h1 className="font-lovan text-[34px] md:text-[46px] text-[#5C4310] text-center mb-3">
          Book an In-Store Appointment
        </h1>
        <p className="text-center text-[15px] text-[#5C4310]/85 mb-10">
          How does it work
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {[
            ['Step 1', 'Fill out the form and choose the desired Viiva Jewels boutique with the date and time you intend to visit.'],
            ['Step 2', 'Our store manager will call you to confirm your visit and direct you to the boutique address.'],
            ['Step 3', "Our Jewellery Expert will individually guide you through the designs you wish to explore. It's complimentary, with zero pressure to buy!"],
          ].map(([step, text]) => (
            <div key={step} className="p-6 rounded-3xl bg-[#FAF6EC] border border-[#E2BC63]/50">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#A67B1E]">{step}</p>
              <p className="text-[14px] text-[#1C1814] mt-2 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="max-w-xl mx-auto rounded-3xl border border-[#EFE4C8] p-7 md:p-9 shadow-sm">
          {booked ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <h2 className="font-lovan text-[28px] text-[#5C4310]">Appointment Scheduled!</h2>
              <p className="text-[14px] text-[#1C1814] mt-2">
                {selectedStore} on {date} at {slot}. Our boutique manager will confirm shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setBooked(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-[13px] font-medium text-[#5C4310] mb-1">Select Store</label>
                <select
                  value={selectedStore}
                  onChange={(e) => setSelectedStore(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px]"
                >
                  {STORES.map((s) => (
                    <option key={s.slug} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] font-medium text-[#5C4310] mb-1">Preferred Date</label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full h-11 px-3 rounded-xl border border-[#DFD2B6] text-[14px]" />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#5C4310] mb-1">Time Slot</label>
                  <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full h-11 px-3 rounded-xl border border-[#DFD2B6] text-[14px]">
                    <option>11:30 AM</option>
                    <option>02:00 PM</option>
                    <option>04:30 PM</option>
                    <option>06:30 PM</option>
                  </select>
                </div>
              </div>
              <input required placeholder="Your Name" className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px]" />
              <input required placeholder="Mobile Number" className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px]" />
              <button type="submit" className="w-full py-3.5 rounded-full bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[14px] font-medium cursor-pointer">
                Confirm Appointment
              </button>
            </form>
          )}
        </div>
      </div>

      <NewsletterSection heading="Join the Viiva Jewels Community Today" />
    </main>
  );
};
