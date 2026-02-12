import React from 'react';
import '../../styles/BtnYes.css';

const ButtonYes = ({ onClick }) => {
  return (
    <div 
      className="yes-button-container" 
      style={{ 
        pointerEvents: 'none' // Allow events to pass through container
      }}
    >
      {/* Background pulse rings that scale with the button */}
      <div className="pulse-ring"></div>
      <div className="pulse-ring delay-1"></div>
      <div className="pulse-ring delay-2"></div>
      
      {/* Spotlight effect */}
      <div className="spotlight-glow"></div>
      
      <button 
        onClick={onClick}
        className="btn-yes-eye-catchy"
        style={{
          pointerEvents: 'auto' // Re-enable pointer events on the button itself
        }}
      >
        {/* Animated Shimmer layer */}
        <span className="button-shimmer"></span>
        
        {/* Sparkles around the button */}
        <span className="sparkle sparkle-1">✨</span>
        <span className="sparkle sparkle-2">✨</span>
        <span className="sparkle sparkle-3">✨</span>
        <span className="sparkle sparkle-4">✨</span>
        
        <span className="button-text">
          YES! <span className="heart-icon">❤️</span>
        </span>
      </button>
    </div>
  );
};

export default ButtonYes;