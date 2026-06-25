import React from 'react';

const Ornament = () => {
  return (
    <div className="ornament-divider">
      <div className="ornament-line"></div>
      <div className="ornament-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(45deg)' }}>
          <rect x="9" y="9" width="6" height="6" fill="currentColor"></rect>
          <path d="M12 2v2"></path>
          <path d="M12 20v2"></path>
          <path d="M2 12h2"></path>
          <path d="M20 12h2"></path>
        </svg>
      </div>
      <div className="ornament-line"></div>
    </div>
  );
};

export default Ornament;
