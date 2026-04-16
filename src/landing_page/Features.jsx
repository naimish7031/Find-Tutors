import React from 'react'

const Features = () => {
  return (
    <section className="py-16 px-6 lg:px-[10%] bg-gray-100">
      
      {/* Heading */}
      <div className="text-center mb-14 m-20">
        <p className="text-orange-500 mb-4 text-2xl font-bold">WHY CHOOSE US</p>
        <h2 className="text-2xl sm:text-2xl lg:text-3xl font-semibold">
          Benefits of  Our Find Tutor Platform 
           
        </h2>
        <h2 className= "text-2xl sm:text-2xl lg:text-3xl font-semibold">Services with us</h2>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-5 ml-5 ">
        
        {/* Card 1 */}
        <div className="bg-white p-12  rounded-xl shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-2">One-on-One Learning</h3>
          <p className="text-gray-600 text-m">
            Personalized teaching focused on your child's needs and learning pace
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-12 rounded-xl shadow-md">
          <h3 className="text-lg  text-gray-800 font-bold mb-2">Nearby Tutors</h3>
          <p className="text-gray-600 text-m">
            Find trusted tutors available in your local area
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-12 rounded-xl shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Verified Tutors</h3>
          <p className="text-gray-600 text-m">
            All tutors are verified to ensure quality and safety
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-12 rounded-xl shadow-md">
          <h3 className="text-lg text-gray-800 font-bold mb-2">Flexible & Affordable</h3>
          <p className="text-gray-600 text-m">
            Choose tutors based on your budget and schedule
          </p>
        </div>

      </div>

    </section>
  )
}

export default Features;