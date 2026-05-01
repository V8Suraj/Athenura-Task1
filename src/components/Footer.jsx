import React from "react";
import { FaShoppingBag } from "react-icons/fa"; 
import { 
  FaEnvelope, 
  FaCartShopping, 
  FaFacebookF, 
  FaInstagram, 
  FaXTwitter, 
  FaWhatsapp, 
  FaArrowRight,
  FaLocationDot,
  FaPhone
} from "react-icons/fa6";
import { FaCcVisa, FaQrcode, FaWallet, FaShieldHalved } from "react-icons/fa6";

const PremiumBentoFooter = () => {
  return (
    // Outer Wrapper with curved top edges
    <footer className="w-full bg-[#03170e] text-emerald-50 rounded-lg  mt-20 pt-16 lg:pt-24 pb-8 px-4 sm:px-8 lg:px-12 font-sans overflow-hidden border-t border-emerald-900/50 shadow-[0_-20px_50px_rgba(16,185,129,0.05)]">
      
      <div className="max-w-7xl mx-auto flex flex-col gap-6 lg:gap-8">
        
        {/* MASSIVE TYPOGRAPHY HEADER */}
        <div className="w-full flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-8 pl-2">
          <div>
            <p className="text-emerald-500 font-bold tracking-[0.3em] uppercase text-xs mb-4">
              All In One General Store
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter">
              FRESH.<br className="hidden lg:block"/> EVERYDAY.
            </h1>
          </div>
          
          {/* Circular Call to Action Button */}
          <a href="#" className="group relative w-32 h-32 lg:w-40 lg:h-40 bg-emerald-500 rounded-full flex items-center justify-center hover:scale-105 transition-transform duration-500 shrink-0 shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:shadow-[0_0_60px_rgba(16,185,129,0.5)]">
            <span className="text-slate-950 font-black text-lg lg:text-xl text-center leading-tight z-10 group-hover:-translate-y-1 transition-transform duration-300">
              SHOP <br/> NOW
            </span>
            {/* Hover Arrow coming from below */}
            <FaArrowRight className="absolute bottom-6 text-slate-950 text-xl opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300" />
          </a>
        </div>

        {/* BENTO BOX LAYOUT (100% Flexbox) */}
        <div className="flex flex-wrap items-stretch -mx-2 lg:-mx-3">
          
          {/* BENTO CARD 1: Newsletter (Takes 100% mobile, 50% desktop) */}
          <div className="w-full lg:w-1/2 px-2 lg:px-3 mb-4 lg:mb-6 flex">
            <div className="w-full bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:bg-white/[0.07] transition-colors relative overflow-hidden group">
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              
              <div>
                <FaEnvelope className="text-3xl text-emerald-400 mb-6" />
                <h3 className="text-2xl lg:text-3xl font-black text-white mb-2">Join our Newsletter</h3>
                <p className="text-emerald-100/60 font-medium max-w-sm">Get exclusive deals, new arrivals, and heavy discounts directly in your inbox.</p>
              </div>
              
              <div className="mt-8 flex bg-black/40 rounded-2xl p-1.5 border border-white/10 focus-within:border-emerald-500/50 transition-colors">
                <input 
                  type="email" 
                  placeholder="hello@example.com" 
                  className="w-full bg-transparent px-4 py-3 text-white placeholder:text-white/30 outline-none font-medium"
                />
                <button className="bg-emerald-500 text-slate-950 font-black px-6 py-3 rounded-xl hover:bg-emerald-400 active:scale-95 transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

    
          <div className="w-1/2 lg:w-1/4 px-2 lg:px-3 mb-4 lg:mb-6 flex">
            <div className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col hover:bg-white/[0.07] transition-colors">
              <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Explore
              </h3>
              <ul className="flex flex-col gap-4 text-sm font-medium mt-auto">
                {['Home', 'Shop Groceries', 'Today\'s Offers', 'Our Story', 'Blog'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-emerald-100/60 hover:text-emerald-400 flex items-center justify-between group transition-colors">
                      {link}
                      <FaArrowRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-xs" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          
          <div className="w-1/2 lg:w-1/4 px-2 lg:px-3 mb-4 lg:mb-6 flex">
            <div className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col hover:bg-white/[0.07] transition-colors">
              <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div> Support
              </h3>
              <ul className="flex flex-col gap-4 text-sm font-medium mt-auto">
                {['Track Order', 'Shipping Info', 'Returns & Refunds', 'Privacy Policy', 'Contact Us'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-emerald-100/60 hover:text-emerald-400 flex items-center justify-between group transition-colors">
                      {link}
                      <FaArrowRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-xs" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

       
          <div className="w-full px-2 lg:px-3 flex">
            <div className="w-full bg-emerald-950/40 border border-emerald-900/50 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-emerald-900/30 transition-colors">
              
              <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto">
                <div className="flex items-center gap-3 bg-black/30 p-3 rounded-2xl border border-white/5">
                  <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 flex items-center justify-center rounded-xl">
                    <FaLocationDot />
                  </div>
                  <div className="text-xs font-medium text-emerald-100/70 leading-relaxed">
                    123 MG Road, Indore <br /> Madhya Pradesh 452001
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-black/30 p-3 rounded-2xl border border-white/5">
                  <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 flex items-center justify-center rounded-xl">
                    <FaPhone />
                  </div>
                  <div className="text-xs font-medium text-emerald-100/70 leading-relaxed">
                    +91 98765 43210 <br /> 24/7 Customer Support
                  </div>
                </div>
              </div>

              {/* Social Media Pillssssssss */}
              <div className="flex flex-wrap justify-center gap-3 w-full md:w-auto">
                <a href="#" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 rounded-full text-sm font-bold transition-all text-white hover:text-emerald-400 hover:scale-105 active:scale-95">
                  <FaInstagram className="text-lg" /> <span className="hidden sm:inline">Instagram</span>
                </a>
                <a href="#" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 rounded-full text-sm font-bold transition-all text-white hover:text-emerald-400 hover:scale-105 active:scale-95">
                  <FaXTwitter className="text-lg" /> <span className="hidden sm:inline">Twitter</span>
                </a>
                <a href="#" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 rounded-full text-sm font-bold transition-all text-white hover:text-emerald-400 hover:scale-105 active:scale-95">
                  <FaWhatsapp className="text-lg" /> <span className="hidden sm:inline">WhatsApp</span>
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT ROW */}
        <div className="mt-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-emerald-100/40 px-4">
          <p>© 2026 All In One Store. All Rights Reserved.</p>
          
          {/* Payment Icons */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
  <span className="mr-2 flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-[10px] sm:text-xs">
    <FaShieldHalved className="text-emerald-500" />
    Secure Payments:
  </span>
  
  {/* REAL VISA LOGO */}
  {/* <div className="bg-white px-3 py-1.5 rounded-md border border-white/10 hover:scale-105 hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center cursor-pointer">
    <img 
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/800px-Visa_Inc._logo.svg.png" 
      alt="Visa" 
      className="h-3 sm:h-3.5 w-auto object-contain" 
    />
  </div> */}

  {/* REAL MASTERCARD LOGO (Bonus add kar diya, premium lagta hai) */}
  <div className="bg-white px-3 py-1.5 rounded-md border border-white/10 hover:scale-105 hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center cursor-pointer">
    <img 
      src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg" 
      alt="Mastercard" 
      className="h-3 sm:h-3.5 w-auto object-contain" 
    />
  </div>

  {/* REAL UPI LOGO */}
  <div className="bg-white px-3 py-1.5 rounded-md border border-white/10 hover:scale-105 hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center cursor-pointer">
    <img 
      src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" 
      alt="UPI" 
      className="h-3 sm:h-3.5 w-auto object-contain" 
    />
  </div>

  {/* REAL PAYTM LOGO */}
  <div className="bg-white px-3 py-1.5 rounded-md border border-white/10 hover:scale-105 hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center cursor-pointer">
    <img 
      src="https://upload.wikimedia.org/wikipedia/commons/2/24/Paytm_Logo_%28standalone%29.svg" 
      alt="Paytm" 
      className="h-3 sm:h-3.5 w-auto object-contain" 
    />
  </div>
</div>
        </div>

      </div>
    </footer>
  );
};

export default PremiumBentoFooter;