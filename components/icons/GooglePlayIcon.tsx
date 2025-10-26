import React from 'react';

export const GooglePlayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M3 7l9 5.25L21 7" />
    <path d="M3 17l9-5.25L21 17" />
    <path d="M12 22V11.75" />
    <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" />
  </svg>
);