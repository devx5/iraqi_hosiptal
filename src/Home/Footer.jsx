import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div>
      <>
  {/* start footer*/}
  <footer className="bg-slate-950 text-slate-400 pt-24 pb-8 font-['Cairo'] relative overflow-hidden">
    {/* تأثير إضاءة خلفي خفيف في الزاوية يعطي طابع مودرن */}
    <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
    <div className="max-w-[1400px] mx-auto px-8 relative z-10">
      {/* الشبكة الرئيسية (4 عواميد) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-slate-800/60">
        {/* العمود الأول: اللوجو والتعريف ووسائل التواصل الاجتماعي */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-500/20">
              M
            </div>
            <span className="text-2xl font-black text-white tracking-wide">
              MENNA ALIRAQI
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            منصتنا الطبية تهدف لتقديم أفضل وأحدث الخدمات الطبية المعتمدة بأساليب
            رقمية ميسرة للمرضى في أي وقت وأي مكان.
          </p>
          {/* أيقونات السوشيال ميديا بتأثير Hover مميز جداً */}
          <div className="flex gap-3 pt-2">
            <a
              href="#"
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 hover:-translate-y-1 transition-all duration-300"
            >
              <i className="fa-brands fa-facebook-f" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-sky-500 hover:border-sky-500 hover:-translate-y-1 transition-all duration-300"
            >
              <i className="fa-brands fa-twitter" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-pink-600 hover:border-pink-600 hover:-translate-y-1 transition-all duration-300"
            >
              <i className="fa-brands fa-instagram" />
            </a>
          </div>
        </div>
        {/* العمود الثاني: روابط التنقل السريع للموقع */}
        <div>
          <h4 className="text-base font-bold text-white tracking-wider uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:right-0 after:w-8 after:h-[2px] after:bg-blue-600">
            روابط سريعة
          </h4>
          <ul className="space-y-3.5 text-sm">
            <li>
              <Link
                to="/"
                className="flex items-center gap-2 hover:text-blue-400 hover:-translate-x-1.5 transition-all duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                <span>الرئيسية</span>
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="flex items-center gap-2 hover:text-blue-400 hover:-translate-x-1.5 transition-all duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                <span>عن العيادة</span>
              </Link>
            </li>
            <li>
              <Link
                to="/Home"
                className="flex items-center gap-2 hover:text-blue-400 hover:-translate-x-1.5 transition-all duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                <span>أطباء المنصة</span>
              </Link>
            </li>
            <li>
              <Link
                tof="/Reserving"
                className="flex items-center gap-2 hover:text-blue-400 hover:-translate-x-1.5 transition-all duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                <span>احجز موعداً</span>
              </Link>
            </li>
          </ul>
        </div>
        {/* العمود الثالث: الخدمات الطبية المتاحة بالعيادة */}
        <div>
          <h4 className="text-base font-bold text-white tracking-wider uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:right-0 after:w-8 after:h-[2px] after:bg-blue-600">
            خدماتنا الطبية
          </h4>
          <ul className="space-y-3.5 text-sm">
            <li>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-blue-400 hover:-translate-x-1.5 transition-all duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                <span>جراحة القلب والأوعية الدموية</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-blue-400 hover:-translate-x-1.5 transition-all duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                <span>طب الأطفال وحديثي الولادة</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-blue-400 hover:-translate-x-1.5 transition-all duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                <span>طب وجراحة العيون والليزر</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-blue-400 hover:-translate-x-1.5 transition-all duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                <span>الاستشارات الطبية الفورية</span>
              </a>
            </li>
          </ul>
        </div>
        {/* العمود الرابع: بيانات التواصل المباشر بالمنصورة */}
        <div className="space-y-5">
          <h4 className="text-base font-bold text-white tracking-wider uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:right-0 after:w-8 after:h-[2px] after:bg-blue-600">
            اتصل بنا
          </h4>
          <div className="space-y-4 text-sm">
            <p className="flex items-start gap-3.5">
              <i className="fa-solid fa-location-dot text-blue-500 text-base mt-0.5 shrink-0" />
              <span className="leading-relaxed">المنصورة، الدقهلية، مصر</span>
            </p>
            <p className="flex items-center gap-3.5">
              <i className="fa-solid fa-phone text-blue-500 text-base shrink-0" />
              <span
                dir="ltr"
                className="hover:text-blue-400 transition-colors cursor-pointer"
              >
                +20 50 xxx xxxx
              </span>
            </p>
            <p className="flex items-center gap-3.5">
              <i className="fa-solid fa-envelope text-blue-500 text-base shrink-0" />
              <span className="hover:text-blue-400 transition-colors cursor-pointer">
                info@mennaaliraqi.com
              </span>
            </p>
          </div>
        </div>
      </div>
      {/* الجزء السفلي: سطر الحقوق وإمضاء المطور الاحترافي */}
      <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
        <p className="text-center md:text-right">
          © 2026 جميع الحقوق محفوظة لمنصة MENNA ALIRAQI الطبية.
        </p>
        <p className="mt-4 md:mt-0 flex items-center gap-1.5">
          <span>تم التطوير بكل شغف بواسطة</span>
          <a
            href="https://github.com"
            target="_blank"
            className="text-blue-500 hover:text-blue-400 transition-colors font-bold flex items-center gap-1 group"
          >
            <span>Mohamed Othman</span>
            <i className="fa-brands fa-github text-sm text-slate-600 group-hover:text-blue-400 transition-colors" />
          </a>
        </p>
      </div>
    </div>
  </footer>
  {/* end footer  */}
</>

    </div>
  )
}

export default Footer
