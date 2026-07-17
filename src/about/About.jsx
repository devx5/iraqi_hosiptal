import React from 'react';
import Nav from '../Home/Nav'; // مسار الـ Nav المظبوط بتاعك
import clinic_img from '../assets/images/clinic_img.jpeg'; // 
import { Link } from 'react-router-dom';
import Footer  from '../Home/Footer';
const About = () => {
  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* الـ Navbar بتاعك فوق خالص */}
      <Nav />

      {/* 1. SECTION: Hero / Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* العمود الأول: الصورة مع تأثير خفيف خلفها */}
          <div className="relative justify-self-center md:justify-self-start">
            <div className="absolute inset-0 bg-blue-500 rounded-2xl transform translate-x-4 translate-y-4 opacity-10"></div>
            <img 
              src={clinic_img} 
              alt="دكتورة منة العراقي" 
              className="w-full max-w-[450px] h-[450px] object-cover rounded-2xl shadow-lg relative z-10"
            />
          </div>

          {/* العمود الثاني: الكلام */}
          <div className="space-y-6 text-right">
            <span className="text-blue-600 font-bold tracking-wide uppercase text-sm block">مرحباً بكم في عيادتنا</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              دكتورة منة العراقي
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              نلتزم بتقديم أعلى مستويات الرعاية الطبية والصحية المتكاملة. هدفنا ليس فقط العلاج، بل توفير بيئة مريحة وآمنة لكل مريض مع متابعة دقيقة مستمرة لضمان الوصول لأفضل النتائج الصحية.
            </p>
            <div className="pt-4">
              <Link to="/Reserving" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg shadow-md transition duration-300">
                احجز موعدك الآن
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 2. SECTION: Vision & Mission (الرؤية والرسالة) */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* كارت الرسالة */}
          <div className="bg-white p-8 rounded-xl shadow-sm border-r-4 border-blue-500 text-right">
            <div className="text-3xl text-blue-500 mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">رسالتنا</h3>
            <p className="text-gray-600 leading-relaxed">
              تقديم خدمات طبية متميزة تعتمد على الأمان والجودة والتطوير المستمر، ومساعدة المرضى في استعادة عافيتهم بأحدث الطرق العلاجية وبأعلى درجات الاحترافية.
            </p>
          </div>

          {/* كارت الرؤية */}
          <div className="bg-white p-8 rounded-xl shadow-sm border-r-4 border-emerald-500 text-right">
            <div className="text-3xl text-emerald-500 mb-4">👁️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">رؤيتنا</h3>
            <p className="text-gray-600 leading-relaxed">
              أن نكون الخيار الأول والوجهة الموثوقة في تقديم الرعاية الصحية، وأن نساهم في نشر الوعي الطبي وبناء مجتمع يتمتع بصحة أفضل وحياة أنقى.
            </p>
          </div>

        </div>
      </section>

      {/* 3. SECTION: Statistics / Achievements (الأرقام والإحصائيات) */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            <div className="space-y-2">
              <h4 className="text-4xl font-extrabold text-blue-600">+10</h4>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">سنوات خبرة</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-4xl font-extrabold text-blue-600">+1,500</h4>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">حالة ناجحة</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-4xl font-extrabold text-blue-600">100%</h4>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">رعاية واهتمام</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-4xl font-extrabold text-blue-600">+5</h4>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">شهادات معتمدة</p>
            </div>

          </div>
        </div>
      </section>
       <Footer />
    </div>
   
  );
};

export default About;