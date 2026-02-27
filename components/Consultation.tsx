import React, { useState } from 'react';
import { Check, ArrowLeft } from 'lucide-react';

const Consultation: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const consultations = [
    {
      id: 0,
      tabTitle: "استشارات شخصية",
      title: "استشارات شخصية",
      subtitle: "اكتشف النسخة الأفضل من نفسك",
      description: "جلسات متخصصة تساعدك على فهم ذاتك بعمق، وتجاوز الحواجز النفسية التي تعيق تقدمك، ورسم خارطة طريق واضحة لحياتك.",
      points: [
        "تعزيز الثقة بالنفس وتقدير الذات",
        "إدارة المشاعر والضغوط النفسية",
        "تحديد الأهداف الشخصية والتخطيط لها",
        "تحقيق التوازن بين جوانب الحياة المختلفة",
        "اتخاذ القرارات المصيرية بوعي",
        "تجاوز صدمات الماضي وبناء مستقبل مشرق"
      ],
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80"
    },
    {
      id: 1,
      tabTitle: "استشارات مهنية",
      title: "استشارات مهنية",
      subtitle: "قيادة مؤثرة ومسار مهني ناجح",
      description: "نقدم للقادة والمدراء والمهنيين رؤى استراتيجية لتعزيز أدائهم وتطوير مهاراتهم القيادية لتحقيق نتائج استثنائية.",
      points: [
        "تطوير المهارات القيادية والإدارية",
        "إدارة فرق العمل وتحفيز الموظفين",
        "التخطيط الاستراتيجي للمسار المهني",
        "مهارات التفاوض والإقناع",
        "التعامل مع بيئات العمل الضاغطة",
        "تحسين الإنتاجية وإدارة الوقت"
      ],
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80"
    },
    {
      id: 2,
      tabTitle: "استشارات أسرية",
      title: "استشارات أسرية",
      subtitle: "أسرة متماسكة ومستقبل واعد",
      description: "نساعدك في بناء علاقات أسرية صحية ومستقرة، وتقديم أساليب تربوية حديثة للتعامل مع الأبناء في مختلف المراحل العمرية.",
      points: [
        "حل الخلافات الزوجية وبناء التفاهم",
        "أساليب التربية الإيجابية للأبناء",
        "التعامل مع مراهقين وتحديات العصر",
        "تعزيز التواصل الفعال داخل الأسرة",
        "إدارة ميزانية الأسرة والتخطيط المالي",
        "التعامل مع التغيرات الحياتية الكبرى"
      ],
      image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80"
    },
    {
      id: 3,
      tabTitle: "استشارات مشاريع",
      title: "استشارات مشاريع",
      subtitle: "من الفكرة إلى الريادة",
      description: "مرافقة متكاملة لرواد الأعمال وأصحاب المشاريع الناشئة لتحويل أفكارهم إلى مشاريع ناجحة ومستدامة.",
      points: [
        "دراسة الجدوى وتقييم الأفكار",
        "بناء نموذج العمل التجاري",
        "استراتيجيات التسويق والمبيعات",
        "الإدارة المالية للمشاريع الصغيرة",
        "بناء العلامة التجارية والهوية",
        "توسيع النطاق والنمو في السوق"
      ],
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80"
    }
  ];

  return (
    <section className="py-[50px] bg-[#F0F8FF] overflow-hidden font-tajawal relative" dir="rtl">
      {/* Background decorative blob */}
      <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-brand-teal/5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-[1920px] relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-brand-teal font-bold tracking-widest uppercase text-sm">استشارات خاصة</span>
          <h2 className="text-4xl md:text-5xl font-black text-brand-blue mt-2 leading-tight">
            مجالات <span className="text-brand-teal">الاستشارة</span> مع المدرب
          </h2>
        </div>

        {/* Swipe Menu (Tabs) */}
        <div className="flex justify-center mb-12">
          <div className="flex overflow-x-auto pb-4 pt-2 gap-3 md:gap-4 no-scrollbar items-center w-full md:w-auto px-4 snap-x">
            {consultations.map((item, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`
                                snap-center shrink-0 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 border whitespace-nowrap
                                ${activeTab === index
                    ? 'bg-brand-blue border-brand-blue text-white shadow-lg scale-105'
                    : 'bg-white border-gray-200 text-gray-500 hover:border-brand-teal hover:text-brand-teal'}
                            `}
              >
                {item.tabTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Main Feature Card - Split Layout */}
        <div className="max-w-[1600px] mx-auto">
          <div className="bg-brand-blue rounded-[3rem] overflow-hidden shadow-[0_30px_60px_-10px_rgba(24,32,72,0.4)] relative group min-h-[600px] flex flex-col lg:flex-row">

            {/* Text Section (Right Side) */}
            <div className="lg:w-[55%] p-8 md:p-14 lg:p-20 relative z-10 flex flex-col justify-center order-2 lg:order-1">
              <div className="max-w-2xl">
                <div className="mb-2">
                  <span className="text-brand-teal font-bold text-lg tracking-wide">{consultations[activeTab].subtitle}</span>
                </div>

                <h3 className="text-4xl md:text-5xl lg:text-[56px] font-black text-white mb-6 leading-tight animate-fadeIn">
                  {consultations[activeTab].title}
                </h3>

                <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 opacity-90 animate-fadeIn animation-delay-100 border-r-4 border-brand-teal pr-6">
                  {consultations[activeTab].description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-12 animate-fadeIn animation-delay-200">
                  {consultations[activeTab].points.map((point, idx) => (
                    <div key={idx} className="flex items-center gap-3 group/item">
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-teal shrink-0 shadow-[0_0_10px_rgba(60,187,187,0.6)] group-hover/item:scale-125 transition-transform"></div>
                      <span className="text-gray-100 text-lg font-medium group-hover/item:text-white transition-colors">{point}</span>
                    </div>
                  ))}
                </div>

                <div className="animate-fadeIn animation-delay-300">
                  <button className="bg-white text-brand-blue px-10 py-4 rounded-full font-bold text-lg shadow-[0_10px_30px_rgba(255,255,255,0.1)] hover:shadow-[0_10px_40px_rgba(255,255,255,0.2)] hover:bg-gray-50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 group w-full md:w-auto justify-center">
                    <span>احجز موعدك الآن</span>
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Image Section (Left Side) */}
            <div className="lg:w-[45%] relative min-h-[400px] lg:min-h-full order-1 lg:order-2 overflow-hidden">
              <img
                key={activeTab}
                src={consultations[activeTab].image}
                alt={consultations[activeTab].title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 animate-scaleIn"
              />

              {/* Seamless Gradient Overlay: Dark Blue (Right) -> Transparent (Left) */}
              <div className="absolute inset-0 bg-gradient-to-l from-brand-blue via-brand-blue/80 to-transparent lg:via-brand-blue/60"></div>

              {/* Additional overlay for text contrast if needed on mobile */}
              <div className="absolute inset-0 bg-brand-blue/20 lg:hidden"></div>
            </div>

          </div>
        </div>

      </div>
      <style>{`
            .no-scrollbar::-webkit-scrollbar { display: none; }
            .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fadeIn {
                animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                opacity: 0;
            }
            
            @keyframes scaleIn {
                from { transform: scale(1.1); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
            .animate-scaleIn {
                animation: scaleIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            
            .animation-delay-100 { animation-delay: 0.15s; }
            .animation-delay-200 { animation-delay: 0.3s; }
            .animation-delay-300 { animation-delay: 0.45s; }
        `}</style>
    </section>
  );
};

export default Consultation;
