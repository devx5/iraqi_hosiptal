import React from 'react'
import clinic_img from '../assets/images/clinic_img.jpeg'
function Header() {
  return (
    <div>
      <>
  {/* start header section  */}
  <header     style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.40), rgba(0,0,0,0.40)), url(${clinic_img})` }}
        className="bg-cover bg-center bg-no-repeat h-[1000px] pt-[150px]">
    <div className="relative w-full max-w-[800px] mx-auto block">
      <a
        href=""
        className=" absolute inset-y-0 -900 ml-[110px] flex items-center pl-4 text-slate-400 "
      >
        <i className="text-gray-600 fa-solid fa-magnifying-glass fa-lg " />
      </a>
      <input
        type="search"
        placeholder="Search..."
        className=" block w-[70%] h-[80px] rounded-[100px] text-[30px] p-4 pl-12 bg-white/10 text-slate-800 placeholder:text-slate-500 border border-slate-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-center m-auto"
      />
    </div>
  </header>
  {/* end header section  */}
</>

    </div>
  )
}

export default Header

