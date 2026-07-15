import React from 'react'

function FeateurdSection() {
  return (
    <div>
      <>
  {/*start featured section*/}
  <section className="py-20 bg-slate-50">
    <div className="max-w-[1200px] mx-auto px-6">
      {/* رأس السيكشن: عنوان رئيسي وفرعي */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 font-['Cairo']">
          ما الذي يميز خدماتنا الطبية؟
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-4" />
        <p className="text-slate-500 text-lg max-w-xl mx-auto">
          نجمع بين الكفاءة الطبية العالية وأحدث التقنيات الرقمية لتقديم رعاية
          صحية تليق بك.
        </p>
      </div>
      {/* شبكة الكروت: متجاوبة بالكامل (كارت واحد في الموبايل، 3 في الشاشات الكبيرة) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* الكارت الأول */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <i className="fa-solid fa-user-doctor" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
            طاقم طبي ممتاز
          </h3>
          <p className="text-slate-500 text-base leading-relaxed">
            نخبة من الأطباء والاستشاريين المعتمدين ذوي الخبرة الطويلة في مختلف
            التخصصات.
          </p>
        </div>
        {/* الكارت الثاني */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <i className="fa-solid fa-bolt" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
            استشارات فورية
          </h3>
          <p className="text-slate-500 text-base leading-relaxed">
            احصل على استشارتك الطبية وأجوبة لأسئلتك في أسرع وقت وبخطوات حجز مرنة
            للغاية.
          </p>
        </div>
        {/* الكارت الثالث */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <i className="fa-solid fa-shield-heart" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
            خصوصية وأمان
          </h3>
          <p className="text-slate-500 text-base leading-relaxed">
            بياناتك الطبية وسجلاتك الصحية مشفرة بالكامل ومحفوظة بأعلى معايير
            الأمان الرقمي.
          </p>
        </div>
      </div>
    </div>
  </section>
  {/* end featured section */}
</>

    </div>
  )
}

export default FeateurdSection
