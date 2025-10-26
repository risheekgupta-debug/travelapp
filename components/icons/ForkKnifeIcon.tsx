import React from 'react';

export const ForkKnifeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M16 2v20"/>
    <path d="M20 4v10a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V4"/>
    <path d="M12 4v5"/>
  </svg>
);