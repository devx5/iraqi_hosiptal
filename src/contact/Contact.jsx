import React, { useState } from 'react';
import Nav from '../Home/Nav'; // تأكد من مسار الـ Nav عندك
import Footer from '../Home/Footer'; // تأكد من مسار الفوتر

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('بيانات الرسالة:', formData);
    alert('تم إرسال رسالتك بنجاح! سيتواصل معك فريق الدعم في أقرب وقت.');
    setFormData({ name: '', email: '', subject: '', message: '' }); // تصفير الفورم
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 text-gray-800">
      <Nav />

      {/* 1. عنوان الصفحة */}
      <section className="bg-blue-600 text-white py-16 text-center">
        <div className="max-w-[800px] mx-auto px-6">
          <h1 className="text-4xl font-extrabold mb-4">اتصل بنا</h1>
          <p className="text-blue-100 text-lg">يسعدنا دائماً استقبال استفساراتكم واقتراحاتكم. فريقنا متواجد للرد عليكم في أسرع وقت.</p>
        </div>
      </section>

      {/* 2. محتوى الاتصال (معلومات + فورم) */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            
            {/* العمود الأول: معلومات الاتصال (بياخد مساحة 1 من 3) */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-right">
                <h3 className="text-xl font-bold text-gray-950 mb-6">معلومات التواصل</h3>
                
                <div className="space-y-6">
                  {/* الهاتف */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                      <i className="fas fa-phone-alt"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-950 text-sm">رقم الهاتف</h4>
                      <p className="text-gray-600 text-sm mt-1" dir="ltr">+20 100 000 0000</p>
                    </div>
                  </div>

                  {/* الإيميل */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-950 text-sm">البريد الإلكتروني</h4>
                      <p className="text-gray-600 text-sm mt-1">info@iraqi-clinic.com</p>
                    </div>
                  </div>

                  {/* العنوان */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-950 text-sm">العنوان</h4>
                      <p className="text-gray-600 text-sm mt-1">مصر، المنصورة، شارع المشاية السفلي أمام نادي الحوار.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* العمود الثاني: فورم إرسال الرسالة (بياخد مساحة 2 من 3) */}
            <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-right">
              <h3 className="text-xl font-bold text-gray-950 mb-2">أرسل لنا رسالة مباشرة</h3>
              <p className="text-gray-500 text-sm mb-8">إذا كان لديك أي سؤال أو استفسار خاص، لا تتردد في ملء النموذج التالي.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* الاسم */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">الاسم بالكامل</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="اكتب اسمك هنا..." 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* الإيميل */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">البريد الإلكتروني</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="name@example.com" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 transition-colors text-right"
                    />
                  </div>
                </div>

                {/* عنوان الرسالة */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">موضوع الرسالة</label>
                  <input 
                    type="text" 
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    placeholder="ما هو موضوع استفسارك؟" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* نص الرسالة */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">رسالتك</label>
                  <textarea 
                    rows="5" 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="اكتب تفاصيل رسالتك هنا..." 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  ></textarea>
                </div>

                {/* زر الإرسال */}
                <button 
                  type="submit" 
                  className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shadow-sm duration-200"
                >
                  إرسال الرسالة
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;