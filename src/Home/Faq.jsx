import React from 'react'

function Faq() {
  return (
    <div>
      <>
  {/* start faq section */}
  <section className="py-24 bg-slate-50 font-['Cairo']">
    <div className="max-w-[1400px] mx-auto px-8">
      {/* رأس السيكشن */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
          الأسئلة الشائعة
        </h2>
        <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mb-4" />
        <p className="text-slate-500 text-lg max-w-xl mx-auto">
          إجابات سريعة ووافية لأكثر الاستفسارات التي تدور في ذهن مرضانا
          وعملائنا.
        </p>
      </div>
      {/* حاوية الأسئلة (مساحة ضيقة ومنسقة لتسهيل القراءة) */}
      <div className="max-w-3xl mx-auto space-y-4">
        {/* السؤال الأول */}
        <details className="group bg-white rounded-2xl border border-slate-100 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300 hover:shadow-md">
          <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
            <h3 className="text-lg font-bold text-slate-800 transition-colors group-hover:text-blue-600">
              كيف يمكنني إلغاء أو تعديل موعد الحجز الخاص بي؟
            </h3>
            <span className="w-8 h-8 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-180 group-open:bg-blue-50 group-open:text-blue-600">
              <i className="fa-solid fa-chevron-down text-xs" />
            </span>
          </summary>
          <div className="mt-4 pt-4 border-t border-slate-100 text-slate-500 text-sm leading-relaxed">
            يمكنك تعديل أو إلغاء موعدك بسهولة من خلال الاتصال المباشر بفريق
            الاستقبال عبر الخط الساخن الخاص بالطوارئ على الرقم الموضح بالموقع،
            وذلك قبل الموعد بـ 24 ساعة على الأقل لتأكيد حجز مريض آخر.
          </div>
        </details>
        {/* السؤال الثاني */}
        <details className="group bg-white rounded-2xl border border-slate-100 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300 hover:shadow-md">
          <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
            <h3 className="text-lg font-bold text-slate-800 transition-colors group-hover:text-blue-600">
              هل العيادة متعاقدة مع شركات التأمين الطبي؟
            </h3>
            <span className="w-8 h-8 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-180 group-open:bg-blue-50 group-open:text-blue-600">
              <i className="fa-solid fa-chevron-down text-xs" />
            </span>
          </summary>
          <div className="mt-4 pt-4 border-t border-slate-100 text-slate-500 text-sm leading-relaxed">
            نعم، نحن متعاقدون مع كبرى شركات التأمين الطبي العاملة بالمنطقة. يرجى
            إحضار بطاقة التأمين والهوية الوطنية أو الإقامة الخاصة بك في أول
            زيارة لمطابقتها وتفعيل التغطية مباشرة في الاستقبال.
          </div>
        </details>
        {/* السؤال الثالث */}
        <details className="group bg-white rounded-2xl border border-slate-100 p-6 [&_summary::-webkit-details-marker]:hidden transition-all duration-300 hover:shadow-md">
          <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
            <h3 className="text-lg font-bold text-slate-800 transition-colors group-hover:text-blue-600">
              ما هي الإجراءات المتبعة في الحالات الطارئة؟
            </h3>
            <span className="w-8 h-8 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-180 group-open:bg-blue-50 group-open:text-blue-600">
              <i className="fa-solid fa-chevron-down text-xs" />
            </span>
          </summary>
          <div className="mt-4 pt-4 border-t border-slate-100 text-slate-500 text-sm leading-relaxed">
            قسم الطوارئ لدينا يعمل على مدار الساعة 24/7. للحالات العاجلة جداً،
            يرجى الاتصال فوراً برقم الخط الساخن الموحد قبل التحرك للعيادة ليتم
            تجهيز طاقم الطوارئ المناسب لاستقبال الحالة فور وصولها.
          </div>
        </details>
      </div>
    </div>
  </section>
  {/* end faq section  */}
</>

    </div>
  )
}

export default Faq
