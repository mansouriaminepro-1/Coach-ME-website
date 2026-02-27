import React from 'react';
import { ArrowLeft } from 'lucide-react';

const BooksSection: React.FC = () => {
    const books = [
        {
            id: 1,
            title: "دليلك الشامل للعلاج النفسي",
            subtitle: "الكتاب 1: التمهيد",
            description: "لكل من تعب من تكرار نفس الألم والأفكار والسلوك. لكل من أراد مساعدة الناس بمنهجية علمية مجربة. هذا الكتاب هو بوابتك لفهم أعماق النفس البشرية.",
            image: "https://www.psy3book.com/cdn/shop/files/PSY3_140x210mm.png?v=1765640648&width=713",
            link: "https://www.psy3book.com/products/psy3-book1-ar",
            rotation: "-rotate-2",
        },
        {
            id: 2,
            title: "دليلك الشامل للعلاج النفسي",
            subtitle: "الكتاب 2: الحزن والغضب والتوتر",
            description: "من حزنه أعمق من فرحه وغضبه أسرع من هدوئه. كل شعور مؤلم هو رسالة... وهذا الكتاب دليلك لفهمها وتجاوزها. خطوات عملية للتعامل مع المشاعر الصعبة.",
            image: "https://www.psy3book.com/cdn/shop/files/PSY3_ar_livre2_140x210mm.png?v=1761745733&width=713",
            link: "https://www.psy3book.com/products/psy3-book2-ar",
            rotation: "rotate-2",
        }
    ];

    return (
        <section className="py-[50px] bg-[#F0F8FF] font-tajawal overflow-hidden" dir="rtl">
            <div className="container mx-auto px-6 max-w-[1100px]">

                {/* Header */}
                <div className="text-center mb-16 md:mb-24">
                    <span className="text-brand-teal font-black tracking-widest uppercase text-sm mb-2 block">المكتبة</span>
                    <h2 className="text-4xl md:text-5xl lg:text-[56px] font-black text-brand-blue leading-tight tracking-tight">
                        إصدارات <span className="text-brand-teal font-black">مركز كوتش مي</span>
                    </h2>
                </div>

                {/* Books Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20">
                    {books.map((book) => (
                        <div key={book.id} className="flex flex-col group">

                            {/* Image & Card Container */}
                            <div className="relative mb-10 pt-12 md:pt-16">
                                {/* Dark Blue Card Backdrop */}
                                <div className="w-full h-[240px] md:h-[280px] bg-brand-blue rounded-3xl overflow-hidden relative shadow-[0_15px_30px_rgba(24,32,72,0.15)] mt-4">
                                    {/* Subtle Initial/Logo Pattern inside card */}
                                    <div className="absolute inset-0 flex flex-wrap items-center justify-center opacity-[0.03] select-none -rotate-12 scale-[1.8]">
                                        <span className="text-white font-serif text-[120px] font-black leading-none whitespace-nowrap">
                                            PSY3 PSY3 PSY3<br />
                                            PSY3 PSY3 PSY3<br />
                                            PSY3 PSY3 PSY3
                                        </span>
                                    </div>
                                </div>

                                {/* Floating Book Image */}
                                <div className="absolute top-0 bottom-[-10px] md:bottom-[-20px] left-0 right-0 flex justify-center z-10 pointer-events-none">
                                    <img
                                        src={book.image}
                                        alt={book.subtitle}
                                        className={`h-full w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.5)] transform transition-transform duration-500 group-hover:scale-105 pointer-events-auto ${book.rotation}`}
                                    />
                                </div>
                            </div>

                            {/* Data Content */}
                            <div className="px-2 text-right">
                                {/* Title with Dot */}
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-2.5 h-2.5 rounded-full bg-brand-teal shrink-0"></div>
                                    <h3 className="text-xl md:text-[22px] font-medium text-brand-blue">
                                        {book.title}
                                    </h3>
                                </div>

                                {/* Subtitle */}
                                <h4 className="text-[22px] md:text-2xl font-black text-brand-dark mb-4">
                                    {book.subtitle}
                                </h4>

                                {/* Description */}
                                <p className="text-gray-600 leading-relaxed mb-8 text-[17px] min-h-[90px]">
                                    {book.description}
                                </p>

                                {/* Buy Button matching reference */}
                                <a
                                    href={book.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center justify-center gap-2 bg-brand-teal text-white px-8 py-3.5 rounded-full font-bold text-[16px] uppercase hover:bg-[#2da3a3] transition-all duration-300 shadow-[0_4px_20px_rgba(60,187,187,0.3)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(60,187,187,0.4)] w-max"
                                >
                                    <span>احصل عليه مجانًا</span>
                                    <ArrowLeft className="w-5 h-5 mr-1 transform group-hover:-translate-x-1 transition-transform duration-300" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default BooksSection;
