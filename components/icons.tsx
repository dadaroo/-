
import React from 'react';

export const PawPrintIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="11" cy="4" r="2" />
    <circle cx="18" cy="8" r="2" />
    <circle cx="4" cy="8" r="2" />
    <path d="M11.5 12.5c0 .66-.17 1.3-.5 1.86-.33.56-1.06 1.14-2 1.14-.94 0-1.67-.58-2-1.14-.33-.56-.5-1.2-.5-1.86 0-1.21.83-2.64 2.5-3.5 1.67-.86 2.5.29 2.5 3.5Z" />
    <path d="M18.5 12.5c0 .66-.17 1.3-.5 1.86-.33.56-1.06 1.14-2 1.14-.94 0-1.67-.58-2-1.14-.33-.56-.5-1.2-.5-1.86 0-1.21.83-2.64 2.5-3.5 1.67-.86 2.5.29 2.5 3.5Z" />
  </svg>
);


export const RefreshCwIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
);
