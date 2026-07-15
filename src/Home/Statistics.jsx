import React from 'react'

function Statistics() {
  return (
    <div>
      <>
  {/* start statistics section */}
  <section className="py-16 bg-blue-600 text-white font-['Cairo']">
    <div className="max-w-[1400px] mx-auto px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {/* الإحصائية الأولى */}
        <div className="space-y-2">
          <h3 className="text-4xl md:text-5xl font-black tracking-tight">
            +15,000
          </h3>
          <p className="text-blue-100 text-sm md:text-base font-medium">
            مريض تم علاجهم بنجاح
          </p>
        </div>
        {/* الإحصائية الثانية */}
        <div className="space-y-2 border-r border-blue-500/50">
          <h3 className="text-4xl md:text-5xl font-black tracking-tight">
            +45
          </h3>
          <p className="text-blue-100 text-sm md:text-base font-medium">
            أخصائي واستشاري ذوي خبرة
          </p>
        </div>
        {/* الإحصائية الثالث */}
        <div className="space-y-2 border-r border-blue-500/50">
          <h3 className="text-4xl md:text-5xl font-black tracking-tight">
            24/7
          </h3>
          <p className="text-blue-100 text-sm md:text-base font-medium">
            رعاية طبية وطوارئ مستمرة
          </p>
        </div>
        {/* الإحصائية الرابعة */}
        <div className="space-y-2 border-r border-blue-500/50">
          <h3 className="text-4xl md:text-5xl font-black tracking-tight">
            +10
          </h3>
          <p className="text-blue-100 text-sm md:text-base font-medium">
            سنوات من الخبرة والعطاء
          </p>
        </div>
      </div>
    </div>
  </section>
  {/* end statistics section */}
</>

    </div>
  )
}

export default Statistics
