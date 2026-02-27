import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';

const ContactUs: React.FC = () => {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', serviceType: '', program: '', deliveryMode: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="contact" className="py-[50px] bg-[#F0F8FF] text-brand-blue relative overflow-hidden font-tajawal" dir="rtl">
            {/* Subtle decorative blobs */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-teal/5 rounded-full blur-[150px] -translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3 pointer-events-none" />

            <div className="container mx-auto px-6 max-w-[1280px] relative z-10">

                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

                    {/* ── Left: Info column ── */}
                    <div className="lg:w-5/12 shrink-0 lg:sticky lg:top-24">

                        <span className="text-brand-teal font-bold tracking-widest uppercase text-sm block mb-5">
                            تواصل معنا
                        </span>

                        <h2 className="text-4xl md:text-5xl font-black leading-[1.2] mb-6 text-brand-blue">
                            ابدأ رحلتك<br />
                            <span className="text-brand-teal">اليوم</span>
                        </h2>

                        <p className="text-brand-blue/60 text-lg leading-relaxed mb-12 max-w-sm">
                            نحن هنا لمساعدتك في اتخاذ الخطوة الأولى. أرسل لنا رسالة وسنرد في أقرب وقت ممكن.
                        </p>

                        {/* Contact rows */}
                        <div className="flex flex-col gap-7">

                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-2xl border border-brand-blue/10 flex items-center justify-center bg-white flex-shrink-0 shadow-sm">
                                    <Phone className="w-5 h-5 text-brand-teal" />
                                </div>
                                <div>
                                    <p className="text-xs text-brand-blue/40 font-semibold uppercase tracking-wider mb-0.5">هاتف</p>
                                    <p className="text-brand-blue font-bold text-lg leading-tight" dir="ltr"> +212 6 52 52 52 62</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-2xl border border-brand-blue/10 flex items-center justify-center bg-white flex-shrink-0 shadow-sm">
                                    <Mail className="w-5 h-5 text-brand-teal" />
                                </div>
                                <div>
                                    <p className="text-xs text-brand-blue/40 font-semibold uppercase tracking-wider mb-0.5">بريد إلكتروني</p>
                                    <p className="text-brand-blue font-bold text-lg leading-tight" dir="ltr">postmaster@coachme.center</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-2xl border border-brand-blue/10 flex items-center justify-center bg-white flex-shrink-0 shadow-sm">
                                    <Clock className="w-5 h-5 text-brand-teal" />
                                </div>
                                <div>
                                    <p className="text-xs text-brand-blue/40 font-semibold uppercase tracking-wider mb-0.5">أوقات العمل</p>
                                    <p className="text-brand-blue font-bold text-lg leading-tight">السبت – الخميس · 9ص – 6م</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-2xl border border-brand-blue/10 flex items-center justify-center bg-white flex-shrink-0 shadow-sm">
                                    <MapPin className="w-5 h-5 text-brand-teal" />
                                </div>
                                <div>
                                    <p className="text-xs text-brand-blue/40 font-semibold uppercase tracking-wider mb-0.5">الموقع</p>
                                    <p className="text-brand-blue font-bold text-lg leading-tight">12 Rue Oslo، أوقيان، الرباط</p>
                                </div>
                            </div>
                        </div>

                        {/* Rating strip */}
                        <div className="mt-14 pt-8 border-t border-brand-blue/10 flex items-center gap-3">
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill="#3CBBBB" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9.52447 1.46353C9.67415 1.00287 10.3259 1.00287 10.4755 1.46353L12.1329 6.56434C12.1998 6.77035 12.3918 6.90983 12.6084 6.90983H17.9717C18.4561 6.90983 18.6575 7.52964 18.2656 7.81434L13.9266 10.9668C13.7514 11.0941 13.678 11.3198 13.745 11.5258L15.4023 16.6266C15.552 17.0873 15.0248 17.4704 14.6329 17.1857L10.2939 14.0332C10.1186 13.9059 9.88135 13.9059 9.70611 14.0332L5.3671 17.1857C4.97524 17.4704 4.448 17.0873 4.59768 16.6266L6.25503 11.5258C6.32197 11.3198 6.24864 11.0941 6.07339 10.9668L1.73438 7.81434C1.34253 7.52964 1.54392 6.90983 2.02828 6.90983H7.39159C7.6082 6.90983 7.80018 6.77035 7.86712 6.56434L9.52447 1.46353Z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-brand-blue/50 text-sm">
                                <span className="text-brand-blue font-bold">4.9</span> · أكثر من 1,200 تقييم
                            </p>
                        </div>
                    </div>

                    {/* ── Right: Form panel ── */}
                    <div className="w-full lg:flex-1">
                        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_4px_40px_rgba(24,32,72,0.08)] border border-brand-blue/8">
                            {submitted ? (
                                <div className="flex flex-col items-center justify-center text-center py-16 gap-5">
                                    <div className="w-16 h-16 rounded-full bg-brand-teal/10 flex items-center justify-center">
                                        <CheckCircle2 className="w-8 h-8 text-brand-teal" />
                                    </div>
                                    <h3 className="text-2xl font-black text-brand-blue">تم الإرسال بنجاح!</h3>
                                    <p className="text-brand-blue/50 leading-relaxed max-w-xs">
                                        شكراً لتواصلك معنا. سنرد عليك خلال 24 ساعة.
                                    </p>
                                    <button
                                        onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }); }}
                                        className="mt-2 text-brand-teal font-bold text-sm underline underline-offset-4 hover:opacity-70 transition-opacity"
                                    >
                                        إرسال رسالة أخرى
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                                    <div className="text-right">
                                        <h3 className="text-2xl font-black text-brand-blue mb-1">أرسل لنا رسالة</h3>
                                        <p className="text-brand-blue/40 text-sm">سنرد عليك في أقرب وقت ممكن.</p>
                                    </div>

                                    {/* Name & Phone */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                                        <div className="text-right">
                                            <label className="text-xs text-brand-blue/40 font-semibold mb-2 block">الاسم الكامل</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="محمد الروحي"
                                                className="w-full bg-gray-50 border border-brand-blue/10 rounded-xl px-4 py-3.5 text-brand-blue placeholder-brand-blue/25 text-sm focus:outline-none focus:border-brand-teal/60 focus:ring-1 focus:ring-brand-teal/20 transition-all font-tajawal text-right"
                                            />
                                        </div>
                                        <div className="text-right">
                                            <label className="text-xs text-brand-blue/40 font-semibold mb-2 block">رقم الهاتف</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={form.phone}
                                                onChange={handleChange}
                                                placeholder="+212 6 52 52 52 62"
                                                className="w-full bg-gray-50 border border-brand-blue/10 rounded-xl px-4 py-3.5 text-brand-blue placeholder-brand-blue/25 text-sm focus:outline-none focus:border-brand-teal/60 focus:ring-1 focus:ring-brand-teal/20 transition-all font-tajawal text-right"
                                                dir="ltr"
                                            />
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="text-right">
                                        <label className="text-xs text-brand-blue/40 font-semibold mb-2 block">البريد الإلكتروني</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="example@email.com"
                                            className="w-full bg-gray-50 border border-brand-blue/10 rounded-xl px-4 py-3.5 text-brand-blue placeholder-brand-blue/25 text-sm focus:outline-none focus:border-brand-teal/60 focus:ring-1 focus:ring-brand-teal/20 transition-all font-tajawal text-right"
                                            dir="ltr"
                                        />
                                    </div>

                                    {/* Service Category */}
                                    <div className="text-right">
                                        <label className="text-xs text-brand-blue/40 font-semibold mb-2 block">نوع الخدمة المطلوبة</label>
                                        <select
                                            name="serviceType"
                                            value={form.serviceType}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-gray-50 border border-brand-blue/10 rounded-xl px-4 py-3.5 text-brand-blue text-sm focus:outline-none focus:border-brand-teal/60 focus:ring-1 focus:ring-brand-teal/20 transition-all font-tajawal appearance-none text-right cursor-pointer"
                                        >
                                            <option value="" disabled>اختر نوع الخدمة...</option>
                                            <option value="training">دبلومات وتدريب</option>
                                            <option value="consultation">استشارة خاصة</option>
                                        </select>
                                    </div>

                                    {/* Conditional Selections based on Category */}
                                    {form.serviceType && (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            {/* Specific Program/Consultation */}
                                            <div className="text-right">
                                                <label className="text-xs text-brand-blue/40 font-semibold mb-2 block">
                                                    {form.serviceType === 'training' ? 'اختر الدبلوم' : 'اختر نوع الاستشارة'}
                                                </label>
                                                <select
                                                    name="program"
                                                    value={form.program}
                                                    onChange={handleChange}
                                                    required
                                                    className="w-full bg-gray-50 border border-brand-blue/10 rounded-xl px-4 py-3.5 text-brand-blue text-sm focus:outline-none focus:border-brand-teal/60 focus:ring-1 focus:ring-brand-teal/20 transition-all font-tajawal appearance-none text-right cursor-pointer"
                                                >
                                                    <option value="" disabled>المرجو الاختيار...</option>
                                                    {form.serviceType === 'training' ? (
                                                        <>
                                                            <option value="self_dev">دبلوم في التنمية الذاتية</option>
                                                            <option value="self_dev_coach">دبلوم مدرب في التنمية الذاتية</option>
                                                            <option value="life_coach">دبلوم مدرب حياة</option>
                                                            <option value="business_coach">دبلوم مدرب رجال الأعمال</option>
                                                            <option value="family_consultant">دبلوم مستشار أسري</option>
                                                            <option value="master_coach">ماستر مدرب حياة / مستشار أسري</option>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <option value="personal">استشارة شخصية / نفسية</option>
                                                            <option value="family">استشارة أسرية / زوجية</option>
                                                            <option value="career">استشارة مهنية / أعمال</option>
                                                        </>
                                                    )}
                                                </select>
                                            </div>

                                            {/* Mode of Delivery */}
                                            <div className="text-right">
                                                <label className="text-xs text-brand-blue/40 font-semibold mb-2 block">طريقة الحضور</label>
                                                <select
                                                    name="deliveryMode"
                                                    value={form.deliveryMode}
                                                    onChange={handleChange}
                                                    required
                                                    className="w-full bg-gray-50 border border-brand-blue/10 rounded-xl px-4 py-3.5 text-brand-blue text-sm focus:outline-none focus:border-brand-teal/60 focus:ring-1 focus:ring-brand-teal/20 transition-all font-tajawal appearance-none text-right cursor-pointer"
                                                >
                                                    <option value="" disabled>طريقة الحضور المفضل...</option>
                                                    <option value="online_live">مباشر عبر الإنترنت (Zoom/Meet)</option>
                                                    {form.serviceType === 'training' && <option value="recorded">منصة مسجلة مسبقاً</option>}
                                                    <option value="onsite">حضورياً في المركز</option>
                                                </select>
                                            </div>
                                        </div>
                                    )}

                                    {/* Message */}
                                    <div className="text-right">
                                        <label className="text-xs text-brand-blue/40 font-semibold mb-2 block">رسالتك (اختياري)</label>
                                        <textarea
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            rows={4}
                                            placeholder="أخبرنا عن هدفك أو سؤالك..."
                                            className="w-full bg-gray-50 border border-brand-blue/10 rounded-xl px-4 py-3.5 text-brand-blue placeholder-brand-blue/25 text-sm focus:outline-none focus:border-brand-teal/60 focus:ring-1 focus:ring-brand-teal/20 transition-all resize-none font-tajawal text-right"
                                        />
                                    </div>

                                    {/* Submit Button Area */}
                                    <div className="flex flex-row-reverse items-center justify-between pt-2 border-t border-brand-blue/8">
                                        <button
                                            type="submit"
                                            className="inline-flex items-center gap-3 bg-brand-blue text-white font-bold text-sm px-7 py-3.5 rounded-full hover:bg-brand-teal transition-colors duration-300 group"
                                        >
                                            <span>إرسال الرسالة</span>
                                            <Send className="w-4 h-4 group-hover:-translate-x-1 transition-transform rotate-180" />
                                        </button>
                                        <p className="text-brand-blue/30 text-xs">جميع المعلومات محمية وسرية</p>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default ContactUs;
