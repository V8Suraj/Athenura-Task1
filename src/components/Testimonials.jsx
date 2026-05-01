import React, { useState } from "react";

// Default data for testimonials
const initialTestimonials = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Regular Customer",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
    quote: "The quality of the fresh groceries is absolutely unmatched. Deliveries are always on time, and the packaging is premium.",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Food Blogger",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    quote: "I've tried many grocery delivery apps, but this one stands out completely. The produce is literally farm-fresh every single time. Highly recommended for everyone who loves cooking!",
    rating: 5,
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "Fitness Coach",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    quote: "Their meat and dairy section is fantastic. I get all my weekly protein requirements sorted with zero hassle.",
    rating: 4,
  },
  {
    id: 4,
    name: "Neha Gupta",
    role: "Working Mother",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    quote: "Life saver! Ordering my monthly staples takes just 5 minutes now. Plus, the cashback offers are unbeatable.",
    rating: 5,
  }
];

const InteractiveTestimonials = () => {
  const [reviews, setReviews] = useState(initialTestimonials);
  const [hoveredStar, setHoveredStar] = useState(0); 
  
  const [newReview, setNewReview] = useState({
    name: "",
    role: "Verified Customer",
    quote: "",
    rating: 5,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.quote) return;

    const reviewToAdd = {
      id: Date.now(),
      name: newReview.name,
      role: newReview.role,
      quote: newReview.quote,
      rating: newReview.rating,
      image: `https://ui-avatars.com/api/?name=${newReview.name.replace(" ", "+")}&background=10B981&color=fff&rounded=true&bold=true`, 
    };

    setReviews([reviewToAdd, ...reviews]);
    setNewReview({ name: "", role: "Verified Customer", quote: "", rating: 5 });
  };

  return (
    <section className="bg-slate-50 py-16 md:py-12 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden">
      
    
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-8 xl:gap-12 items-start">
       
        <div className="w-full lg:w-[400px] xl:w-[450px] shrink-0 relative lg:sticky lg:top-10 z-20">
          <div className="bg-slate-900 rounded-[2.5rem] p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-slate-800 mt-8 lg:mt-0">
            
            {/* Glowing background effect */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500/20 blur-3xl rounded-full pointer-events-none"></div>

            <div className="relative z-10">
              <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-4 border border-emerald-500/30">
                Feedback
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-2 tracking-tight">Write a Review</h3>
              <p className="text-slate-400 text-sm mb-6 sm:mb-8 font-medium">Share your authentic experience and help others make better choices.</p>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-5 sm:gap-6">
                
                {/* Name Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={newReview.name}
                    onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                    placeholder="e.g. John Doe"
                    className="w-full px-5 py-4 bg-white/5 rounded-2xl border border-white/10 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-white/10 transition-all outline-none font-medium"
                  />
                </div>

                {/* Rating Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Overall Rating</label>
                  <div className="flex gap-2 bg-white/5 p-4 rounded-2xl border border-white/10 w-fit">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({...newReview, rating: star})}
                        onMouseEnter={() => setHoveredStar(star)}
                        onMouseLeave={() => setHoveredStar(0)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <svg 
                          className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-200 ${
                            star <= (hoveredStar || newReview.rating) 
                              ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' 
                              : 'text-slate-600'
                          }`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>

       
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Your Review</label>
                  <textarea 
                    required
                    rows="3"
                    value={newReview.quote}
                    onChange={(e) => setNewReview({...newReview, quote: e.target.value})}
                    placeholder="Tell us what you loved..."
                    className="w-full px-5 py-4 bg-white/5 rounded-2xl border border-white/10 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-white/10 transition-all resize-none outline-none font-medium"
                  ></textarea>
                </div>

        
                <button 
                  type="submit"
                  className="w-full bg-emerald-500 text-slate-950 font-black text-base sm:text-lg py-4 rounded-2xl hover:bg-emerald-400 active:scale-95 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] mt-2 flex items-center justify-center gap-2"
                >
                  Post Review
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>

       
        <div className="w-full flex-1">
          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight">
              Customer Love
            </h2>
            <p className="mt-3 text-slate-500 text-base sm:text-lg font-medium"> 
              Join <span className="text-emerald-600 font-bold">{reviews.length}+ happy customers</span> who trust us daily.
            </p>
          </div>

         
          <div className="flex flex-wrap -mx-3">
            {reviews.map((testimonial) => (
              <div 
                key={testimonial.id} 
                className="w-full md:w-1/2 px-3 mb-6 flex"
              >
             
                <div className="w-full h-[280px] bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 relative group animate-[fadeIn_0.5s_ease-out] flex flex-col">
                  
                  {/* Decorative Quote */}
                  <span className="absolute top-4 right-6 text-6xl text-slate-100 font-serif leading-none group-hover:text-emerald-50 transition-colors pointer-events-none">
                    "
                  </span>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4 relative z-10 shrink-0">
                    {[...Array(5)].map((_, index) => (
                      <svg key={index} className={`w-4 h-4 ${index < testimonial.rating ? 'text-yellow-400' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* 
        
                  */}
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed relative z-10 mb-4 font-medium line-clamp-4 flex-grow">
                    {testimonial.quote}
                  </p>

                  
                  <div className="flex items-center justify-between mt-auto shrink-0 relative z-10 border-t border-slate-50 pt-4">
                    <div className="flex items-center gap-3">
                      <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-50"/>
                      <div>
                        <h4 className="text-slate-900 font-bold text-sm line-clamp-1">{testimonial.name}</h4>
                        <p className="text-slate-500 text-xs font-medium line-clamp-1">{testimonial.role}</p>
                      </div>
                    </div>
                    
                   
                    <div className="flex shrink-0 items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-600" title="Verified Purchase">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default InteractiveTestimonials;