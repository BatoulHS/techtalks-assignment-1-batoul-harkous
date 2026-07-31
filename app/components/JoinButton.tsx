"use client"

import { useState } from "react"

const JoinButton = () => {
  const [joined, setJoined] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      onClick={() => setJoined((prev) => !prev)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 ${
        joined
          ? isHovered
            ? "bg-rose-600 text-white shadow-sm"
            : "bg-[#223ebb] text-white shadow-sm"
          : "bg-white text-[#223ebb] ring-1 ring-inset ring-[#223ebb]/30 hover:bg-[#223ebb] hover:text-white hover:ring-[#223ebb] hover:shadow-md"
      }`}
    >
      {joined ? (isHovered ? "Leave" : "Joined") : "Join"}
    </button>
  )
}

export default JoinButton