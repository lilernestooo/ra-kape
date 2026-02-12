import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from '../styles/Landing.module.css';

const Landing = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  
  // State persistence: Getting the name from the Log page
  const userName = location.state?.name || "Guest";
  
  const quote = '"MAKAINIP NE TARA KAPE LEZGOW"';

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Typing effect for the quote
  useEffect(() => {
    if (isVisible) {
      let currentIndex = 0;
      const typingInterval = setInterval(() => {
        if (currentIndex <= quote.length) {
          setTypedText(quote.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
        }
      }, 30);
      return () => clearInterval(typingInterval);
    }
  }, [isVisible, quote]);

  return (
    <div className={styles.landingContainer}>
      {/* Background Floating SVGs */}
      <div className={styles.backgroundDecor}>
        <div className={styles.floatingCoffee}>☕</div>
        <div className={styles.floatingStar}>✦</div>
        <div className={styles.floatingCoffee2}>☕</div>
        <div className={styles.floatingHeart}>❤️</div>
        <div className={styles.floatingCroissant}>🥐</div>
        <div className={styles.floatingStar2}>✨</div>
      </div>

      {/* Animated grid pattern */}
      <div className={styles.gridPattern}></div>

      <div className={`${styles.contentCard} ${isVisible ? styles.slideIn : ''}`}>
        {/* Decorative corner elements */}
        <div className={styles.cornerDecor}></div>
        
        <div className={styles.iconContainer}>
          {/* Custom Animated Coffee SVG Icon */}
          <div className={styles.steamWrapper}>
            <span className={styles.steamLine}></span>
            <span className={styles.steamLine}></span>
            <span className={styles.steamLine}></span>
          </div>
          <svg className={styles.mainIcon} viewBox="0 0 24 24" width="80" height="80" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
            <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
            <line x1="6" y1="1" x2="6" y2="4"></line>
            <line x1="10" y1="1" x2="10" y2="4"></line>
            <line x1="14" y1="1" x2="14" y2="4"></line>
          </svg>
          
          {/* Floating particles around icon */}
          <span className={styles.particle}></span>
          <span className={styles.particle}></span>
          <span className={styles.particle}></span>
        </div>
        
        <h1 className={styles.title}>
          WHATSUP!!, <span className={styles.highlight}>{userName}</span>
          <span className={styles.sparkle}>✨</span>
        </h1>
        
        <p className={styles.subtitle}>
          <span className={styles.typingCursor}>{typedText}</span>
          {typedText.length < quote.length && <span className={styles.cursor}>|</span>}
        </p>

        <div className={styles.statusBox}>
          <div className={styles.pulseDot}></div>
          <span className={styles.statusText}>Accessing secret_invitation.pdf...</span>
          <div className={styles.loadingBar}>
            <div className={styles.loadingProgress}></div>
          </div>
        </div>

        <button 
          onClick={() => navigate('/invite', { state: { name: userName } })}
          className={styles.actionButton}
        >
          <span className={styles.buttonGlow}></span>
          Proceed to Invitation
          <svg className={styles.arrow} viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
        
        {/* Footer hint */}
        <p className={styles.footerHint}>
          <span className={styles.hintIcon}>💡</span>
          Something special awaits you...
        </p>
      </div>
    </div>
  );
};

export default Landing;