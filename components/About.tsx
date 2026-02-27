import React from 'react';
import { CheckCircle2, Trophy, Users, Clock } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-blue/30 skew-x-12 transform origin-top-right"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-teal/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 max-w-[1920px] relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content (Right) */}
          <div className="lg:w-1/2 text-right order-2 lg:order-1">
            <div className="flex items-center gap-2 justify-end mb-4">
              <span className="h-px w-12 bg-brand-teal"></span>
              <span className="text-brand-teal font-bold uppercase tracking-widest text-sm">من نحن</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight">
              نحن نبني <span className="text-brand-teal">قادة المستقبل</span> ونمكن المؤسسات.
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              في كوتش مي، نؤمن بأن كل فرد يمتلك إمكانيات غير محدودة. مهمتنا هي استخراج هذه الإمكانيات وتحويلها إلى نتائج ملموسة. نحن نجمع بين العلم الحديث والخبرة العملية لتقديم حلول تدريبية واستشارية عالمية المستوى.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
                <CheckCircle2 className="text-brand-teal w-6 h-6 flex-shrink-0" />
                <span className="font-bold">برامج معتمدة دولياً</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
                <CheckCircle2 className="text-brand-teal w-6 h-6 flex-shrink-0" />
                <span className="font-bold">خبراء متخصصون</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
                <CheckCircle2 className="text-brand-teal w-6 h-6 flex-shrink-0" />
                <span className="font-bold">منهجية عملية تطبيقية</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
                <CheckCircle2 className="text-brand-teal w-6 h-6 flex-shrink-0" />
                <span className="font-bold">دعم مستمر</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-12 border-t border-white/10 pt-8">
              <div>
                <div className="text-4xl font-black text-white mb-1">15+</div>
                <div className="text-gray-500 text-sm">سنة خبرة</div>
              </div>
              <div>
                <div className="text-4xl font-black text-white mb-1">5000+</div>
                <div className="text-gray-500 text-sm">متدرب</div>
              </div>
              <div>
                <div className="text-4xl font-black text-white mb-1">98%</div>
                <div className="text-gray-500 text-sm">نسبة الرضا</div>
              </div>
            </div>
          </div>

          {/* Image/Visual (Left) */}
          <div className="lg:w-1/2 relative order-1 lg:order-2">
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border-4 border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
                alt="Meeting" 
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-brand-blue/20 mix-blend-multiply"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-10 -left-10 bg-brand-teal p-8 rounded-lg shadow-xl z-20 hidden md:block">
              <Trophy className="w-12 h-12 text-white mb-2" />
              <p className="text-white font-bold text-xl">جائزة التميز</p>
              <p className="text-white/80 text-sm">في التدريب القيادي 2023</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;