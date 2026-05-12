import React from 'react';
interface LighthouseLogoProps {
  className?: string;
}
export function LighthouseLogo({ className = 'w-6 h-6' }: LighthouseLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true">
      
      {/* Light beam - left */}
      <path d="M11 8 L4 5 L4 7 L11 9 Z" fill="currentColor" opacity="0.25" />
      {/* Light beam - right */}
      <path d="M13 8 L20 5 L20 7 L13 9 Z" fill="currentColor" opacity="0.25" />
      {/* Lamp glow */}
      <circle cx="12" cy="7" r="1.5" fill="currentColor" />
      {/* Lamp housing top */}
      <path
        d="M9.5 5.5 H14.5 V8.5 H9.5 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="none" />
      
      {/* Lamp roof */}
      <path
        d="M9 5.5 L12 3 L15 5.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none" />
      
      {/* Gallery / walkway */}
      <path
        d="M8.5 9 H15.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round" />
      
      {/* Tower body - tapered */}
      <path
        d="M9.5 9.5 L8.5 20 H15.5 L14.5 9.5 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="none" />
      
      {/* Tower stripe */}
      <path
        d="M9 14 H15"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round" />
      
      {/* Base */}
      <path
        d="M7 20 H17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round" />
      
    </svg>);

}