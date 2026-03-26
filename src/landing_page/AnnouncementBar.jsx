import React from 'react'

const Announcement = () => {
  return (
    <div className="bg-blue-700 text-white py-6 sm:py-8 px-4">
      
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-0 text-center">
        
        
        <div className="flex-1">
          <p className="text-base sm:text-lg lg:text-xl font-bold tracking-wide">
            Verified Tutors
          </p>
        </div>

        
        <div className="hidden sm:block w-[1px] h-10 lg:h-12 bg-white/40"></div>

        
        <div className="flex-1">
          <p className="text-base sm:text-lg lg:text-xl font-bold tracking-wide">
            1-on-1 Learning
          </p>
        </div>

        
        <div className="hidden sm:block w-[1px] h-10 lg:h-12 bg-white/40"></div>

        
        <div className="flex-1">
          <p className="text-base sm:text-lg lg:text-xl font-bold tracking-wide">
            Nearby Search
          </p>
        </div>

        <div className="hidden sm:block w-[1px] h-10 lg:h-12 bg-white/40"></div>

        
        <div className="flex-1">
          <p className="text-base sm:text-lg lg:text-xl font-bold tracking-wide">
            Secure & Private
          </p>
        </div>

      </div>

    </div>
  )
}

export default Announcement;