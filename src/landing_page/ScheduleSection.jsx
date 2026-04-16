import React from 'react'

const Schedule = () => {
  return (
   <section className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 px-6 lg:px-[10%] py-16 bg-gray-100">
    
      <div className="relative w-full max-w-md m-10 ml-5">
        
        <img 
          src="/assets/Schedule_Component image.jpg" 
          className="rounded-2xl w-full  lg:h-[350px] object-cover"
        />

        
        <img 
          src="/assets/schedule-Time.jpg" 
          className="w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] rounded-full object-cover absolute -bottom-6 -right-6 border-4 border-white shadow-lg"
        />
      </div>

      
      <div className=" w-full lg:w-1/2 text-center lg:text-left pr-0 lg:pr-10">
        
  <p className="text-orange-500 font-semibold mb-2">
    LEARN ON YOUR SCHEDULE
  </p>

  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
    Find a Home Tutor at Your Convenient Time
  </h2>

  <p className="text-gray-600 mb-6 leading-relaxed">
    Easily connect with verified home tutors based on your preferred time and location. 
    Choose flexible schedules that fit your child’s daily routine and learning needs.
  </p>

  <button className="bg-yellow-400 px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition">
    Find Tutors Near You
  </button>


      </div>

    </section>
  )
}

export default Schedule;