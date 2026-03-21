import React from 'react'
import { CgProfile } from "react-icons/cg";

const NavBar = () => {
  return (
    <header className="fixed top-0 left-0 w-full px-[10%] py-2 bg-[#dcdcde] flex justify-between items-center z-[100]">
      
      
      <div>
        <img 
          src="/src/media/logo.png" 
          alt="logo"
          className="w-[50px] h-[50px] rounded-full object-cover"
        />
      </div>

    
      <nav className="flex items-center gap-6">
        <a href="#" className="text-Black text-[18px] font-medium hover:text-[#00adb5] transition duration-300">Home</a>
        <a href="#" className="text-Black text-[18px] font-medium hover:text-[#00adb5] transition duration-300">About</a>
        <a href="#" className="text-Black text-[18px] font-medium hover:text-[#00adb5] transition duration-300">Signup</a>

        
        <a href="#" className="text-Blackf text-[22px] hover:text-[#00adb5] transition duration-300">
          <CgProfile />
        </a>
      </nav>

    </header>
  )
}

export default NavBar;