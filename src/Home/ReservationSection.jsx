import React from 'react'

function ReservationSection() {
  return (
    <div>
      <>
  {/* start reservation section */}
  <section className="py-24 bg-slate-50 font-['Cairo']">
    <div className="max-w-[1400px] mx-auto px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <h3 className="text-3xl font-bold text-slate-800 mb-8 flex items-center gap-4">
              <i className="fa-solid fa-clock text-blue-600 text-4xl" /> مواعيد
              العمل الرسمية
            </h3>
            <p className="text-slate-500 mb-10 text-base leading-relaxed">
              نحن متواجدون لخدمتك في أغلب أوقات الأسبوع، يمكنك الاطلاع على
              المواعيد أدناه لتنسيق زيارتك القادمة للعيادة.
            </p>
            <div className="space-y-6">
              <div className="flex justify-between items-center py-4 border-b border-slate-100">
                <span className="font-bold text-slate-700 text-lg">
                  من السبت إلى الأربعاء
                </span>
                <span className="text-blue-600 font-extrabold bg-blue-50 px-4 py-2 rounded-xl text-base">
                  09:00 ص - 09:00 م
                </span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-slate-100">
                <span className="font-bold text-slate-700 text-lg">الخميس</span>
                <span className="text-blue-600 font-extrabold bg-blue-50 px-4 py-2 rounded-xl text-base">
                  09:00 ص - 05:00 م
                </span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-slate-100">
                <span className="font-bold text-slate-400 text-lg">الجمعة</span>
                <span className="text-red-500 font-extrabold bg-red-50 px-4 py-2 rounded-xl text-base">
                  عطلة رسمية
                </span>
              </div>
            </div>
          </div>
          <div className="mt-12 p-6 bg-blue-600 rounded-2xl text-white flex items-center justify-between shadow-lg shadow-blue-100">
            <a href="tel:9999">
              <p className="text-sm text-blue-100 mb-1 font-medium">
                خط الساخن لحالات الطوارئ 24/7
              </p>
              <p className="text-3xl  font-black tracking-wide">9999</p>
              <i className="ml-[450px]  fa-solid fa-phone-flip text-3xl animate-pulse" />
            </a>
          </div>
          <a href="tel:9999"></a>
        </div>
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between h-full">
          <div>
            <h3 className="text-3xl font-bold text-slate-800 mb-3">
              احجز موعدك الآن
            </h3>
            <p className="text-slate-500 mb-8 text-base">
              امليء البيانات بدقة وسيقوم فريق الاستقبال بالاتصال بك هاتفياً
              فوراً لتأكيد الحجز المبدئي.
            </p>
          </div>
          <form className="flex-1 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">
                  اسم المريض بالكامل
                </label>
                <input
                  type="text"
                  placeholder="اكتب الاسم رباعي..."
                  className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base bg-slate-50 placeholder:text-slate-400"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    placeholder="01xxxxxxxxx"
                    className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base bg-slate-50 placeholder:text-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">
                    التخصص المطلوب
                  </label>
                  <select className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base bg-slate-50 text-slate-600">
                    <option>جراحة القلب والأوعية الدموية</option>
                    <option>طب الأطفال وحديثي الولادة</option>
                    <option>طب وجراحة العيون والليزر</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 tracking-wide"
              >
                إرسال طلب الحجز الفوري
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
  {/* end reservation section */}
</>

    </div>
  )
}

export default ReservationSection
