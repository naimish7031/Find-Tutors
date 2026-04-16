import React from "react";
import { useNavigate } from "react-router-dom";  // ✅ yeh add karo

const Hero = () => {
  const navigate = useNavigate();  // ✅ yeh add karo

  return (
    <section className="flex items-center justify-between px-[10%] py-20 bg-[#f5f5f5]">
      <div className="max-w-xl">
        <p className="text-orange-500 font-semibold mb-4">
          100% Trusted Home Tutors
        </p>
        <h1 className="text-5xl font-bold leading-tight mb-6">
          Find Your <br /> Perfect Tutor
        </h1>
        <p className="text-gray-600 mb-8">
          Search verified home tutors based on subject, class, and location.
          Help your child learn better with personalized one-on-one teaching.
        </p>
        <div className="flex items-center gap-6">
          <button
            className="bg-yellow-400 text-black-500 px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition"
            onClick={() => navigate('/register')}  // ✅ yeh add karo
          >
            Register
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 w-[450px]">
        <div className="w-full h-[200px] bg-blue-200 rounded-full overflow-hidden">
          <img src="/assets/1.jpg" className="w-full h-full object-cover" />
        </div>
        <div className="w-full h-[220px] bg-red-200 rounded-[30px] overflow-hidden">
          <img src="/assets/2.jpeg" className="w-full h-full object-cover" />
        </div>
        <div className="w-full h-[200px] bg-yellow-200 rounded-[30px] overflow-hidden">
          <img src="/assets/3.jpg" className="w-full h-full object-cover" />
        </div>
        <div className="w-full h-[220px] bg-gray-200 rounded-full overflow-hidden">
          <img src="/assets/4.jpeg" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
};

export default Hero;