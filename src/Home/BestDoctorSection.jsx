import React from 'react'
import dr_2 from '../assets/images/dr_2.jpeg'
import dr_mena from '../assets/images/dr_mena.png'
import oip from '../assets/images/OIP.webp'
function BestDoctorSection() {
  return (
    <div>
      <>
  {/*start  the best doctors section*/}
  <section className="py-20 bg-white">
    <div className="max-w-[1200px] mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 font-['Cairo']">
          تعرف على نخبة أطبائنا
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-4" />
        <p className="text-slate-500 text-lg max-w-xl mx-auto">
          مجموعة من أمهر المتخصصين المستعدين لتقديم الرعاية الطبية الفائقة لك
          على مدار الساعة.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="bg-slate-50 rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 group text-center p-6">
          <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-white shadow-sm mb-6 group-hover:border-blue-500 transition-all duration-300">
            <img
              src={oip}
              alt="Doctor Name"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
            />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-1">
            د. أحمد الشافعي
          </h3>
          <span className="text-blue-600 font-semibold text-sm block mb-4">
            استشاري جراحة القلب والأوعية الدموية
          </span>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            متخصص في عمليات القلب المفتوح والقسطرة العلاجية، بخبرة تفوق الـ 15
            عاماً في المستشفيات الجامعية الدولية.
          </p>
          <button className="w-full py-3 bg-white text-blue-600 border border-blue-200 rounded-xl font-bold text-sm hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300">
            حجز موعد استشارة
          </button>
        </div>
        <div className="bg-slate-50 rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 group text-center p-6">
          <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-white shadow-sm mb-6 group-hover:border-blue-500 transition-all duration-300">
            <img
              src={dr_2}
              alt="Doctor Name"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
            />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-1">
            د. سارة المنشاوي
          </h3>
          <span className="text-blue-600 font-semibold text-sm block mb-4">
            أخصائية طب الأطفال وحديثي الولادة
          </span>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            متميزة في متابعة النمو والتطور السلوكي للأطفال، وتقديم الاستشارات
            الغذائية والوقائية الشاملة منذ الولادة.
          </p>
          <button className="w-full py-3 bg-white text-blue-600 border border-blue-200 rounded-xl font-bold text-sm hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300">
            حجز موعد استشارة
          </button>
        </div>
        <div className="bg-slate-50 rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 group text-center p-6">
          <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-white shadow-sm mb-6 group-hover:border-blue-500 transition-all duration-300">
            <img
              src={dr_mena}
              alt="Doctor Name"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
            />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-1">
            د.منه العراقي
          </h3>
          <span className="text-blue-600 font-semibold text-sm block mb-4">
            {" "}
            اخصائي تغذيه
          </span>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            خبيرة.في التغذية العلاجية والوقائية، تساعد المرضى على وضع خطط غذائية
            متوازنة لتحسين الصحة العامة وإدارة الأمراض المزمنة.
          </p>
          <button className="w-full py-3 bg-white text-blue-600 border border-blue-200 rounded-xl font-bold text-sm hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300">
            حجز موعد استشارة
          </button>
        </div>
      </div>
    </div>
  </section>
  {/* end the best doctors section */}
</>

    </div>
  )
}

export default BestDoctorSection
