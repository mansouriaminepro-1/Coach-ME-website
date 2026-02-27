
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen bg-brand-dark flex items-center justify-start overflow-hidden font-sans pb-32 rounded-b-[30px]" dir="rtl">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Group 1S.png"
          alt="Hero Background"
          className="w-full h-full object-cover object-top"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#0F142E]/50 via-[#0F142E]/40 to-transparent"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-6 lg:px-16 max-w-[1920px] relative z-10 flex flex-col justify-center h-full pt-32 lg:pt-20">

        <div className="flex flex-col items-start text-right max-w-4xl">

          {/* Main Headline */}
          <h1 className="font-tajawal font-black tracking-tight leading-snug mb-6 drop-shadow-lg text-white
            text-3xl 
            md:text-4xl 
            lg:text-[50px]"
          >
            <span className="block">برامج تدريبية واستشارات</span>
            <span className="block mt-3 text-white">
              تقودك إلى التغيير الحقيقي
            </span>
          </h1>

          {/* Subheadline */}
          <p className="font-tajawal text-gray-200 font-medium mb-12 leading-relaxed max-w-lg opacity-90
            text-base
            md:text-lg 
            lg:text-xl"
          >
            كل ما تحتاجه لتطوير نفسك وتحقيق التوازن
            <br className="hidden lg:block" />
            النفسي والنجاح الشخصي والعملي في مكان واحد.
          </p>

          {/* CTA Button */}
          <div className="flex items-center gap-4">
            <button
              className="
                inline-flex items-center justify-center
                px-8 py-3.5
                bg-brand-teal text-white 
                text-base font-bold font-tajawal
                rounded-full 
                hover:bg-[#2da3a3] transition-all duration-300
                shadow-[0_4px_20px_rgba(60,187,187,0.3)] 
                hover:-translate-y-1
                hover:shadow-[0_8px_30px_rgba(60,187,187,0.4)]
                active:translate-y-0
                group
              "
            >
              <span>اطلب استشارة الآن</span>
              <svg
                className="w-5 h-5 mr-3 transform group-hover:-translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>

            {/* Secondary Link */}
            <button className="hidden sm:flex items-center gap-4 text-white hover:text-white px-8 py-3.5 rounded-full font-tajawal font-bold text-base transition-all hover:bg-white/5 border border-white/30">
              <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[4px] border-t-transparent border-r-[7px] border-r-white border-b-[4px] border-b-transparent ml-0.5"></div>
              </div>
              <span>شاهد الفيديو</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Hero;
