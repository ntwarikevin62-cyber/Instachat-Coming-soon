import React from 'react';

interface InstachatLogoProps {
  className?: string;
}

export function InstachatLogo({className = ''}: InstachatLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="24" height="24" rx="7" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M8.5 14.2C8.5 11.16 10.96 8.7 14 8.7C17.04 8.7 19.5 11.16 19.5 14.2C19.5 17.24 17.04 19.7 14 19.7C12.92 19.7 11.91 19.39 11.06 18.85L8.75 19.45L9.35 17.18C8.81 16.32 8.5 15.3 8.5 14.2Z"
          fill="currentColor"
        />
      </svg>
      <span className="font-[var(--font-display)] text-[15px] sm:text-[16px] font-semibold tracking-[0.16em] text-white">
        INSTACHAT
      </span>
    </span>
  );
}
