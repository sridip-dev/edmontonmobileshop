import { useState, useEffect } from 'react';

export function GalaxyWatchLoader() {
  const [displayProgress, setDisplayProgress] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayProgress((prev) => (prev < 92 ? prev + 2 : prev));
    }, 45);
    return () => clearInterval(interval);
  }, []);

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (displayProgress / 100) * circumference;

  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none select-none">
      {/* Galaxy Watch Charging Circle - Rendered as a clean DOM overlay */}
      <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[#0B1017]/95 border-2 border-[#1E293B] relative flex items-center justify-center p-4 shadow-2xl backdrop-blur-xs">

        {/* Circular Charging Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90 p-2" viewBox="0 0 130 130">
          {/* Background Track */}
          <circle
            cx="65"
            cy="65"
            r={radius}
            className="stroke-[#1E293B]"
            strokeWidth="6"
            fill="transparent"
          />
          {/* Active Glowing Charging Arc */}
          <circle
            cx="65"
            cy="65"
            r={radius}
            className="stroke-[#679436] transition-all duration-200 ease-out"
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Watch Display Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-1">
          <div className="flex items-baseline justify-center font-mono">
            <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tighter">
              {displayProgress}
            </span>
            <span className="text-base font-bold text-white/80 ml-0.5">%</span>
          </div>

          <span className="text-[11px] font-extrabold text-[#A5BE00] tracking-wide pt-1">
            Loading
          </span>
        </div>

      </div>
    </div>
  );
}
