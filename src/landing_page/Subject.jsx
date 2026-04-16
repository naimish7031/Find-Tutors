import React from 'react'
import { FaBook, FaFlask, FaLanguage, FaArrowRight ,FaLaptopCode} from "react-icons/fa";

const Subjects = () => {
  return (
   <section className="px-6 lg:px-[10%] py-16 bg-gray-100 ">
      
      {/* Heading */}
      <div className="text-center mb-10">
        <p className="text-orange-500  text-2xl font-bold mb-2">
          OUR TUTOR SUBJECTS
        </p>
       <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold">
          Find Home Tutors for Every Subject
      </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card */}
        <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer">
          <FaBook className="text-blue-500 text-2xl" />
          <p className="font-semibold">Mathematics</p>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer">
          <FaFlask className="text-green-500 text-2xl" />
          <p className="font-semibold">Science</p>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer">
          <FaLanguage className="text-purple-500 text-2xl" />
          <p className="font-semibold">English</p>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer">
          <FaBook className="text-red-500 text-2xl" />
          <p className="font-semibold">Hindi</p>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer">
          <FaFlask className="text-yellow-500 text-2xl" />
          <p className="font-semibold">Physics</p>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer">
          <FaFlask className="text-pink-500 text-2xl" />
          <p className="font-semibold">Chemistry</p>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer">
          <FaFlask className="text-teal-500 text-2xl" />
          <p className="font-semibold">Biology</p>
        </div>

        <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer">
            <FaLaptopCode className="text-indigo-500 text-2xl" />
            <p className="font-semibold">Computer</p>
        </div>
          
        

      </div>

    </section>
  )
}

export default Subjects;