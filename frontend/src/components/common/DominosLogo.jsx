import React from 'react';

export const DominosLogo = ({ className = "w-9 h-9" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-lg transform -rotate-12 hover:rotate-0 transition-transform duration-300"
      >
        {/* White Border background for authentic emblem feel */}
        <rect x="20" y="5" width="60" height="90" rx="12" fill="#FFFFFF" />
        
        {/* Red Top Tile (1 Dot) */}
        <rect x="24" y="9" width="52" height="40" rx="8" fill="#E31837" />
        <circle cx="50" cy="29" r="6.5" fill="#FFFFFF" />

        {/* Blue Bottom Tile (2 Dots) */}
        <rect x="24" y="51" width="52" height="40" rx="8" fill="#0055A5" />
        <circle cx="38" cy="63" r="5.5" fill="#FFFFFF" />
        <circle cx="62" cy="79" r="5.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
};

export default DominosLogo;
