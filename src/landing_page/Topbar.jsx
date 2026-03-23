import React from 'react'

const TopBar = () => {
  return (
    <div className="bg-yellow-400 text-center py-2 text-[14px] sm:text-[16px] font-medium px-4">
      Are you a parent looking for a tutor?{" "}
      <span className="text-blue-700 font-semibold cursor-pointer hover:underline hover:text-blue-900 transition">
        Find a Tutor Near You
      </span>
    </div>
  )
}

export default TopBar