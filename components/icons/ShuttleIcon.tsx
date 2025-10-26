import React from 'react';

export const ShuttleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M4 17H2" />
    <path d="M22 17H20" />
    <path d="M7 17H17" />
    <path d="M6 17V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13" />
    <path d="M6 5H4" />
    <path d="M20 5H18" />
    <path d="M8 17.5 7 20" />
    <path d="M16 17.5 17 20" />
  </svg>
);
