
import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen relative pt-24 md:pt-0 px-6 md:px-12 overflow-hidden flex items-center bg-white">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 w-full py-20 lg:py-0">
        
        {/* Content Area */}
        <div className="lg:col-span-7 flex flex-col justify-center relative z-10 order-2 lg:order-1">
          
          {/* Stats Section */}
          <div className="hidden sm:flex space-x-12 md:space-x-16 mb-12 md:mb-20">
            <div>
              <h3 className="text-3xl md:text-5xl font-extralight text-[#222222] mb-1 tabular-nums">+200</h3>
              <p className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] text-[#7B7B7B] font-light">Project completed</p>
            </div>
            <div>
              <h3 className="text-3xl md:text-5xl font-extralight text-[#222222] mb-1 tabular-nums">+50</h3>
              <p className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] text-[#7B7B7B] font-light">Brands launched</p>
            </div>
          </div>

          {/* Main Headline */}
          <div className="relative">
            <h1 className="text-fluid-h1 font-light text-[#222222] editorial-text mb-6 md:mb-10 animate-fade-in">
              Hello
            </h1>
            <div className="flex flex-col space-y-8 md:space-y-12">
              <div className="flex items-center space-x-4 pl-1 md:pl-4 opacity-80">
                <span className="w-8 md:w-12 h-[1px] bg-[#7B7B7B]"></span>
                <p className="text-[14px] md:text-[20px] lg:text-[22px] text-[#7B7B7B] font-light italic leading-none">
                  It's Ahsan Khan, your Shopify wizard
                </p>
              </div>
            </div>
          </div>
          
          {/* Mobile only Stats */}
          <div className="sm:hidden flex space-x-8 mt-12 pt-8 border-t border-[#F0F0F0]">
            <div>
              <h3 className="text-2xl font-light text-[#222222] mb-0.5">+200</h3>
              <p className="text-[8px] uppercase tracking-widest text-[#7B7B7B]">Projects</p>
            </div>
            <div>
              <h3 className="text-2xl font-light text-[#222222] mb-0.5">+50</h3>
              <p className="text-[8px] uppercase tracking-widest text-[#7B7B7B]">Brands</p>
            </div>
          </div>
        </div>

        {/* Hero Image Section */}
        <div className="lg:col-span-5 relative flex items-center justify-center lg:items-end order-1 lg:order-2">
          {/* Background large character */}
          <div className="absolute -right-4 md:-right-20 top-0 md:top-20 text-[180px] sm:text-[300px] md:text-[400px] font-bold text-[#F8F8F8] -z-10 select-none pointer-events-none opacity-80 leading-none">
            AK
          </div>

          <div className="w-full max-w-[320px] sm:max-w-[450px] lg:max-w-none aspect-[4/5] bg-[#F8F8F8] overflow-hidden grayscale relative shadow-2xl transition-all duration-700 hover:grayscale-0 group">
            <img 
              src="https://i.ibb.co/dsJ4Dtvk/IMG-20250711-140444.jpg" 
              alt="Ahsan Khan" 
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent pointer-events-none"></div>
            <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <p className="text-[10px] uppercase tracking-[0.4em] text-white bg-[#222222] px-4 py-2">BASED IN PAKISTAN</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Icons positioned at the absolute bottom left */}
      <div className="absolute bottom-8 left-6 md:bottom-12 md:left-12 flex items-center space-x-6 md:space-x-8 z-50 animate-fade-in delay-500">
        <a 
          href="https://www.linkedin.com/in/ahsan-khan-b7aa8b3a5/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#222222]/40 hover:text-[#222222] transition-all duration-300 transform hover:scale-110"
          aria-label="LinkedIn"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect x="2" y="9" width="4" height="12"></rect>
            <circle cx="4" cy="4" r="2"></circle>
          </svg>
        </a>
        <a 
          href="https://www.tiktok.com/@shopifypro929?_r=1&_t=ZN-93YcB68OTvK" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#222222]/40 hover:text-[#222222] transition-all duration-300 transform hover:scale-110"
          aria-label="TikTok"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
          </svg>
        </a>
        <a 
          href="https://www.facebook.com/profile.php?id=61587059204963" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#222222]/40 hover:text-[#222222] transition-all duration-300 transform hover:scale-110"
          aria-label="Facebook"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
          </svg>
        </a>
        <a 
          href="https://www.instagram.com/millineartt20/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#222222]/40 hover:text-[#222222] transition-all duration-300 transform hover:scale-110"
          aria-label="Instagram"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        </a>
        <a 
          href="https://x.com/AhsanKhan_0_" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#222222]/40 hover:text-[#222222] transition-all duration-300 transform hover:scale-110"
          aria-label="Twitter"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Home;
