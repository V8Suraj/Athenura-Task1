import React from "react";

const Hero = () => {
  return (
    // Changed to 'section' for semantic HTML and 'min-h-screen' for full coverage
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-green-950">
      
      {/* BACKGROUND IMAGE */}
      <img
        src="/Hero.png"  // 👉 replace with your image path
        alt="Fresh groceries background"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
      />

      {/* REFINED GRADIENT OVERLAYS */}
      {/* Multiply blend mode makes the darks richer and blends the green beautifully */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-950 via-green-900/90 to-transparent mix-blend-multiply"></div>
      
      {/* Bottom gradient fade to transition smoothly into the next section */}
      <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-transparent to-transparent"></div>

      {/* CONTENT WRAPPER */}
      {/* max-w-7xl and mx-auto ensure it doesn't stretch infinitely on ultra-wide monitors */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="max-w-3xl">

          {/* TOP BADGE / EYEBROW TEXT */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-green-800/40 border border-green-500/30 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-yellow-400 animate-pulse"></span>
            <span className="text-xs font-semibold text-green-50 uppercase tracking-wider">
              Fresh Deliveries Daily
            </span>
          </div>

          {/* HEADING */}
          {/* Added tighter tracking and specific line heights for a cleaner look */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight md:leading-tight lg:leading-tight tracking-tight">
            Your One Stop <br className="hidden sm:block" />
            For <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">Everything</span> You Need
          </h1>

          {/* SUBTITLE */}
          <p className="mt-6 text-lg md:text-xl text-green-100/90 max-w-xl font-light leading-relaxed">
            All your daily essentials, farm-fresh groceries, and home needs – delivered right to your door within minutes.
          </p>

          {/* REFINED FEATURES (Glassmorphism Pille) */}
          <div className="flex flex-wrap gap-3 mt-8">
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-sm">
              <span aria-hidden="true" className="text-lg">🛒</span>
              <span className="text-sm font-medium text-green-50">10,000+ Products</span>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-sm">
              <span aria-hidden="true" className="text-lg">⭐</span>
              <span className="text-sm font-medium text-green-50">Premium Quality</span>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-sm">
              <span aria-hidden="true" className="text-lg">🚚</span>
              <span className="text-sm font-medium text-green-50">30-Min Delivery</span>
            </div>
          </div>

          {/* DUAL CTA BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            {/* Start Shopping Buttons */}
            <button className="px-8 py-4 cursor-pointer bg-yellow-400 text-green-950 font-bold rounded-lg shadow-lg hover:shadow-[0_0_20px_rgba(250,204,21,0.4)]  transition-all duration-300">
              Start Shopping
            </button>
            
            {/* Secondary Button */}
            <button className="px-8 py-4 cursor-pointer bg-transparent border-2 border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 hover:border-white/40 transition-all duration-300 ">
              View Special Offers
            </button>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;