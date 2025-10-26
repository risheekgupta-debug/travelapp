import React from 'react';

export const SimCardIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M8 6h.01" />
    <path d="M16 6h.01" />
    <path d="M12 10h.01" />
    <path d="M12 14h.01" />
    <path d="M12 18h.01" />
    <path d="M8 10h.01" />
    <path d="M8 14h.01" />
  </svg>
);
