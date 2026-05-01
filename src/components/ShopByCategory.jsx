import React, { useState, useEffect } from "react";
import { FiShoppingBag, FiStar } from "react-icons/fi";

const CinematicTrailerSlider = () => {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // 1. FETCH DATA FROM FREE API
  useEffect(() => {
    fetch("https://dummyjson.com/products/category/groceries")
      .then((res) => res.json())
      .then((data) => {
        // Trailer ke liye sirf top 5 products lenge taaki slider premium lage
        setProducts(data.products.slice(0, 5));
        setLoading(false);
      })
      .catch((err) => console.error("API Error:", err));
  }, []);

  // 2. AUTOMATIC SLIDE TIMING (Just like a movie trailer)
  useEffect(() => {
    if (products.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
    }, 5000); // Har 5 second mein slide change hoga

    return () => clearInterval(interval);
  }, [products]);



  return (
    <section className="relative w-full h-[600px] lg:h-[80vh] bg-black overflow-hidden font-sans flex">
      
      {/* MAP OVER API DATA TO CREATE SLIDES */}
      {products.map((product, index) => (
        <div
          key={product.id}
          className={`absolute inset-0 w-full min-h-[380px] flex items-center transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          
          {/* BACKGROUND IMAGE WITH MOVIE TRAILER ZOOM EFFECT */}
          <div className="absolute inset-0 w-full h-full overflow-hidden bg-slate-900">
            <img
              src={product.thumbnail}
              alt={product.title}
              className={`w-full h-full object-cover opacity-60 transition-transform duration-[10000ms] ease-linear ${
                index === currentIndex ? "scale-110" : "scale-100"
              }`}
            />
          </div>

          {/* DRAMATIC CINEMATIC SHADOWS (Left and Bottom Gradients) */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

          {/* SLIDE CONTENT (Title, Desc, Price from API) */}
          <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-center">
            
            {/* Animate content coming up smoothly */}
            <div 
              className={`max-w-2xl transition-all duration-1000 delay-300 transform ${
                index === currentIndex ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              }`}
            >
              <span className="inline-block py-1.5 px-4 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-black tracking-widest uppercase mb-4 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                Featured Item
              </span>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 leading-tight drop-shadow-2xl">
                {product.title}
              </h1>
              
              <p className="text-lg md:text-xl text-slate-300 mb-8 line-clamp-3 font-medium max-w-xl">
                {product.description}
              </p>
              
              {/* PRICE & RATING BOXES */}
              <div className="flex items-center gap-4 mb-10">
                <div className="flex items-center gap-2 text-3xl font-black text-white bg-white/10 px-6 py-3 rounded-2xl border border-white/20 backdrop-blur-md shadow-xl">
                  ${product.price}
                </div>
                <div className="flex items-center gap-2 text-xl text-yellow-400 bg-white/10 px-5 py-3 rounded-2xl border border-white/20 backdrop-blur-md shadow-xl">
                  <FiStar className="fill-current" />
                  <span className="font-bold text-white">{product.rating}</span>
                </div>
              </div>
              
              {/* CALL TO ACTION BUTTON */}
              <button className="flex items-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg px-8 py-4 rounded-2xl transition-all hover:scale-105 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                <FiShoppingBag size={24} />
                Add to Cart Now
              </button>
            </div>
            
          </div>
        </div>
      ))}

      {/* NETFLIX STYLE PROGRESS INDICATORS AT BOTTOM */}
      <div className="absolute bottom-8 left-0 w-full z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex gap-3">
          {products.map((_, index) => (
            <div 
              key={index} 
              onClick={() => setCurrentIndex(index)}
              className="h-1.5 flex-1 bg-white/20 rounded-full overflow-hidden cursor-pointer backdrop-blur-sm"
            >
              {/* The filling bar animation */}
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{
                  width: index === currentIndex ? "100%" : index < currentIndex ? "100%" : "0%",
                  transition: index === currentIndex ? "width 5s linear" : "none"
                }}
              />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default CinematicTrailerSlider;