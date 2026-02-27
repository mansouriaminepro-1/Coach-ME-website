import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

const faqs = [
    {
        id: 1,
        question: 'ما الفرق بين الكوتشينج والعلاج النفسي التقليدي؟',
        answer:
            'الكوتشينج يركز على الحاضر والمستقبل ويساعدك على استكشاف طاقتك الكامنة وتحقيق أهدافك بطريقة عملية وسريعة. بينما العلاج النفسي يتعمق في الماضي للتعامل مع الاضطرابات النفسية. في كوتش مي نجمع بين الأسلوبين بمنهجية فريدة تجعل التغيير ممتعاً وفعّالاً.'
    },
    {
        id: 2,
        question: 'كيف تتم جلسات التدريب والاستشارة؟',
        answer:
            'تتم الجلسات إما حضورياً في مركزنا أو عبر الإنترنت بالنسبة للعملاء خارج المنطقة. كل جلسة مصممة خصيصاً لاحتياجاتك ومصممة بأسلوب عملي تطبيقي يجعل كل دقيقة ذات قيمة. نوفر أيضاً خطط دفع مرنة تناسب الجميع.'
    },
    {
        id: 3,
        question: 'ما هي البرامج والدبلومات التي تقدمونها؟',
        answer:
            'نقدم أكثر من 10 دبلومات حصرية في مجالات التنمية الذاتية، البرمجة اللغوية العصبية (PNL)، الذكاء العاطفي، الاستشارة الأسرية، وبناء الشخصية. تشمل البرامج ما بين 18 و72 حصة تدريبية وفق المستوى المختار، وتنتهي بشهادة معتمدة.'
    },
    {
        id: 4,
        question: 'هل البرامج مناسبة لي حتى لو لم أكن أعاني من مشكلة معينة؟',
        answer:
            'بالتأكيد! برامجنا ليست فقط لمن يعاني من صعوبات، بل هي لكل شخص يريد تطوير نفسه والارتقاء بمستوى حياته. سواء كنت مديراً يريد تحسين قيادته، أو شاباً يبحث عن اتجاهه في الحياة، أو شخصاً يريد علاقات أقوى وأكثر توازناً — هنا مكانك.'
    },
    {
        id: 5,
        question: 'كيف أبدأ ؟ وهل تتوفر استشارة مجانية؟',
        answer:
            'البداية سهلة! فقط تواصل معنا عبر النموذج أدناه أو اتصل بنا مباشرة. نبدأ بجلسة تشخيصية أولية نتعرف فيها على وضعك وأهدافك، ثم نصمم لك خطة مخصصة. نعم، نوفر استشارة تعريفية مجانية للمبتدئين الجدد.'
    }
];

const FAQ: React.FC = () => {
    const [openId, setOpenId] = useState<number | null>(1);

    const toggle = (id: number) => {
        setOpenId(prev => (prev === id ? null : id));
    };

    return (
        <section className="py-[50px] bg-[#F0F8FF] font-tajawal relative overflow-hidden" dir="rtl">
            {/* Background decorative blobs */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-teal/5 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 translate-y-1/2" />

            <div className="container mx-auto px-6 max-w-[900px] relative z-10">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-brand-teal font-bold tracking-widest uppercase text-sm block mb-2">الأسئلة الشائعة</span>
                    <h2 className="text-4xl md:text-5xl font-black text-brand-blue mt-2 leading-tight mb-4">
                        كل ما تريد معرفته <span className="text-brand-teal">قبل البدء</span>
                    </h2>
                    <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
                        جمعنا أكثر الأسئلة التي يطرحها عملاؤنا الجدد. لم تجد إجابتك؟ تواصل معنا مباشرة.
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="flex flex-col gap-4">
                    {faqs.map((faq, index) => {
                        const isOpen = openId === faq.id;
                        return (
                            <div
                                key={faq.id}
                                className={`group rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen
                                    ? 'border-brand-teal/40 bg-white shadow-[0_8px_30px_rgba(60,187,187,0.1)]'
                                    : 'border-gray-200 bg-white hover:border-brand-teal/30 hover:shadow-md'
                                    }`}
                            >
                                <button
                                    onClick={() => toggle(faq.id)}
                                    className="w-full flex items-center justify-between px-6 py-5 text-right"
                                >
                                    <div className="flex items-center gap-4">
                                        <span
                                            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-all duration-300 ${isOpen ? 'bg-brand-teal text-white' : 'bg-brand-blue/10 text-brand-blue'
                                                }`}
                                        >
                                            {index + 1}
                                        </span>
                                        <span
                                            className={`text-base md:text-lg font-bold transition-colors duration-300 ${isOpen ? 'text-brand-teal' : 'text-brand-blue group-hover:text-brand-teal'
                                                }`}
                                        >
                                            {faq.question}
                                        </span>
                                    </div>
                                    <ChevronDown
                                        className={`w-5 h-5 flex-shrink-0 mr-2 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-teal' : 'text-gray-400'
                                            }`}
                                    />
                                </button>

                                <div
                                    className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                        } overflow-hidden`}
                                >
                                    <p className="px-6 pb-6 pr-[4.5rem] text-gray-600 leading-loose text-base">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-2 bg-brand-blue/5 border border-brand-blue/10 rounded-2xl px-6 py-4">
                        <Sparkles className="w-5 h-5 text-brand-teal" />
                        <span className="text-brand-blue font-bold text-sm">
                            لم تجد إجابتك؟&nbsp;
                        </span>
                        <a
                            href="#contact"
                            className="text-brand-teal font-black text-sm hover:underline underline-offset-2 transition-all"
                        >
                            اسألنا مباشرة ←
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
