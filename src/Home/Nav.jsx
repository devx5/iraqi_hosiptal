import React, { useState } from 'react'

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-white px-6 py-4 shadow-sm md:px-12">
      
      {/* 1. اللوجو (IRAQI) - ثابت في كل الشاشات */}
      <div className="text-2xl font-bold text-gray-800">IRAQI</div>

      {/* 2. زر الموبايل (يظهر في الشاشات الصغيرة فقط ويختفي تماماً في الشاشات الكبيرة md:hidden) */}
      <button 
        className="flex flex-col justify-between w-6 h-5 bg-transparent border-none cursor-pointer md:hidden z-50" 
        onClick={toggleMenu}
      >
        <span className={`h-[3px] w-full bg-gray-800 rounded transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-[8px]' : ''}`}></span>
        <span className={`h-[3px] w-full bg-gray-800 rounded transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
        <span className={`h-[3px] w-full bg-gray-800 rounded transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-[9px]' : ''}`}></span>
      </button>

      {/* 3. القائمة السحرية المشتركة */}
      {/* التفسير: */}
      {/* - في الموبايل: واخذة absolute و top-full و flex-col عشان تعمل شكل القائمة المنسدلة (الـ Sidebar) وتفتح وتغلق بناءً على الـ State */}
      {/* - في الشاشات الكبيرة (md:): ترجع لشكلها القديم الطبيعي md:static و md:flex-row و md:shadow-none وتظهر دائماً md:flex */}
      <ul className={`
        absolute left-0 top-full w-full bg-white py-6 flex flex-col items-center gap-6 shadow-md transition-all duration-300 
        md:static md:w-auto md:bg-transparent md:py-0 md:flex-row md:shadow-none md:gap-8
        ${isMenuOpen ? 'flex opacity-100' : 'hidden md:flex'}
      `}>
        <li><a href="#home" className="font-medium text-gray-700 hover:text-blue-500 transition-colors">Home</a></li>
        <li><a href="#about" className="font-medium text-gray-700 hover:text-blue-500 transition-colors">About</a></li>
        <li><a href="#services" className="font-medium text-gray-700 hover:text-blue-500 transition-colors">Services</a></li>
        <li><a href="#contact" className="font-medium text-gray-700 hover:text-blue-500 transition-colors">Contact</a></li>
      </ul>

    </nav>
  )
}

export default Nav