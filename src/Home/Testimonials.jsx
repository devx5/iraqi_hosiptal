import React from 'react'

function Testimonials() {
  return (
    <div>
      <>
  {/* start testimonials section */}
  <section className="py-24 bg-white font-['Cairo']">
    <div className="max-w-[1400px] mx-auto px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
          ماذا يقول مرضانا عنا؟
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-4" />
        <p className="text-slate-500 text-lg max-w-xl mx-auto">
          فخورون بتقديم أفضل رعاية طبية، وإليك تجارب واقعية من أشخاص وثقوا بنا.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="flex gap-1 text-amber-400 mb-6">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
            </div>
            <p className="text-slate-600 text-base leading-relaxed mb-6 italic">
              "تجربة ممتازة جداً مع دكتور أحمد الشافعي، العيادة قمة في النظافة
              والالتزام بالمواعيد، والطاقم الطبي متعاون للغاية في الاستقبال
              وتأكيد الحجز."
            </p>
          </div>
          <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-between text-blue-600 font-bold text-lg justify-center">
              أ
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-base">أحمد مصطفي</h4>
              <span className="text-xs text-slate-400">مريض عيادة القلب</span>
            </div>
          </div>
        </div>
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="flex gap-1 text-amber-400 mb-6">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
            </div>
            <p className="text-slate-600 text-base leading-relaxed mb-6 italic">
              "دكتورة سارة ممتازة جداً مع الأطفال، بنتي كانت بتخاف من الدكاترة
              بس الدكتورة طمنتها بأسلوبها الراقي والمرح وتجربة الفحص مرت بدون أي
              بكاء."
            </p>
          </div>
          <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
            <div className="w-12 h-12 rounded-full bg-pink-50 flex items-center justify-between text-pink-600 font-bold text-lg justify-center">
              م
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-base">
                منى عبد الرحمن
              </h4>
              <span className="text-xs text-slate-400">
                والدة طفلة بالعيادة
              </span>
            </div>
          </div>
        </div>
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="flex gap-1 text-amber-400 mb-6">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
            </div>
            <p className="text-slate-600 text-base leading-relaxed mb-6 italic">
              "انا تابعت مع دكتوره منه العراقي في التغذية، ونصائحها ساعدتني على
              خسارة الوزن بطريقة صحية وتحسين مستويات الطاقة عندي بشكل ملحوظ."
            </p>
          </div>
          <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-between text-blue-600 font-bold text-lg justify-center">
              خ
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-base">
                خالد العراقي
              </h4>
              <span className="text-xs text-slate-400">مريض عيادة التغذية</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* end testimonials section */}
</>

    </div>
  )
}

export default Testimonials
