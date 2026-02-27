
import React, { useState, useEffect, useRef } from 'react';

// Custom hook for counting animation
const useCountUp = (target: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = target;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function: easeOutExpo
      const easingProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      const currentCount = easingProgress * (end - start) + start;
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target, duration]);

  return { count, elementRef };
};

const AnimatedNumber: React.FC<{ target: number; decimals?: number; duration?: number; className?: string }> = ({
  target,
  decimals = 0,
  duration = 2000,
  className
}) => {
  const { count, elementRef } = useCountUp(target, duration);

  const formattedCount = count.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return <span ref={elementRef} className={className}>{formattedCount}</span>;
};

const Stats: React.FC = () => {
  return (
    <div className="relative z-30 -mt-[74px] lg:-mt-[90px] pb-[50px] font-tajawal" dir="rtl">
      {/* Container */}
      <div className="container mx-auto px-6 max-w-[1280px]">

        {/* The White Card */}
        <div className="bg-white rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.06)] relative py-12 px-6 md:px-10 border border-gray-50">

          {/* Content Grid - 4 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-gray-100">

            {/* Column 1: Coach */}
            <div className="flex flex-col items-center text-center px-2 md:px-4 group h-full justify-center pt-8 first:pt-0 lg:pt-0">
              <div className="h-[50px] flex items-center justify-center mb-4">
                <div className="w-[42px] h-[42px] text-[#3CBBBB] transition-transform duration-500 group-hover:scale-110">
                  <svg viewBox="0 0 54 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path d="M19.6512 13.2813C20.3831 10.1222 18.4156 6.96797 15.2565 6.23604C12.0975 5.5041 8.94321 7.47166 8.21128 10.6307C7.47934 13.7897 9.4469 16.944 12.6059 17.6759C15.765 18.4079 18.9193 16.4403 19.6512 13.2813Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6.42187 48.3819L3.87916 46.2497C2.9271 45.5753 2.12463 44.7113 1.52262 43.7119C0.920605 42.7125 0.532073 41.5995 0.381023 40.4426L0.00254549 30.6249C-0.0971851 27.7958 2.74936 25.204 5.77032 24.3443C8.44069 23.7627 11.166 23.4711 13.8989 23.4745C16.3464 23.4853 18.7887 23.2507 21.1893 22.774C24.7275 21.9876 28.1814 20.8613 31.5031 19.4108C32.0981 19.0591 32.7959 18.9214 33.4799 19.0206C34.164 19.1198 34.7932 19.4499 35.2638 19.9562C35.5571 20.2704 35.7804 20.6434 35.9184 21.0505C36.0565 21.4575 36.1062 21.8894 36.0645 22.3172C36.0229 22.745 35.8908 23.159 35.6768 23.5318C35.4628 23.9046 35.1721 24.2277 34.8237 24.4794L20.8034 32.271L20.4243 62.0096C20.3754 62.7934 20.0361 63.5309 19.4726 64.0779C18.909 64.6248 18.1617 64.942 17.3767 64.9675C16.9266 65.0303 16.4683 65.0019 16.0293 64.8843C15.5902 64.7666 15.1795 64.562 14.8211 64.2825C14.4627 64.003 14.1638 63.6543 13.9427 63.2571C13.7216 62.8599 13.5828 62.4224 13.534 61.9705L13.6111 50.3689L13.534 61.9831C13.5265 63.7505 11.5547 65.1303 9.58406 64.9561C8.79918 64.9259 8.05348 64.6041 7.49319 64.0537C6.93291 63.5032 6.59843 62.7635 6.55439 61.9793L6.457 32.237" stroke="#001641" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M33.5784 25.1687V64.5408" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M33.5784 0V19.0359" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M53.9213 16.6522C47.1762 13.2071 40.4301 16.4161 33.6851 12.971V1.48309C40.4301 4.92821 47.1762 1.71918 53.9213 5.1643C51.5799 6.3697 49.5016 8.02819 47.8065 10.0435C50.1641 11.9279 52.2252 14.1556 53.9213 16.6522Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#001641] mb-1.5">مدرب خبير</h3>
              <p className="text-[#001641]/90 text-[14px] leading-[1.7] max-w-[240px] mx-auto min-h-[72px]">
                مدرب تنمية ذاتية ومستشار و متحدث.<br />أعمل في مجال التدريب والاستشارات<br />و تطوير الذاتي منذ 2010
              </p>
            </div>

            {/* Column 2: +4,000 Stats */}
            <div className="flex flex-col items-center text-center px-2 md:px-4 group h-full justify-center pt-8 lg:pt-0">
              <div className="h-[50px] flex items-center justify-center mb-4">
                <div className="flex items-center justify-center gap-0.5 transition-transform duration-500 group-hover:scale-110" dir="ltr">
                  <span className="text-[#3CBBBB] text-[30px] font-bold font-sans">+</span>
                  <AnimatedNumber
                    target={4000}
                    className="text-[#001641] text-[36px] font-bold font-sans tracking-tight"
                  />
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#001641] mb-1.5">جلسة تدريبية</h3>
              <p className="text-[#001641]/90 text-[14px] leading-[1.7] max-w-[240px] mx-auto min-h-[72px]">
                أكثر من 4000 جلسة تدريب واستشارة<br />رافقت آلاف الأشخاص في تجاوز التحديات<br />الشخصية والمهنية في حياتهم
              </p>
            </div>

            {/* Column 3: Author */}
            <div className="flex flex-col items-center text-center px-2 md:px-4 group h-full justify-center pt-8 lg:pt-0">
              <div className="h-[50px] flex items-center justify-center mb-4">
                <div className="w-[42px] h-[42px] transition-transform duration-500 group-hover:scale-110">
                  <svg viewBox="0 0 51 53" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path d="M44.6721 7.22469V6.32692C44.6718 4.84609 44.0835 3.426 43.0364 2.3789C41.9893 1.33179 40.5692 0.743427 39.0883 0.743164H6.32697C7.80779 0.743427 9.22789 1.33179 10.275 2.3789C11.3221 3.426 11.9105 4.84609 11.9107 6.32692V46.1614C11.911 47.6422 12.4994 49.0623 13.5465 50.1094C14.5936 51.1565 16.0137 51.7449 17.4945 51.7451H50.2569C48.776 51.7449 47.3559 51.1565 46.3088 50.1094C45.2617 49.0623 44.6733 47.6422 44.6731 46.1614V27.8514" stroke="#001641" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M46.8204 9.3056C41.1831 14.6198 33.1865 14.7506 28.5292 20.7843C28.0389 22.9688 27.7732 25.1977 27.7365 27.4362C27.3733 25.9092 26.921 24.4047 26.3819 22.9306C21.6613 28.3756 21.9823 34.9919 24.3744 36.9133C24.4045 36.9468 24.4223 36.9896 24.4249 37.0347C24.4274 37.0797 24.4145 37.1243 24.3882 37.161C24.3228 37.2799 24.2564 37.3998 24.19 37.5207C23.4962 38.8188 22.8723 40.1532 22.3212 41.518C21.7954 42.7829 21.3944 44.0961 21.1242 45.439C21.0191 45.9414 21.0409 46.3417 21.2233 46.3883C21.4056 46.4349 21.5978 46.2555 21.7861 45.9157C22.3945 44.8148 23.0347 43.6802 23.8333 42.1581C24.5081 40.87 25.2107 39.5996 25.9212 38.3927C25.9991 38.2606 26.0774 38.1284 26.156 37.9963C26.156 37.9963 26.3215 37.7357 26.4443 37.7823C29.2189 38.4274 32.5969 36.7032 37.7189 31.4207C39.1683 29.9264 40.4948 28.5493 41.6984 27.2896C40.4437 26.9483 39.1631 26.711 37.8695 26.5801C37.8695 26.5801 41.9927 25.4495 44.1687 24.6974C53.183 18.0365 46.8204 9.3056 46.8204 9.3056Z" stroke="#3CBBBB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M44.2589 16.5412C40.2517 21.6176 32.3224 24.4159 27.2589 33.9762" stroke="#3CBBBB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M24.3565 46.2803C25.1819 45.6947 26.2511 44.6255 27.0389 44.6879C27.5621 44.7285 27.4917 45.6719 27.9832 45.8542C28.2736 45.9612 28.5718 45.7343 28.7997 45.5242L29.975 44.4342C30.3205 44.0743 30.7271 43.7784 31.1759 43.5603C31.402 43.454 31.6518 43.4087 31.9007 43.4289C32.1496 43.4491 32.3889 43.534 32.5949 43.6752C32.8914 43.9915 33.1248 44.3614 33.2826 44.7652C33.4946 45.1437 33.895 45.5044 34.3151 45.3915C34.5037 45.321 34.6733 45.2077 34.8106 45.0605C36.6226 43.7374 38.6204 42.6899 40.7392 41.952" stroke="#3CBBBB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6.32397 0.743164C4.84307 0.743164 3.42284 1.33145 2.37568 2.37861C1.32852 3.42577 0.740234 4.84601 0.740234 6.32692V9.67817H11.9087" stroke="#3CBBBB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M38.3441 8.42963H18.5438" stroke="#001641" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M34.6213 12.3982H18.5438" stroke="#001641" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M28.664 16.3678H18.5438" stroke="#001641" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M22.7076 20.3373H18.5438" stroke="#001641" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#001641] mb-1.5">محتوى حصري</h3>
              <p className="text-[#001641]/90 text-[14px] leading-[1.7] max-w-[240px] mx-auto min-h-[72px]">
                مؤلف ومدرب في التنمية الذاتية بأكثر<br />من 10 دبلومات حصرية ومؤلف كتب في<br />مجال علم النفس والتنمية البشرية
              </p>
            </div>

            {/* Column 4: Rating */}
            <div className="flex flex-col items-center text-center px-2 md:px-4 group h-full justify-center pt-8 lg:pt-0">
              <div className="h-[50px] flex items-center justify-center mb-4">
                <div className="flex flex-col items-center transition-transform duration-500 group-hover:scale-110">
                  <AnimatedNumber
                    target={4.9}
                    decimals={1}
                    className="text-[#001641] text-[36px] font-bold block leading-none mb-1.5 font-sans tracking-tight"
                  />
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3, 4, 5].map(i => (
                      <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.52447 1.46353C9.67415 1.00287 10.3259 1.00287 10.4755 1.46353L12.1329 6.56434C12.1998 6.77035 12.3918 6.90983 12.6084 6.90983H17.9717C18.4561 6.90983 18.6575 7.52964 18.2656 7.81434L13.9266 10.9668C13.7514 11.0941 13.678 11.3198 13.745 11.5258L15.4023 16.6266C15.552 17.0873 15.0248 17.4704 14.6329 17.1857L10.2939 14.0332C10.1186 13.9059 9.88135 13.9059 9.70611 14.0332L5.3671 17.1857C4.97524 17.4704 4.448 17.0873 4.59768 16.6266L6.25503 11.5258C6.32197 11.3198 6.24864 11.0941 6.07339 10.9668L1.73438 7.81434C1.34253 7.52964 1.54392 6.90983 2.02828 6.90983H7.39159C7.6082 6.90983 7.80018 6.77035 7.86712 6.56434L9.52447 1.46353Z" fill="#3CBBBB" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#001641] mb-1.5">تقييم ممتاز</h3>
              <p className="text-[#001641]/90 text-[14px] leading-[1.7] max-w-[240px] mx-auto min-h-[72px]">
                ثقة عالية وتقييمات إيجابية من<br />المستفيدين تعكس جودة التدريب<br />والاستشارات والنتائج المقدمة
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
