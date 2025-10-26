import React from 'react';

export const AirConditionerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M3 12h12" />
    <path d="M3 7h12" />
    <path d="M3 17h12" />
    <path d="m18 9 3 3-3 3" />
  </svg>
);
