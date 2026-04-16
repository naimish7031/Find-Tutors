import React from 'react'

const Footer = () => {
  return (
    
   <footer className="bg-[#202021] text-white px-6 lg:px-[10%] py-12  ">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10 ">
        
        {/* About */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Find Tutors</h3>
          <p className="text-sm text-gray-300">
            Find trusted home tutors near you for personalized one-on-one learning.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Find Tutors</li>
            <li className="hover:text-white cursor-pointer">Register</li>
          </ul>
        </div>

        {/* Subjects */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Subjects</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Mathematics</li>
            <li>Science</li>
            <li>English</li>
            <li>Computer</li>
             <li>And Other Subjects</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Email: support@findtutors.com</li>
            <li>Phone: +91 9565282511</li>
            <li>Location: India</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/20 mt-10 pt-6 text-center text-sm text-gray-300">
        © 2026 Find Tutors. All rights reserved.
      </div>

    </footer>
    
  )
}

export default Footer