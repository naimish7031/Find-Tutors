import React from 'react'
import { CgProfile } from "react-icons/cg";

const NavBar = () => {
  return (
    <header className="top-0 left-0 w-full px-[10%] py-3 bg-[#d8d8d8] flex justify-between items-center z-[100]">
      {/* Logo */}
      <img 
        src="/assets/logo.png" 
        alt="logo"
        className="w-[50px] h-[50px] lg:w-[60px] lg:h-[60px] rounded-full object-cover"
      />

      {/* Nav Links */}
      <nav className="hidden md:flex items-center gap-6">
        <a href="#" className="text-black text-[16px] lg:text-[18px] font-medium hover:text-[#2f2487] transition">
          Home
        </a>
        <a href="#" className="text-black text-[16px] lg:text-[18px] font-medium hover:text-[#2f2487] transition">
          About
        </a>
      </nav>

      {/* Right Side */}
      <div className='flex items-center gap-4'>
        <a href="#" className="text-blue-600 text-[16px] lg:text-[18px] font-medium hover:text-[#2f2487] transition">
          Sign in
        </a>
       
        <CgProfile className="text-2xl cursor-pointer hover:text-[#2f2487] transition" />
      </div>

    </header>
  )
}

export default NavBar;