import React from 'react'
import { CgProfile } from "react-icons/cg";

const NavBar = () => {
  return (
    <header className=" top-0 left-0 w-full px-[10%] py-3 bg-[#d8d8d8] flex justify-between items-center z-[100]">
      
      
      <img 
        src="/assets/logo.png" 
        alt="logo"
        className="w-[60px] h-[60px] rounded-full object-cover"
      />
      
      

      
      <nav className="flex items-center gap-6">
        <a href="#" className="text-black text-[20px] font-medium hover:text-[#2f2487] transition">Home</a>
        <a href="#" className="text-black text-[20px] font-medium hover:text-[#2f2487]  transition">About</a>
       
      </nav>

      
      <div className='flex items-center gap-4'>
        <a href="#" className="text-blue-600 text-[20px] font-medium hover:text-[#2f2487]  transition">
          Sign in
        </a>
       
         <a href="#" className="text-3xl left-10 text-black text-[22px] hover:text-[#2f2487] ] transition">
          <CgProfile />
        </a>
      </div>

    </header>
  )
}

export default NavBar;