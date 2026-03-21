import React from "react";

const Hero = () => {
  return (
    <section className="flex items-center justify-between px-[10%] py-20 bg-[#f5f5f5]">
      
      {/* LEFT SIDE */}
      <div className="max-w-xl">
        
        <p className="text-orange-500 font-semibold mb-4">
          100% SATISFACTION GUARANTEE
        </p>

        <h1 className="text-5xl font-bold leading-tight mb-6">
          Find Your <br /> Perfect Tutor
        </h1>

        <p className="text-gray-600 mb-8">
          We help you find perfect tutor for 1-on-1 lessons. <br />
          It is completely free & private.
        </p>

        <div className="flex items-center gap-6">
          <button className="bg-yellow-400 px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition">
            Get Started
          </button>

          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 bg-blue-200 flex items-center justify-center rounded-full">
              ▶
            </div>
            <span className="text-gray-700">See how it works</span>
          </div>
        </div>

      </div>

      {/* RIGHT SIDE */}
     <div className="grid grid-cols-2 gap-6 w-[450px]">
  
  {/* Top Left (Circle style) */}
  <div className="w-full h-[200px] bg-blue-200 rounded-full overflow-hidden">
    <img 
      src="/assets/1.jpg" 
      className="w-full h-full object-cover"
    />
  </div>

  {/* Top Right (Rounded card) */}
  <div className="w-full h-[200px] bg-red-200 rounded-[30px] overflow-hidden">
    <img 
      src="/assets/2.jpeg" 
      className="w-full h-full object-cover"
    />
  </div>

  {/* Bottom Left (Rounded card) */}
  <div className="w-full h-[200px] bg-yellow-200 rounded-[30px] overflow-hidden">
    <img 
      src="/assets/3.jpg" 
      className="w-full h-full object-cover"
    />
  </div>

  {/* Bottom Right (Circle style) */}
  <div className="w-full h-[200px] bg-gray-200 rounded-full overflow-hidden">
    <img 
      src="/assets/4.jpeg" 
      className="w-full h-full object-cover"
    />
  </div>

</div>
    </section>
  );
};

export default Hero;