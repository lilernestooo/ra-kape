import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import ButtonYes from '../components/button/ButtonYes';
import ButtonNo from '../components/button/ButtonNo';
import Logout from '../components/Logout/Logout';
import styles from '../styles/MainPage.module.css';

const MainPage = () => {
  const location = useLocation();
  const userName = location.state?.name || "Special Guest";
  
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const sendNotification = () => {
    const templateParams = {
      name: userName,
      time: new Date().toLocaleString(),
      status: "ACCEPTED",
      notes: "The Coffee Protocol has been successfully signed."
    };

    emailjs.send(
      process.env.REACT_APP_EMAILJS_SERVICE_ID, 
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID_YES,
      templateParams,
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY
    )
    .then((response) => {
      console.log('Success!', response.status);
    })
    .catch((err) => {
      console.error('Email failed to send!', err);
    });
  };

  const handleYes = () => {
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff5252', '#ff1744', '#fff3e0', '#ffb74d'] 
    });

    sendNotification();
    setAccepted(true);
  };

  const handleNoInteraction = () => {
    setNoCount(prev => prev + 1);
    
    const maxWidth = 200; 
    const maxHeight = 150; 
    
    const randomX = (Math.random() - 0.5) * maxWidth * 2;
    const randomY = (Math.random() - 0.5) * maxHeight * 2;
    
    setNoPos({ x: randomX, y: randomY });
  };

  // ✅ SUCCESS SCREEN
  if (accepted) {
    return (
      <div className={styles.successContainer}>

     {/* ✅ Logout button top-right */}
      <div
        style={{
          position: "fixed",
          top: "25px",
          right: "30px",
          zIndex: 1000
        }} >
        <Logout />
      </div>
       
        {/* Falling hearts */}
        {[...Array(30)].map((_, i) => (
          <span 
            key={i} 
            className={styles.heartRainEmoji}
            style={{ 
              left: `${Math.random() * 100}%`, 
              animationDelay: `${Math.random() * 3}s`,
              position: 'absolute',
              top: '-50px',
              fontSize: `${Math.random() * 1 + 1}rem`,
              animation: 'fall 4s linear infinite',
              zIndex: 1
            }}
          >
            ❤️
          </span>
        ))}

        {/* Floating coffee cups */}
        {[...Array(10)].map((_, i) => (
          <span 
            key={`coffee-${i}`}
            className={styles.coffeeDrift}
            style={{ 
              left: `${Math.random() * 100}%`, 
              animationDelay: `${Math.random() * 5}s`,
              position: 'absolute',
              top: '-50px',
              fontSize: '2rem',
              animation: 'drift 6s linear infinite',
              zIndex: 1,
              opacity: 0.3
            }}
          >
            ☕
          </span>
        ))}

        <div className={styles.successContent}>
          <div className={styles.celebrationIcon}>🎉</div>

          <h1 className={styles.successTitle}>
            Orayt nag G ka!, {userName}! 
          </h1>

          <p className={styles.successText}>
            Thanks. <br />
            Mission accomplished. Seeyah. 😉
          </p>

          <div className={styles.bigCup}>☕</div>

          <div className={styles.dateDetails}>
            <p className={styles.detailText}>
              💌 Check your email for the details<br />
              ⏰ Seeyah on Sat Happy Valentines!!
            </p>
          </div>
        </div>

        <style>{`
          @keyframes fall {
            to { 
              transform: translateY(110vh) rotate(360deg); 
              opacity: 0;
            }
          }
          @keyframes drift {
            to { 
              transform: translateY(110vh) translateX(${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg); 
              opacity: 0;
            }
          }
        `}</style>
      </div>
    );
  }

  // ✅ DEFAULT QUESTION SCREEN
  return (
    <div className={styles.mainWrapper}>
      <div className={styles.gridPattern}></div>

      <div className={styles.backgroundDecor}>
        <div className={styles.floatingCoffee}>☕</div>
        <div className={styles.floatingStar}>✦</div>
        <div className={styles.floatingCoffee2}>☕</div>
        <div className={styles.floatingHeart}>❤️</div>
        <div className={styles.floatingCroissant}>🥐</div>
        <div className={styles.floatingStar2}>✨</div>
      </div>

      <div className={styles.contentLayer}>
        <div className={styles.questionCard}>
          <div className={styles.decorativeCorner}></div>
          
          <h1 className={styles.questionTitle}>
            ORAYT <span className={styles.nameHighlight}>{userName}</span>, <br />
            <span className={styles.questionSubtext}>
              ANO TARA KAPE NA? HAHAHHA
              <span className={styles.sparkle}>✨</span>
            </span>
          </h1>

          <div className={styles.buttonField}>
            <ButtonYes onClick={handleYes} />

            <ButtonNo 
              text={noCount === 0 ? "No" : "Are you sure?"} 
              onMouseEnter={handleNoInteraction}
              onClick={handleNoInteraction}
              position={noPos}
            />
          </div>
          
          {noCount > 0 && (
            <div className={styles.attemptCounter}>
              <span className={styles.counterIcon}>🎯</span>
              Escape attempts: {noCount}
            </div>
          )}
        </div>
      </div>
      
      <div className={styles.backgroundText}>COFFEE?</div>
    </div>
  );
};

export default MainPage;
