
import React from "react";
import useClock from "../hooks/useClock.jsx";

const Clock = () => {
  const {
    hourRotation,
    minuteRotation,
    secondRotation,
    digitalTime,
    date,
  } = useClock();

  return (
    <div className="min-h-dvh w-full flex items-center justify-center overflow-hidden bg-linear-to-br from-[#477ca8] via-[#294b80] to-[#182d5c] px-4 py-10">

      <div className="flex flex-col items-center justify-center w-full max-w-md">

        {/* Analog Clock */}
        <div className="relative w-[min(75vw,320px)] aspect-square">

          <svg viewBox="0 0 320 320" className="w-full h-full">

            <defs>
              <linearGradient
                id="clockGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="55%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>

            {/* Background circle */}
            <circle
              cx="160"
              cy="160"
              r="132"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1"
              opacity="0.25"
            />

            {/* Gradient arc */}
            <circle
              cx="160"
              cy="160"
              r="132"
              fill="none"
              stroke="url(#clockGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="620 830"
              transform="rotate(-105 160 160)"
            />

            {/* Clock ticks */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map(
              (angle) => (
                <line
                  key={angle}
                  x1="160"
                  y1="33"
                  x2="160"
                  y2="48"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  transform={`rotate(${angle} 160 160)`}
                />
              )
            )}

            {/* Hour hand */}
            <line
              x1="160"
              y1="160"
              x2="160"
              y2="85"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              transform={`rotate(${hourRotation} 160 160)`}
            />

            {/* Minute hand */}
            <line
              x1="160"
              y1="160"
              x2="245"
              y2="160"
              stroke="#9d76ff"
              strokeWidth="1.8"
              strokeLinecap="round"
              transform={`rotate(${minuteRotation} 160 160)`}
            />

            {/* Second hand */}
            <line
              x1="160"
              y1="160"
              x2="160"
              y2="260"
              stroke="#34c1f6"
              strokeWidth="1"
              strokeLinecap="round"
              transform={`rotate(${secondRotation} 160 160)`}
            />

            {/* Center point */}
            <circle
              cx="160"
              cy="160"
              r="4.5"
              fill="#ffffff"
            />

          </svg>
        </div>

        {/* Digital Time */}
        <div className="mt-12 text-center">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-light tracking-[0.08em] bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            {digitalTime}
          </h1>
        </div>

        {/* Date */}
        <p className="mt-8 text-base sm:text-lg md:text-xl font-light tracking-wide text-sky-300/80 text-center">
          {date}
        </p>

      </div>
    </div>
  );
};

export default Clock;
