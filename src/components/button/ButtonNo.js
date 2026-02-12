import React, { useState } from 'react';
import '../../styles/BtnNo.css';

const ButtonNo = ({ text, onClick, onMouseEnter, position = { x: 0, y: 0 } }) => {
  const [clickCount, setClickCount] = useState(0);
  const [popups, setPopups] = useState([]);
  const [popupId, setPopupId] = useState(0);

  // Determine if the button is in dodge mode
  const isFloating = position && (position.x !== 0 || position.y !== 0);
  
  // Array of taunting messages
  const taunts = [
    "click mo!! 😝",
    "MAG YES KANA! ❤️",
    "Nice try! 😏",
    "BAGAL NG KAMAY! 🏃‍♂️",
    "BILIS NA NE! ⚡",
    "ANO SUKO NA?? 😤",
    "NAG AANTAY LANG YUNG YES! 💕",
    "BAHAKA KA DYAN!! 😈",
    "ANO MALUPIT TO MAHN 🎯",
    "YES YES YES!!!🎉",
  ];

  // Dynamic button text based on click count
  const getButtonText = () => {
    if (clickCount === 0) return text;
    if (clickCount < 3) return "SGE NGA SINGKABILIS DALIRI WOH!😆";
    if (clickCount < 5) return "TIGIL NA MAHN! 😅";
    if (clickCount < 10) return "HAHAHAHA";
    if (clickCount < 15) return "HABOL PA! 😆";
    if (clickCount < 20) return "Give up! 😈";
    if (clickCount < 30) return "Error 404";
    if (clickCount < 50) return "BLEH! 🤪";
    return "∞ UNBEATABLE ∞"; // After 50 clicks
  };

  const handleInteraction = (e) => {
    setClickCount((prev) => prev + 1);
    
    // Create new popup
    const randomTaunt = taunts[Math.floor(Math.random() * taunts.length)];
    const newPopup = {
      id: popupId,
      message: randomTaunt,
      x: e.clientX,
      y: e.clientY
    };
    
    setPopups(prev => [...prev, newPopup]);
    setPopupId(prev => prev + 1);
    
    // Remove popup after 1.5 seconds
    setTimeout(() => {
      setPopups(prev => prev.filter(popup => popup.id !== newPopup.id));
    }, 1500);
    
    if (onMouseEnter) onMouseEnter(e);
    if (onClick) onClick(e);
  };

  return (
    <>
      <div 
        className={`no-button-wrapper ${isFloating ? 'dodging' : ''}`}
        style={{ 
          position: isFloating ? 'absolute' : 'relative',
          left: isFloating ? `calc(50% + ${position.x}px)` : 'auto',
          top: isFloating ? `calc(50% + ${position.y}px)` : 'auto',
          transform: isFloating ? 'translate(-50%, -50%)' : 'none',
          zIndex: 1001
        }}
      >
        <button 
          onMouseEnter={handleInteraction}
          onClick={handleInteraction}
          className="btn-no-elusive"
        >
          {getButtonText()} 😜
        </button>
      </div>

      {/* Render all active popups */}
      {popups.map((popup) => (
        <div 
          key={popup.id}
          className="taunt-popup"
          style={{
            position: 'fixed',
            left: `${popup.x}px`,
            top: `${popup.y}px`,
            transform: 'translate(-50%, -120%)',
            zIndex: 9999
          }}
        >
          {popup.message}
        </div>
      ))}
    </>
  );
};

export default ButtonNo;