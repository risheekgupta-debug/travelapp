import React from 'react';

export const MapDownloadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M12 12 7.5 7.5M12 12l4.5 4.5" />
    <path d="M12 22a9.96 9.96 0 0 0 6.32-2.26l-2.07-2.07" />
    <path d="m16.25 16.25-2.07-2.07" />
    <path d="M2.26 18.32 5.75 12l-2.07-2.07" />
    <path d="M18.32 2.26A9.96 9.96 0 0 0 12 2v3.5" />
    <path d="M22 12a9.96 9.96 0 0 0-2.26-6.32l-2.07 2.07" />
  </svg>
);