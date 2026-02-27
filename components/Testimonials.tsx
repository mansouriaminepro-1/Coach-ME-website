import React, { useState, useRef } from 'react';
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -450 : 450;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const reviews = [
    {
      id: 1,
      name: "أحمد العلي",
      role: "مدير تنفيذي، TechCorp",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      content: "البرنامج التدريبي فاق كل توقعاتي. الأدوات التي حصلت عليها ساعدتني في ترقية أدائي الإداري بشكل فوري. أنصح به بشدة لكل مدير طموح.",
      rating: 5
    },
    {
      id: 2,
      name: "سارة محمد",
      role: "رائدة أعمال",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      content: "تجربة الكوتشينج كانت نقطة تحول في حياتي المهنية. ساعدني الكوتش في رؤية نقاط قوتي بوضوح وبناء خطة عملية للمستقبل.",
      rating: 5
    },
    {
      id: 3,
      name: "خالد يوسف",
      role: "مستشار تسويق",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      content: "المحاضرة كانت ملهمة جداً ومليئة بالطاقة الإيجابية. خرجت منها وأنا أشعر برغبة عارمة في تحقيق أهدافي.",
      rating: 5
    },
    {
      id: 4,
      name: "منى عبدالله",
      role: "مديرة موارد بشرية",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      content: "أسلوب الطرح كان مميزاً جداً، يجمع بين النظرية والتطبيق العملي. استفدت كثيراً من ورش العمل التفاعلية.",
      rating: 5
    },
    {
      id: 5,
      name: "عمر الفابي",
      role: "مطور برمجيات",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      content: "لم أكن أتوقع أن يكون التأثير بهذا العمق. لقد ساعدني في تجاوز عقبات كنت أظنها مستحيلة.",
      rating: 5
    },
    {
      id: 6,
      name: "ليلى حسن",
      role: "مصممة جرافيك",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      content: "بيئة داعمة ومحفزة جداً. شكراً لكم على كل ما قدمتموه.",
      rating: 4
    }
  ];

  return (
    <section className="py-[50px] bg-brand-dark text-white relative overflow-hidden font-tajawal rounded-t-[25px]" dir="rtl">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-teal/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-[1920px] relative z-10">

        <div className="flex flex-col xl:flex-row gap-12 items-stretch mb-8">

          {/* Header & Stats (Sticky on Desktop) */}
          <div className="xl:w-1/3 flex flex-col justify-center shrink-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/50 border border-brand-blue mb-6 w-fit">
              <Star className="w-4 h-4 text-brand-teal fill-brand-teal" />
              <span className="text-sm font-bold text-brand-teal">آراء العملاء</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
              ماذا يقول <span className="text-brand-teal">عملاؤنا</span> عن تجربتهم؟
            </h2>

            <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-md">
              نفخر بخدمة أكثر من 5000 عميل ومساعدتهم في تحقيق أهدافهم الشخصية والمهنية.
            </p>

            <div className="flex items-center gap-6 mb-8">
              <div className="bg-brand-blue/30 rounded-2xl p-4 border border-white/5 backdrop-blur-sm flex items-center gap-4">
                <span className="text-4xl font-black text-white">4.9</span>
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 text-brand-teal fill-brand-teal" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">1200+ تقييم</span>
                </div>
              </div>

              {/* Navigation Buttons inline with stats */}
              <div className="flex gap-3">
                <button
                  onClick={() => scroll('right')}
                  className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-brand-teal hover:border-brand-teal hover:text-white transition-all duration-300 rounded-full group bg-brand-blue/30"
                >
                  <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </button>
                <button
                  onClick={() => scroll('left')}
                  className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-brand-teal hover:border-brand-teal hover:text-white transition-all duration-300 rounded-full group bg-brand-blue/30"
                >
                  <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Reviews Slider - Wider cards */}
          <div className="xl:w-2/3 w-full min-w-0">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
              style={{ scrollBehavior: 'smooth' }}
            >
              {reviews.map((review) => (
                <div key={review.id} className="min-w-[320px] md:min-w-[450px] bg-white rounded-[2rem] p-8 border border-transparent hover:border-brand-teal/30 transition-all duration-300 group hover:-translate-y-1 shadow-lg snap-center flex flex-col h-full">

                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-brand-teal fill-brand-teal" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-brand-teal/20 group-hover:text-brand-teal/40 transition-colors" />
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-6 text-lg font-medium flex-grow">
                    "{review.content}"
                  </p>

                  <div className="flex items-center gap-4 pt-6 border-t border-gray-100 mt-auto">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-brand-teal/20"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-brand-blue text-base">{review.name}</h4>
                        <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                      </div>
                      <span className="text-sm text-gray-500">{review.role}</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Compact Full Width Call to Action */}
        <div className="w-full bg-brand-teal rounded-3xl p-8 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent pointer-events-none"></div>

          <div className="relative z-10 text-center md:text-right">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
              هل أنت مستعد لتكون قصة النجاح التالية؟
            </h3>
            <p className="text-white/90 text-base font-medium">
              انضم إلينا اليوم وابدأ رحلتك نحو التميز
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <button className="bg-white text-brand-teal px-8 py-3 rounded-full font-bold text-base hover:shadow-lg hover:-translate-y-1 transition-all duration-300 inline-flex items-center gap-2 group/btn whitespace-nowrap">
              <span>احجز استشارتك المجانية</span>
              <ArrowLeft className="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default Testimonials;
