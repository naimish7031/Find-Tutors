import React from 'react'

const SubjectsSection = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 px-6 lg:px-[10%] py-16 bg-gray-100">
      
      {/* LEFT CONTENT */}
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        
        <p className="text-orange-500 font-semibold mb-2">
          CHOOSE YOUR SUBJECT
        </p>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          Find the Right Tutor for Every Subject
        </h2>

        <p className="text-gray-600 mb-6 leading-relaxed">
          Explore tutors for all subjects and classes near your location. 
          From school academics to competitive exams, find the right teacher for your needs.
        </p>

        <button className="bg-yellow-400 px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition">
          Browse Subjects
        </button>

      </div>

      {/* RIGHT IMAGES */}
      <div className="relative w-full max-w-md">
        
        {/* Background Image */}
        <img 
          src="/assets/studentbooks.jpg" 
          className="rounded-2xl w-full h-[300px] lg:h-[350px] object-cover"
        />

        {/* Front Image */}
        <img 
          src="/assets/TutorTeaching.jpg" 
          className="w-[180px] h-[220px] sm:w-[200px] sm:h-[240px] rounded-2xl object-cover absolute bottom-0 right-0 border-4 border-white shadow-lg"
        />
        
      </div>

    </section>
  )
}

export default SubjectsSection