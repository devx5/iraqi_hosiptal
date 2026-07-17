import React from 'react';
import { Link } from 'react-router-dom';
import Nav from '../Home/Nav'; // تأكد من مسار الـ Nav عندك
import Footer from '../Home/Footer'; // تأكد من مسار الفوتر

const Services = () => {
  // بيانات الخدمات (Mock Data) بدل الداتا بيز
  const servicesData = [
    {
      id: 1,
      icon: "fa-user-md", // اسم كلاس الفونت أوسم
      title: "الاستشارات الطبية الشاملة",
      desc: "فحص طبي دقيق وتشخيص متكامل للحالة مع وضع خطة علاجية مخصصة لكل مريض."
    },
    {
      id: 2,
      icon: "fa-heartbeat",
      title: "الفحوصات الدورية والتحاليل",
      desc: "نقدم أحدث أجهزة القياس والفحص للاطمئنان على صحتك وصحة عائلتك بشكل دوري."
    },
    {
      id: 3,
      icon: "fa-hospital-user",
      title: "عمليات الجراحة الدقيقة",
      desc: "غرف عمليات مجهزة بالكامل بأحدث التقنيات والمناظير لضمان أعلى نسب النجاح والأمان."
    },
    {
      id: 4,
      icon: "fa-ambulance",
      title: "رعاية الطوارئ على مدار الساعة",
      desc: "فريق طبي مستعد دائماً لاستقبال الحالات الحرجة وتقديم الإسعافات الأولية اللازمة."
    }
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 text-gray-800">
      <Nav />

      {/* 1. الهيدر بتاع الصفحة */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 text-center">
        <div className="max-w-[800px] mx-auto px-6">
          <h1 className="text-4xl font-extrabold text-gray-950 mb-4">خدماتنا الطبية</h1>
          <p className="text-lg text-gray-600">نلتزم بتقديم رعاية صحية ذات جودة عالية متكاملة تلبي احتياجاتك واحتياجات أسرتك.</p>
        </div>
      </section>

      {/* 2. كروت الخدمات */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesData.map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 text-right flex flex-col justify-between">
                <div>
                  {/* الأيقونة */}
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                    <i className={`fas ${service.icon} text-2xl text-blue-600`}></i>
                  </div>
                  {/* اسم الخدمة */}
                  <h3 className="text-xl font-bold text-gray-950 mb-3">{service.title}</h3>
                  {/* الوصف */}
                  <p className="text-gray-600 leading-relaxed text-sm mb-6">{service.desc}</p>
                </div>
                {/* زرار الحجز يودي لصفحة الحجز اللي لسه عاملينها */}
                <Link to="/Reserving" className="text-blue-600 font-semibold text-sm hover:text-blue-700 flex items-center gap-2">
                  <span>احجز موعداً للخدمة</span>
                  <i className="fas fa-arrow-left text-xs"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;