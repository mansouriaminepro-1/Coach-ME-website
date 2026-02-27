
import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ArrowLeft } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'الرئيسية', href: '#' },
    { title: 'من نحن', href: '#' },
    { title: 'تدريب', href: '#' },
    { title: 'استشارة', href: '#' },
    { title: 'موارد', href: '#' },
    { title: 'تواصل معنا', href: '#' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-tajawal`}
      >
        {/* Main Header */}
        <div
          className={`
            w-full transition-all duration-300 border-b border-white/5
            ${isScrolled
              ? 'bg-brand-blue/95 backdrop-blur-lg py-3 shadow-md'
              : 'bg-transparent py-5 shadow-none'
            }
          `}
        >
          <div className="container mx-auto px-6 lg:px-16 max-w-[1920px] flex items-center justify-between">

            {/* Logo */}
            <div className="flex items-center cursor-pointer group select-none">
              <img src="/unnamed.png" alt="Coach Mohammed Errohi" className="w-[60px] h-[60px] object-contain group-hover:scale-105 transition-all duration-300" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="relative text-white/90 font-medium hover:text-brand-teal transition-colors text-[15px] px-4 py-2 rounded-md hover:bg-white/[0.03]"
                >
                  {link.title}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-6">

              {/* Language Switcher */}
              <button className="flex items-center gap-1.5 text-white/70 hover:text-white px-2 py-1.5 transition-all text-sm font-bold group">
                <Globe className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform duration-500" />
                <span>العربية</span>
              </button>

              {/* CTA Button */}
              <button className="bg-brand-teal hover:bg-[#2da3a3] text-white pl-6 pr-5 py-2.5 rounded-full font-bold text-sm shadow-[0_4px_15px_rgba(60,187,187,0.2)] hover:shadow-[0_6px_20px_rgba(60,187,187,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-2 group overflow-hidden relative">
                <span className="relative z-10">تقديم طلب</span>
                <ArrowLeft className="w-4 h-4 relative z-10 group-hover:-translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors active:scale-95"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-brand-dark/90 backdrop-blur-xl transition-opacity duration-500 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMobileMenuOpen(false)}
        ></div>

        {/* Menu Panel */}
        <div className={`absolute top-0 right-0 h-full w-[280px] bg-brand-blue shadow-[-20px_0_40px_rgba(0,0,0,0.6)] transform transition-transform duration-500 cubic-bezier(0.2, 1, 0.3, 1) ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 flex flex-col h-full font-tajawal relative overflow-y-auto">

            {/* Mobile Header */}
            <div className="flex justify-between items-center mb-8 pb-6 border-b border-white/10">
              <div className="flex items-center">
                <img src="/unnamed.png" alt="Coach Mohammed Errohi" className="w-12 h-12 object-contain" />
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/60 hover:text-white p-1.5 hover:bg-white/10 rounded-full transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="text-white/80 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl font-bold text-base transition-all flex justify-between items-center group"
                >
                  <span>{link.title}</span>
                  <ArrowLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-brand-teal" />
                </a>
              ))}
            </nav>

            {/* Mobile Footer */}
            <div className="mt-auto pt-8 flex flex-col gap-4">
              <button className="w-full bg-brand-teal text-white py-4 rounded-xl font-bold text-base shadow-lg flex justify-center items-center gap-2">
                <span>تقديم طلب</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
