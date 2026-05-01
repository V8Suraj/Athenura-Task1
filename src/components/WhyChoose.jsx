import React from "react";
import {
  FiShoppingBag,
  FiAward,
  FiHeadphones,
  FiMapPin,
  FiCheckCircle
} from "react-icons/fi";

const WhyChoose = () => {
  return (
    <section className="bg-slate-50 py-10  sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER (Flexbox) */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Why Shop With Us?
          </h2>
          <div className="w-24 h-1.5 bg-green-600 rounded-full"></div>
        </div>


        {/* items-stretch ensures all cards take equal height automatically */}
        <div className="flex flex-wrap items-stretch -mx-3 lg:-mx-4">

          {/* Card 1: What We Provide */}
          <div className="w-full md:w-1/2 lg:w-1/4 px-3 lg:px-4 mb-6 flex">
            <div className="bg-white min-h-[380px] w-full rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-700 flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                <FiShoppingBag size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                What We Provide
              </h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                We provide a wide range of groceries, household items, personal care, snacks, and beverages — all under one roof.
              </p>
            </div>
          </div>

          {/* Card 2: Why Choose Us */}
          <div className="w-full md:w-1/2 lg:w-1/4 px-3 lg:px-4 mb-6 flex">
            <div className="bg-white min-h-[380px] w-full rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-700 flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                <FiAward size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Our Core Values
              </h3>
              <ul className="space-y-3 text-slate-600 font-medium flex-grow">
                {['Best Quality', 'Competitive Prices', 'Fast Delivery', 'Easy Returns', 'Customer First'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <FiCheckCircle className="text-green-500 flex-shrink-0 text-lg" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: Our Promise */}
          <div className="w-full md:w-1/2 lg:w-1/4 px-3 lg:px-4 mb-6 flex">
            <div className="bg-white min-h-[380px] w-full rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-700 flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                <FiHeadphones size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Our Promise
              </h3>
              <p className="text-slate-500 leading-relaxed font-medium flex-grow">
                We are committed to providing the best shopping experience with highest quality products and trusted customer service.
              </p>
            </div>
          </div>

          {/* Card 4: Location (Premium Dark Card) */}
          <div className="w-full md:w-1/2 lg:w-1/4 px-3 lg:px-4 mb-6 flex">
            <div className="bg-[#0e3b26] min-h-[380px] w-full rounded-xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-white relative overflow-hidden group">
              
              {/* Subtle background decoration */}
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-5 group-hover:scale-150 transition-transform duration-700"></div>

              <div className="w-16 h-16 rounded-2xl bg-white/10 text-green-400 flex items-center justify-center mb-6 backdrop-blur-sm">
                <FiMapPin size={28} />
              </div>
              
              <h3 className="text-xl font-bold mb-4 z-10">
                Our Location
              </h3>

              <div className="rounded-xl overflow-hidden mb-5 border border-emerald-800 z-10">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop"
                  alt="Store Location Map"
                  className="w-full h-28 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <p className="text-emerald-100 text-sm mb-6 z-10 leading-relaxed font-medium">
                123 MG Road, Indore,<br/>
                Madhya Pradesh 452001
              </p>

              {/* mt-auto pushes the button to the absolute bottom of the card to keep alignment perfect */}
              <button className="mt-auto w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 py-3 px-4 rounded-xl font-bold transition-colors z-10 flex items-center justify-center gap-2">
                Get Directions
                <span aria-hidden="true" className="text-xl leading-none">&rarr;</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChoose;