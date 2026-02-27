
import React, { useState } from 'react';
import { Play, X } from 'lucide-react';

const MediaSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Real media logos
  const mediaLogos = [
    {
      name: "Medi 1 TV",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQEDTefvix3unKSM5wGnpePSMLQfqQGFrQEA&s",
      height: "h-16"
    },
    {
      name: "Hespress",
      url: "https://tawjeeh.ma/wp-content/uploads/2022/03/613a9a8cc2b60a61c34c3984_torange-200x54-7.png",
      height: "h-10 md:h-12"
    },
    {
      name: "Al Aoula",
      url: "https://media0095.elcinema.com/tvguide/1312_1.png",
      height: "h-18"
    },
    {
      name: "Tele Maroc",
      url: "/image.png",
      height: "h-20",
      contain: false
    },
  ];

  const videoId = "RGnYKGscR2s";
  const videoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;

  return (
    <section className="relative py-[50px] bg-[#F0F8FF] overflow-hidden font-tajawal" dir="rtl">

      {/* Container */}
      <div className="container mx-auto px-6 max-w-[1280px] relative z-10">

        {/* Header Section */}
        <div className="text-center mb-24 relative z-20">
          <span className="text-brand-teal font-black tracking-widest uppercase text-sm mb-2 block font-tajawal">التغطية الإعلامية</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-blue mb-6 leading-tight">
            محمد الروحي في <span className="text-brand-teal">الإعلام</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            على مدار السنوات الماضية، شارك الأستاذ محمد الروحي خبراته في العديد من القنوات التلفزيونية والمحطات الإذاعية والمؤسسات الكبرى.
          </p>
        </div>

        {/* Main Video Section */}
        <div className="relative w-full max-w-5xl mx-auto mb-20">

          {/* Decorative Elements */}
          {/* 1. "Changing" (تغيير) Outline Text - Top Right */}
          <div className="absolute -top-40 lg:-top-42 -right-6 lg:-right-28 z-0 pointer-events-none select-none hidden md:block">
            <span
              className="text-[100px] lg:text-[150px] font-black text-transparent tracking-tight opacity-50"
              style={{
                WebkitTextStroke: '2px #6B8096' /* Clear Gray-Blue */
              }}
            >
              تغيير
            </span>
          </div>

          {/* 2. "Lives" (الحياة) Outline Text - Vertical Left */}
          <div className="absolute top-10 lg:top-16 -left-20 lg:-left-40 z-0 pointer-events-none select-none hidden md:block">
            <span
              className="text-[100px] lg:text-[150px] font-black text-transparent tracking-tight writing-vertical-lr opacity-50 transform rotate-180"
              style={{
                WebkitTextStroke: '2px #6B8096' /* Clear Gray-Blue */
              }}
            >
              الحياة
            </span>
          </div>

          {/* 3. Solid Shape - Right (Teal Pill) */}
          <div className="absolute top-10 -right-12 md:-right-20 w-56 h-[300px] bg-brand-teal rounded-[120px] z-0 transform rotate-[15deg] opacity-40 hidden md:block"></div>

          {/* 4. Solid Shape - Bottom Left (Teal Circle) */}
          <div className="absolute -bottom-12 -left-12 md:-left-20 w-64 h-64 bg-brand-teal rounded-full z-0 opacity-40 hidden md:block"></div>

          {/* Video Container */}
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-[0_40px_80px_rgba(24,32,72,0.4)] bg-brand-dark aspect-video border-[6px] md:border-[10px] border-white group">

            {!isPlaying ? (
              // Inspiration-style Centered Thumbnail
              <div
                className="absolute inset-0 cursor-pointer group/thumb"
                onClick={() => setIsPlaying(true)}
              >
                {/* Background Full Cover Image (Speaker / Audience) */}
                <div className="absolute inset-0 bg-[#0a0d24]">
                  <img
                    src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1600&q=80"
                    alt="Speaker addressing audience"
                    className="w-full h-full object-cover object-center opacity-40 group-hover/thumb:scale-105 group-hover/thumb:opacity-60 transition-all duration-700 mix-blend-luminosity"
                  />
                  {/* Dark gradient overlay for text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d24] via-[#0a0d24]/60 to-[#0a0d24]/20"></div>
                  <div className="absolute inset-0 bg-brand-blue/30 mix-blend-multiply"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-12 text-center z-10">
                  {/* Big Centered Play Button */}
                  <div className="relative mb-6 md:mb-10 w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
                    <div className="absolute inset-0 bg-brand-teal rounded-full blur-2xl opacity-60 animate-pulse scale-150"></div>
                    <div className="relative w-full h-full bg-brand-teal rounded-full flex items-center justify-center shadow-[0_15px_40px_rgba(60,187,187,0.5)] transition-transform duration-300 group-hover/thumb:scale-110 active:scale-95 border-4 md:border-[6px] border-white z-10">
                      <Play className="w-10 h-10 md:w-14 md:h-14 text-white fill-current translate-x-[2px] md:translate-x-[4px]" />
                    </div>
                  </div>

                  {/* Text underneath like inspiration */}
                  <div className="relative z-10 w-full mt-4">
                    <h3 className="flex flex-col items-center justify-center drop-shadow-2xl">
                      <span className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-2 md:mb-4 drop-shadow-lg">
                        إطلاق القدرات و
                      </span>
                      {/* Decorative handwritten/cursive style */}
                      <span className="text-5xl md:text-[80px] lg:text-[100px] font-black text-brand-teal transform -rotate-2 drop-shadow-[0_5px_20px_rgba(255,255,255,0.1)]" style={{ fontFamily: "'Aref Ruqaa', Tajawal, sans-serif" }}>
                        تغيير الحياة
                      </span>
                    </h3>
                  </div>
                </div>
              </div>
            ) : (
              // Embedded Video Player
              <div className="absolute inset-0 bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={videoUrl}
                  title="CoachMe Media Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
                {/* Close Button to return to thumbnail */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPlaying(false);
                  }}
                  className="absolute top-6 left-6 z-30 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all shadow-lg border border-white/20"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Logos Row */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {mediaLogos.map((logo, index) => (
            <LogoCard key={index} logo={logo} />
          ))}
        </div>

      </div>

      <style>{`
        .writing-vertical-lr {
          writing-mode: vertical-lr;
        }
      `}</style>
    </section>
  );
};

const LogoCard: React.FC<{ logo: any }> = ({ logo }) => {
  const [error, setError] = React.useState(false);

  return (
    <div className="bg-white rounded-[28px] shadow-[0_10px_35px_rgba(24,32,72,0.08)] border border-gray-100 px-8 py-5 w-[190px] md:w-[240px] h-[110px] md:h-[130px] flex items-center justify-center hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(24,32,72,0.12)] transition-all duration-500 group relative overflow-hidden">
      {!error ? (
        <img
          src={logo.url}
          alt={logo.name}
          className={`${logo.height} w-auto object-contain transition-transform duration-500 scale-90 group-hover:scale-100 object-center`}
          onError={(e) => {
            console.error("Failed to load logo:", logo.name, logo.url);
            setError(true);
          }}
          referrerPolicy="no-referrer"
        />
      ) : (
        <span className="text-lg font-bold text-brand-blue/30 group-hover:text-brand-teal transition-colors relative z-10">
          {logo.name}
        </span>
      )}
    </div>
  );
};

export default MediaSection;


