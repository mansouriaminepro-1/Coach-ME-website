
import React from 'react';
import { ArrowLeft, Video, PlayCircle, Clock } from 'lucide-react';

const Services: React.FC = () => {
  const packages = [
    {
      title: "دبلوم في التنمية الذاتية",
      price: "MAD 3450",
      priceEu: "€ 345",
      duration: "18 حصة",
      tag: "الأكثر طلباً",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "قواعد البرمجة اللغوية العصبية (PNL) - 8 حصص",
        "قانون الجذب - 3 حصص",
        "القوانين 9 لتحرير القدرات الداخلية - 7 حصص"
      ]
    },
    {
      title: "دبلوم مدرب في التنمية الذاتية",
      price: "MAD 3700",
      priceEu: "€ 370",
      duration: "18 حصة",
      tag: "شهادة مدرب",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "علاج التوتر والوقاية منه - 4 حصص",
        "تدريب العقل - 2 حصص",
        "ألعاب اللاواعي - 3 حصص",
        "التخطيط الإستراتيجي - 3 حصص",
        "الكلمة أمام الجمهور - 2 حصص",
        "تقنيات المدرب - 4 حصص"
      ]
    },
    {
      title: "دبلوم مدرب حياة",
      price: "MAD 7450",
      priceEu: "€ 745",
      duration: "36 حصة",
      tag: "شامل",
      image: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "تحليل الشخصية (9 تحليلات) - 17 حصة",
        "الاسترخاء العميق (13) - 5 حصص",
        "الحب والذكاء العاطفي - 2 حصص",
        "ألعاب 120 حكمة - 8 حصص",
        "منهجية المعالجة - 4 حصص"
      ]
    },
    {
      title: "دبلوم مدرب رجال الأعمال",
      price: "MAD 3700",
      priceEu: "€ 370",
      duration: "18 حصة",
      tag: "للأعمال",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "الاستراتيجية الجديدة في التسويق - 6 حصص",
        "تقنيات البيع - 2 حصص",
        "120 مفتاح للنجاح المالي - 8 حصص"
      ]
    },
    {
      title: "دبلوم مستشار أسري",
      price: "MAD 3700",
      priceEu: "€ 370",
      duration: "18 حصة",
      tag: "أسري",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "تدريب الأزواج - 4 حصص",
        "تدريب الآباء والمراهقين - 7 حصص",
        "التدريب المدرسي - 3 حصص",
        "المربي الناجح - 4 حصص",
        "إنشاء مشروع شخصي - 2 حصص"
      ]
    },
    {
      title: "ماستر مدرب حياة / مستشار أسري",
      price: "MAD 7950",
      priceEu: "€ 795",
      duration: "36 حصة",
      tag: "الماستر",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "استشارات تمثيلية",
        "معالجة عملية لحالات مشخصة",
        "تطبيق متقدم"
      ]
    }
  ];

  return (
    <section className="py-[50px] bg-[#F0F8FF] relative overflow-hidden font-sans">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>

      <div className="container mx-auto px-6 lg:px-[100px] max-w-[1920px] relative z-10">

        <div className="text-center mb-16">
          <span className="text-brand-teal font-bold tracking-widest uppercase text-sm">باقات التدريب</span>
          <h2 className="text-4xl md:text-5xl font-black text-brand-blue mt-2 leading-tight">
            اختر المسار <span className="text-brand-teal">المناسب لطموحك</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <div key={idx} className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">

              {/* Image */}
              <div className="absolute inset-0">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F142E] via-[#0F142E]/70 to-transparent opacity-90 transition-opacity duration-300"></div>

              {/* Topics Info - Animated Slide In from Top */}
              <div className="absolute top-0 left-0 right-0 p-6 flex flex-col gap-2 translate-y-[-100%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out z-30">
                <h4 className="text-brand-teal font-bold text-sm mb-1">المواد:</h4>
                <ul className="text-white text-xs font-medium space-y-1.5 leading-relaxed bg-black/40 p-4 rounded-xl border border-white/10 backdrop-blur-md">
                  {pkg.topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-1.5 shrink-0"></span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Center Play Icon - Scales Up on Hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                  <PlayCircle className="w-10 h-10 text-white fill-white/20" />
                </div>
              </div>

              {/* Floating Badge (Original Design) */}
              <div className="absolute left-6 top-[55%] -translate-y-1/2 z-20 transition-all duration-500 group-hover:opacity-0">
                <div className="bg-white/10 backdrop-blur-md border border-white/10 px-5 py-1.5 rounded-full text-white font-bold text-sm shadow-lg">
                  {pkg.duration}
                </div>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 z-30 transform transition-transform duration-500 group-hover:translate-y-2">

                <div className="text-right mb-6">
                  <span className="text-brand-teal font-bold text-sm mb-1 block tracking-wider">{pkg.tag}</span>
                  <h3 className="text-2xl font-black text-white leading-tight group-hover:text-brand-teal transition-colors">
                    {pkg.title}
                  </h3>
                </div>

                <div className="flex items-end justify-between border-t border-white/10 pt-6">
                  <button className="w-12 h-12 bg-brand-teal rounded-full flex items-center justify-center hover:bg-[#2da3a3] transition-all shadow-[0_0_20px_rgba(60,187,187,0.4)] group-hover:scale-110">
                    <ArrowLeft className="w-6 h-6 text-white" />
                  </button>
                  <div className="text-right">
                    <div className="text-2xl font-black text-white">{pkg.price}</div>
                    <div className="text-gray-400 text-sm font-medium">{pkg.priceEu}</div>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
