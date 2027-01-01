import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Heart,
  MessageCircle,
  Send,
  Home,
  LayoutGrid,
  TrendingUp,
  User,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  PRODUCTS_BY_HANDLE,
  HEADER_NAV,
  formatINRDecimal,
  formatINR,
} from '../data/catalog';
import { ViivaLogo } from './ViivaLogo';

export const Overlays: React.FC = () => {
  const {
    cart,
    cartTotal,
    updateQty,
    removeFromCart,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    wishlist,
    toggleWishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    addToCart,
    isChatOpen,
    setIsChatOpen,
    isWelcomeOpen,
    setIsWelcomeOpen,
    isAccountOpen,
    setIsAccountOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    setIsMetalRatesOpen,
  } = useStore();

  const [welcomeEmail, setWelcomeEmail] = useState('');
  const [welcomeDone, setWelcomeDone] = useState(false);

  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      from: 'bot',
      text: 'Welcome to Viiva Jewels! Ask us about 9KT collections, diamond certification, ring sizes, or Wedding Style Fest offers (up to 25% off making charges).',
    },
  ]);

  const [accountEmail, setAccountEmail] = useState('');
  const [accountSignedIn, setAccountSignedIn] = useState(false);

  const [orderPlaced, setOrderPlaced] = useState<string | null>(null);
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Pune',
    pincode: '411004',
  });

  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  const dismissWelcome = () => {
    setIsWelcomeOpen(false);
    try {
      sessionStorage.setItem('yoou_welcome_dismissed', '1');
    } catch {}
  };

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = chatInput.trim();
    if (!msg) return;
    const lower = msg.toLowerCase();
    let reply =
      'Thank you for reaching out! Our Viiva Jewels experts are available Mon–Sun, 10 AM – 7 PM on 1800 233 5005 or cs@viivajewels.com.';
    if (lower.includes('offer') || lower.includes('discount')) {
      reply =
        'The Wedding Style Fest Offer gives you up to 25% off on all Jewellery Making Charges plus a special gift on every order, auto-applied at checkout!';
    } else if (lower.includes('return') || lower.includes('exchange')) {
      reply =
        'Viiva Jewels offers 14-Day 100% Returns with complimentary pickup, plus Lifetime Exchange & Lifetime Buyback across all boutiques.';
    } else if (lower.includes('9kt') || lower.includes('gold')) {
      reply =
        'Our Signature 9KT Gold collection features lightweight, BIS-hallmarked everyday pieces starting under ₹8,000. Today’s 9K Gold rate is ₹4,798/g.';
    }
    setChatMessages((prev) => [...prev, { from: 'user', text: msg }, { from: 'bot', text: reply }]);
    setChatInput('');
  };

  return (
    <>
      {/* 1. Cart Slide-Over Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-[440px] bg-white h-full shadow-2xl flex flex-col z-10">
            <div className="px-6 py-5 border-b border-[#EFE4C8] flex items-center justify-between">
              <h2 className="text-[22px] font-normal text-[#1C1814]">Your cart</h2>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-1 text-[#5C4310] hover:text-[#A67B1E] cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ViivaLogo variant="gold" className="h-16 w-auto mb-3 opacity-85" />
                  <p className="font-lovan text-[26px] text-[#5C4310] mb-2">Your cart is empty</p>
                  <p className="text-[14px] text-[#8E8477] mb-6">
                    Explore Viiva Jewels 9KT Gold, Diamond Rings, and Everyday Essentials.
                  </p>
                  <Link
                    to="/collections/all-jewellery"
                    onClick={() => setIsCartOpen(false)}
                    className="bg-[#A67B1E] text-white px-7 py-2.5 rounded-full text-[13px] font-medium tracking-wide uppercase hover:bg-[#2C2723] transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.key} className="flex gap-4 pb-4 border-b border-[#EFE4C8]">
                    <Link
                      to={`/products/${item.productHandle}`}
                      onClick={() => setIsCartOpen(false)}
                      className="w-20 h-20 rounded-xl overflow-hidden bg-[#FAF6EC] shrink-0"
                    >
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/products/${item.productHandle}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-[14px] text-[#1C1814] hover:text-[#A67B1E] line-clamp-1 font-normal"
                        >
                          {item.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="text-[#8E8477] hover:text-[#A67B1E] shrink-0 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-[12px] text-[#8E8477] mt-0.5">{item.variantTitle}</p>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[14px] font-semibold text-[#1C1814]">
                            {formatINRDecimal(item.price * item.quantity)}
                          </p>
                          {item.compareAtPrice > item.price && (
                            <p className="text-[12px] text-[#8E8477] line-through">
                              {formatINRDecimal(item.compareAtPrice * item.quantity)}
                            </p>
                          )}
                        </div>

                        <div className="inline-flex items-center border border-[#D9C79E] rounded-md h-8">
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, -1)}
                            className="px-2.5 text-[#5C4310] hover:bg-[#FAF6EC] h-full cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-[13px] text-[#1C1814]">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, 1)}
                            className="px-2.5 text-[#5C4310] hover:bg-[#FAF6EC] h-full cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-[#EFE4C8] bg-white">
                <div className="flex items-center justify-between text-[15px] mb-1">
                  <span className="text-[#1C1814]">Estimated total</span>
                  <span className="text-[17px] font-semibold text-[#1C1814]">
                    {formatINRDecimal(cartTotal)}
                  </span>
                </div>
                <p className="text-[12px] text-[#8E8477] mb-4">
                  Taxes included. Discounts and shipping calculated at checkout.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    setOrderPlaced(null);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[13px] font-medium tracking-wider uppercase transition-colors cursor-pointer"
                >
                  CHECKOUT
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Wishlist Slide-Over */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsWishlistOpen(false)} />
          <div className="relative w-full max-w-[420px] bg-white h-full shadow-2xl flex flex-col z-10">
            <div className="px-6 py-5 border-b border-[#EFE4C8] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#A67B1E] fill-[#A67B1E]" />
                <h2 className="text-[20px] font-normal text-[#1C1814]">My Wishlist ({wishlist.length})</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                className="p-1 text-[#5C4310] cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlist.length === 0 ? (
                <div className="text-center py-16">
                  <p className="font-lovan text-[24px] text-[#5C4310] mb-2">No saved pieces yet</p>
                  <p className="text-[13.5px] text-[#8E8477]">
                    Tap the heart icon on any jewellery design to save it here.
                  </p>
                </div>
              ) : (
                wishlist.map((handle) => {
                  const p = PRODUCTS_BY_HANDLE.get(handle);
                  if (!p) return null;
                  return (
                    <div key={handle} className="flex gap-3.5 pb-4 border-b border-[#EFE4C8]">
                      <Link
                        to={`/products/${p.handle}`}
                        onClick={() => setIsWishlistOpen(false)}
                        className="w-20 h-20 rounded-xl overflow-hidden bg-[#FAF6EC] shrink-0"
                      >
                        <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/products/${p.handle}`}
                          onClick={() => setIsWishlistOpen(false)}
                          className="text-[13.5px] text-[#1C1814] line-clamp-1 hover:text-[#A67B1E]"
                        >
                          {p.title}
                        </Link>
                        <p className="text-[14px] font-semibold text-[#1C1814] mt-1">{formatINR(p.price)}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(p, p.variants[0], 1);
                              setIsWishlistOpen(false);
                            }}
                            className="px-3.5 py-1 rounded-full bg-[#FAF6EC] hover:bg-[#A67B1E] hover:text-white text-[12px] text-[#1C1814] transition-colors cursor-pointer"
                          >
                            Move to Cart
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(handle)}
                            className="text-[12px] text-[#8E8477] hover:text-[#A67B1E] cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55" onClick={() => setIsCheckoutOpen(false)} />
          <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-5 right-5 text-[#5C4310] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {orderPlaced ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-lovan text-[28px] text-[#5C4310]">Order Confirmed!</h3>
                <p className="text-[14px] text-[#1C1814] mt-2">
                  Thank you for shopping with Viiva Jewels. Your order reference is{' '}
                  <span className="font-semibold">{orderPlaced}</span>.
                </p>
                <p className="text-[13px] text-[#8E8477] mt-2">
                  Your complimentary Wedding Style Fest gift &amp; BIS Certificate will accompany your insured parcel.
                </p>
                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(false)}
                  className="mt-6 px-7 py-2.5 rounded-full bg-[#A67B1E] text-white text-[13px] font-medium cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const orderId = 'VIIVA-' + Math.floor(100000 + Math.random() * 900000);
                  setOrderPlaced(orderId);
                  clearCart();
                }}
              >
                <h3 className="font-lovan text-[28px] text-[#5C4310] mb-1">Express Checkout</h3>
                <p className="text-[13px] text-[#8E8477] mb-5">
                  Complimentary insured shipping across India · 14-Day Returns
                </p>

                <div className="bg-[#FAF6EC] rounded-2xl p-4 mb-5 space-y-1.5 text-[13.5px] border border-[#EFE4C8]">
                  <div className="flex justify-between">
                    <span>Items ({cart.reduce((a, b) => a + b.quantity, 0)})</span>
                    <span className="font-medium">{formatINRDecimal(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700">
                    <span>Insured Pan-India Delivery</span>
                    <span>FREE</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#1C1814] pt-1 border-t border-[#E8DEC5]">
                    <span>Total Payable (incl. 3% GST)</span>
                    <span>{formatINRDecimal(cartTotal)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <input
                    required
                    placeholder="Full Name"
                    value={checkoutForm.name}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      value={checkoutForm.email}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
                      className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                    />
                    <input
                      required
                      placeholder="Mobile Number"
                      value={checkoutForm.phone}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                      className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                    />
                  </div>
                  <input
                    required
                    placeholder="Delivery Address"
                    value={checkoutForm.address}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      placeholder="City"
                      value={checkoutForm.city}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, city: e.target.value })}
                      className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                    />
                    <input
                      required
                      placeholder="Pincode"
                      value={checkoutForm.pincode}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, pincode: e.target.value })}
                      className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-5 w-full py-3.5 rounded-full bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[14px] font-medium tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Place Order · {formatINR(cartTotal)}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 4. Account Modal */}
      {isAccountOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55" onClick={() => setIsAccountOpen(false)} />
          <div className="relative bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl z-10">
            <button
              type="button"
              onClick={() => setIsAccountOpen(false)}
              className="absolute top-5 right-5 text-[#5C4310] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-lovan text-[28px] text-[#5C4310] mb-1">Viiva Jewels Account</h3>
            {accountSignedIn ? (
              <div className="mt-4 space-y-3 text-[14px]">
                <p className="text-[#1C1814]">
                  Signed in as <span className="font-semibold">{accountEmail || 'Guest Member'}</span>
                </p>
                <div className="p-4 rounded-2xl bg-[#FAF6EC] text-[#5C4310] text-[13px]">
                  No recent orders yet. Your Viiva Jewels privileges are active!
                </div>
                <button
                  type="button"
                  onClick={() => setAccountSignedIn(false)}
                  className="text-[13px] text-[#A67B1E] underline cursor-pointer"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAccountSignedIn(true);
                }}
                className="mt-3 space-y-3"
              >
                <p className="text-[13.5px] text-[#8E8477]">
                  Enter your email to sign in or track your Viiva Jewels orders.
                </p>
                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  value={accountEmail}
                  onChange={(e) => setAccountEmail(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#A67B1E] hover:bg-[#2C2723] text-white text-[14px] font-medium transition-colors cursor-pointer"
                >
                  Continue
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 5. Welcome Signup Popup */}
      {isWelcomeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55" onClick={dismissWelcome} />
          <div className="relative bg-[#FAF6EC] rounded-3xl max-w-md w-full p-7 shadow-2xl z-10 border border-[#E2BC63]">
            <button
              type="button"
              onClick={dismissWelcome}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#5C4310] cursor-pointer"
              aria-label="Close popup"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-[#A67B1E] text-[12px] font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" /> Exclusive Welcome Privilege
            </div>
            <h3 className="font-lovan text-[30px] leading-tight text-[#5C4310]">
              Welcome to Viiva Jewels!
            </h3>
            <p className="text-[15px] text-[#1C1814] mt-1 font-medium">
              Sign-up to get ₹300 off your first fine jewellery purchase.
            </p>

            {welcomeDone ? (
              <div className="mt-5 p-4 rounded-2xl bg-white border border-[#E2BC63] text-center">
                <p className="text-[13px] text-[#5C4310]">Use privilege code at checkout:</p>
                <p className="text-[20px] font-bold tracking-widest text-[#A67B1E] mt-1">VIIVA300</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (welcomeEmail.trim()) setWelcomeDone(true);
                }}
                className="mt-5 space-y-3"
              >
                <input
                  required
                  type="email"
                  value={welcomeEmail}
                  onChange={(e) => setWelcomeEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full h-11 px-4 rounded-full bg-white border border-[#DFD2B6] text-[14px] outline-none focus:border-[#A67B1E]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#2C2723] hover:bg-[#A67B1E] text-[#FAF6EC] text-[14px] font-medium transition-colors cursor-pointer"
                >
                  Unlock ₹300 Off
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 6. Floating Chat Bubble & Widget */}
      <div className="fixed bottom-20 lg:bottom-6 right-5 z-40">
        {isChatOpen ? (
          <div className="w-[330px] bg-white rounded-3xl shadow-2xl border border-[#E8DEC5] overflow-hidden flex flex-col">
            <div className="header-gradient text-white px-5 py-3.5 flex items-center justify-between">
              <div>
                <p className="text-[14px] font-semibold text-[#E2BC63]">Viiva Jewels Concierge</p>
                <p className="text-[11px] text-white/80">Online · Mon–Sun 10 AM – 7 PM</p>
              </div>
              <button type="button" onClick={() => setIsChatOpen(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 h-64 overflow-y-auto space-y-3 bg-[#FFFDF8]">
              {chatMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug ${
                    m.from === 'bot'
                      ? 'bg-[#F4EAD2] text-[#1C1814] self-start'
                      : 'bg-[#2C2723] text-[#FAF6EC] ml-auto'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleChatSend} className="p-3 border-t border-[#EFE4C8] flex items-center gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about offers, 9KT, returns..."
                className="flex-1 h-9 px-3 rounded-full bg-[#FAF6EC] text-[13px] outline-none"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-[#A67B1E] text-white flex items-center justify-center cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsChatOpen(true)}
            aria-label="Open chat"
            className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C89B3C] to-[#8F6914] text-white shadow-xl border border-[#FAF6EC]/40 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            <MessageCircle className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* 7. Mobile Sticky Bottom Nav (<lg) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#EFE4C8] h-16 px-4 flex items-center justify-around text-[11px]">
        <Link to="/" className="flex flex-col items-center gap-0.5 text-[#A67B1E]">
          <Home className="w-5 h-5" />
          <span>Home</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileCatOpen(true)}
          className="flex flex-col items-center gap-0.5 text-[#5C4310]"
        >
          <LayoutGrid className="w-5 h-5" />
          <span>Category</span>
        </button>
        <button
          type="button"
          onClick={() => setIsMetalRatesOpen(true)}
          className="flex flex-col items-center gap-0.5 text-[#5C4310]"
        >
          <TrendingUp className="w-5 h-5" />
          <span>Metal Rates</span>
        </button>
        <button
          type="button"
          onClick={() => setIsAccountOpen(true)}
          className="flex flex-col items-center gap-0.5 text-[#5C4310]"
        >
          <User className="w-5 h-5" />
          <span>Account</span>
        </button>
      </nav>

      {/* Mobile Category Quick Drawer */}
      {mobileCatOpen && (
        <div className="fixed inset-0 z-50 flex items-end lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileCatOpen(false)} />
          <div className="relative bg-white w-full rounded-t-3xl p-6 max-h-[75vh] overflow-y-auto z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-lovan text-[24px] text-[#5C4310]">Shop Categories</h3>
              <button type="button" onClick={() => setMobileCatOpen(false)}>
                <X className="w-5 h-5 text-[#5C4310]" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {HEADER_NAV.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setMobileCatOpen(false)}
                  className="p-3.5 rounded-2xl bg-[#FAF6EC] text-[#5C4310] font-medium text-[14px] text-center"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
