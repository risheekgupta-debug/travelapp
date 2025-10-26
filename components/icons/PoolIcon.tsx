import React from 'react';

export const PoolIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <circle cx="12" cy="5" r="1" />
    <path d="M21 13.46a7.68 7.68 0 0 0-5.18-4.82c-1.63-.5-3.32-.42-4.82.24-1.85.82-3.24 2.45-3.88 4.33-1.13 3.28-.27 7.03 2.3 9.24a5.21 5.21 0 0 0 7.4-6.38" />
    <path d="M2 13.28a3.2 3.2 0 0 0 2.4-1.05 3.2 3.2 0 0 0 .59-3.18C4.31 7.21 2.2 6.38 2.2 6.38s-.84 2.13-1.02 3.4c-.18 1.28.31 2.62 1.26 3.5Z" />
  </svg>
);
