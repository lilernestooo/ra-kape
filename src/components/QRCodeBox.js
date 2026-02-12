import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

const QRCodeBox = ({ url }) => {
  return (
    <div style={{ 
      marginTop: '20px',
      padding: '10px',
      background: '#fff',
      borderRadius: '10px',
      display: 'inline-block' 
    }}>
      <QRCodeSVG value={url} size={150} fgColor="#4B2E2B" />
      <p style={{ color: '#4B2E2B', fontSize: '12px', fontWeight: 'bold' }}>
        Scan to save the date!
      </p>
    </div>
  );
};

export default QRCodeBox;