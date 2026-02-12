import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Buttonlog from '../components/button/Buttonlog';
import styles from '../styles/Log.module.css';

const Log = () => {
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [text, setText] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // 1. Detect if she scanned the QR code (?ref=qr)
  const isFromQR = searchParams.get('ref') === 'qr';
  
  // 2. Secret Mission Header Text
  const fullText = isFromQR 
    ? "SECURE_HANDSHAKE_ESTABLISHED: VALENTINE_PROTOCOL" 
    : "SYSTEM_ENCRYPTED: COFFEE_LOGS_2026";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 60); // Faster typing for a "hacking" feel
    return () => clearInterval(interval);
  }, [fullText]);

  const handleEntry = (e) => {
    e.preventDefault();
    if (!userName.trim()) {
      setError(true);
      setTimeout(() => setError(false), 500);
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      // Pass both the name AND the QR status to the next page
      navigate('/welcome', { state: { name: userName, fromQR: isFromQR } });
    }, 2000);
  };

  return (
    <div className={styles.logContainer}>
      <div className={styles.steamContainer}>
        <div className={styles.steamLine}></div>
        <div className={styles.steamLine}></div>
        <div className={styles.steamLine}></div>
      </div>

      <div className={`${styles.logCard} ${error ? styles.glitchError : ''}`}>
        <h6 className={styles.systemHeader}>{text}<span className={styles.cursor}>_</span></h6>
        
        <div className={styles.terminalOverlay}>
          <p className={styles.message}>
            <span className={styles.prompt}>{'>'}</span> {isFromQR ? "Physical token verified..." : "Awaiting credentials..."}
          </p>
          <p className={styles.message}>
            <span className={styles.prompt}>{'>'}</span> {isFromQR ? "Scanning for authorized heartbeat..." : "Locating coffee.archives..."}
          </p>
          
          {loading && (
            <div className={styles.loadingSequence}>
              <p className={styles.loadingText}>
                <span className={styles.prompt}>{'>'}</span> Decrypting private_invitation.pdf...
              </p>
              <p className={styles.loadingText}>
                <span className={styles.prompt}>{'>'}</span> Warming up the espresso machine...
              </p>
            </div>
          )}
        </div>
        
        <form onSubmit={handleEntry} className="w-100">
          <div className="mb-4">
            <input 
              type="text" 
              className={`${styles.nameInput} ${error ? styles.inputError : ''}`}
              placeholder={isFromQR ? "ENTER AGENT NAME" : "WHO IS ACCESSING THIS?"}
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              autoFocus
            />
            {error && <span className={styles.errorText}>UNAUTHORIZED: NAME REQUIRED</span>}
          </div>
          
          <Buttonlog 
            text={loading ? "INITIALIZING..." : "ACCESS SECRET LOGS"} 
            onClick={handleEntry} 
            loading={loading} 
          />
        </form>
      </div>
      <div className={styles.footer}>
          {isFromQR ? "ENCRYPTED QR LINK ACTIVE" : "STANDARD WEB PORTAL ACTIVE"}
      </div>
    </div>
  );
};

export default Log;