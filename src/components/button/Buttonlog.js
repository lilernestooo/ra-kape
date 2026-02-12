import React from 'react';
import '../../styles/BtnLogs.css'; // Path based on your final structure

const Buttonlog = ({ text, onClick, loading }) => {
  return (
    <div className="button-wrapper">
      <button 
        onClick={onClick}
        disabled={loading}
        className={`btn-log-custom ${loading ? 'loading-active' : ''}`}
      >
        {/* The Scanning Effect Layer */}
        <div className="scan-line"></div>
        
        <div className="button-content">
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
              <span>DECRYPTING...</span>
            </>
          ) : (
            <>
              <span className="terminal-prefix px-2">{'>'}</span>
              {text}
            </>
          )}
        </div>
      </button>
      
      {/* Glow Effect behind the button */}
      <div className="button-glow"></div>
    </div>
  );
};

export default Buttonlog;