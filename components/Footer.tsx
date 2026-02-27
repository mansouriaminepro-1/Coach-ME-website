import React from 'react';
import { Facebook, Instagram, Youtube, Phone, MapPin, Mail, ArrowLeft } from 'lucide-react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const links = [
    { label: 'من نحن', href: '#' },
    { label: 'الخدمات', href: '#' },
    { label: 'الدبلومات', href: '#' },
    { label: 'الكتب', href: '#' },
    { label: 'آراء العملاء', href: '#' },
    { label: 'الأسئلة الشائعة', href: '#' },
  ];

  return (
    <footer className="bg-brand-dark text-white font-tajawal rounded-t-[30px]" dir="rtl">

      {/* Subtle background blobs */}
      <div className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-teal/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none" />

        <div className="container mx-auto px-6 max-w-[1280px] pt-20 pb-14 relative z-10">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

            {/* Brand column */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-5">
                <img src="/unnamed.png" alt="Coach Mohammed Errohi" className="w-[70px] h-[70px] object-contain" />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-7 max-w-[220px]">
                مركز تدريب وتطوير الذات. نساعدك على بناء النسخة الأفضل من نفسك بمنهجية مجربة وأسلوب عملي.
              </p>
              <div className="flex gap-3">
                {[Facebook, Instagram, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-teal hover:border-brand-teal hover:text-white transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6">روابط سريعة</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 text-sm hover:text-brand-teal transition-colors duration-200 flex items-center gap-1.5 group w-fit"
                    >
                      <ArrowLeft className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-brand-teal" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6">تواصل معنا</h4>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                  <span className="text-gray-400 text-sm leading-relaxed">
                    12 Rue Oslo، أوقيان،<br />الرباط 10000، المغرب
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-brand-teal shrink-0" />
                  <span className="text-gray-400 text-sm" dir="ltr">+212 6 00 00 00 00</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-brand-teal shrink-0" />
                  <span className="text-gray-400 text-sm">info@coachme.center</span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6">النشرة البريدية</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                أفضل النصائح والمقالات في التنمية الذاتية — مباشرة إلى بريدك.
              </p>
              <form className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="بريدك الإلكتروني"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-brand-teal/60 focus:ring-1 focus:ring-brand-teal/20 transition-all"
                />
                <button
                  type="submit"
                  className="w-full bg-brand-teal text-white font-bold text-sm py-3 rounded-xl hover:bg-[#2da3a3] transition-colors duration-300"
                >
                  اشتراك
                </button>
              </form>
            </div>

          </div>

          {/* ── Bottom bar ── */}
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-xs">
              © {year} CoachMe Center — جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-600 text-xs hover:text-brand-teal transition-colors">الشروط والأحكام</a>
              <a href="#" className="text-gray-600 text-xs hover:text-brand-teal transition-colors">سياسة الخصوصية</a>
            </div>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;