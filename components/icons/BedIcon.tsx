import React from 'react';

export const BedIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M2 4v16" />
    <path d="M2 10h20" />
    <path d="M12 4h10v6" />
    <path d="M2 8h2" />
    <path d="M2 14h2" />
    <path d="M12 14h10v6" />
  </svg>
);
