import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser'; // Import added here
import styles from '../styles/Locationpage.module.css';

const Location = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userName = location.state?.name || "Special Guest";
  
  const [selectedShop, setSelectedShop] = useState(null);
  const [hoveredShop, setHoveredShop] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const coffeeShops = [
    {
      id: 1,
      name: "DPLO Fleur",
      vibe: "Elegant & Floral",
      specialty: "Artisan Brews",
      atmosphere: "Romantic garden setting",
      icon: "flower"
    },
    {
      id: 2,
      name: "Kaiross",
      vibe: "Modern & Chic",
      specialty: "Specialty Coffee",
      atmosphere: "Contemporary minimalist space",
      icon: "clock"
    },
    {
      id: 3,
      name: "Primero",
      vibe: "Classic & Cozy",
      specialty: "Traditional Espresso",
      atmosphere: "Warm intimate corners",
      icon: "star"
    },
    {
      id: 4,
      name: "Park Road",
      vibe: "Urban & Trendy",
      specialty: "Cold Brew Masters",
      atmosphere: "Vibrant street-side café",
      icon: "road"
    },
    {
      id: 5,
      name: "Jungle Base",
      vibe: "Nature & Adventure",
      specialty: "Organic Blends",
      atmosphere: "Tropical hideaway",
      icon: "leaf"
    },
    {
      id: 6,
      name: "Upper Room",
      vibe: "Sophisticated & Quiet",
      specialty: "Premium Selection",
      atmosphere: "Elevated peaceful retreat",
      icon: "home"
    },
    {
      id: 7,
      name: "Paya St. Coffee",
      vibe: "Local & Authentic",
      specialty: "Heritage Roasts",
      atmosphere: "Neighborhood charm",
      icon: "coffee"
    }
  ];

  const handleSelect = (shop) => {
    setSelectedShop(shop);
  };

  const handleSubmit = () => {
    if (selectedShop) {
      setIsSubmitting(true);

                // --- EMAILJS LOGIC START ---
                const templateParams = {
                    name: userName,
                    location: selectedShop.name, // <--- We are sending this variable
                    vibe: selectedShop.vibe,     // <--- And this one
                    time: new Date().toLocaleString(),
                };

                emailjs.send(
                process.env.REACT_APP_EMAILJS_SERVICE_ID,
                process.env.REACT_APP_EMAILJS_TEMPLATE_ID_LOCATION, // Updated name
                templateParams,
                process.env.REACT_APP_EMAILJS_PUBLIC_KEY
                )
                .then((response) => {
                    console.log('Location Update Sent!', response.status);
                })
                .catch((err) => {
                    console.error('Failed to send location update', err);
                });
                // --- EMAILJS LOGIC END ---

                setTimeout(() => {
                    navigate('/confirmation', { 
                    state: { 
                        name: userName, 
                        location: selectedShop.name 
                    } 
                    });
                }, 1500);
                }
            };

  const getIcon = (iconType) => {
    const icons = {
      flower: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 2c1.5 1.5 1.5 3.5 0 5-1.5-1.5-1.5-3.5 0-5z"/>
          <path d="M12 22c-1.5-1.5-1.5-3.5 0-5 1.5 1.5 1.5 3.5 0 5z"/>
          <path d="M2 12c1.5-1.5 3.5-1.5 5 0-1.5 1.5-3.5 1.5-5 0z"/>
          <path d="M22 12c-1.5 1.5-3.5 1.5-5 0 1.5-1.5 3.5-1.5 5 0z"/>
          <path d="M5.5 5.5c2.5.5 3.5 1.5 3 4-2.5-.5-3.5-1.5-3-4z"/>
          <path d="M18.5 18.5c-2.5-.5-3.5-1.5-3-4 2.5.5 3.5 1.5 3 4z"/>
          <path d="M18.5 5.5c-.5 2.5-1.5 3.5-4 3 .5-2.5 1.5-3.5 4-3z"/>
          <path d="M5.5 18.5c.5-2.5 1.5-3.5 4-3-.5 2.5-1.5 3.5-4 3z"/>
        </svg>
      ),
      clock: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      star: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ),
      road: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3h18v18H3z"/>
          <path d="M3 9h18"/>
          <path d="M3 15h18"/>
          <path d="M9 3v18"/>
          <path d="M15 3v18"/>
        </svg>
      ),
      leaf: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
        </svg>
      ),
      home: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      ),
      coffee: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
          <line x1="6" y1="1" x2="6" y2="4"/>
          <line x1="10" y1="1" x2="10" y2="4"/>
          <line x1="14" y1="1" x2="14" y2="4"/>
        </svg>
      )
    };
    return icons[iconType] || icons.coffee;
  };

  return (
    <div className={styles.locationContainer}>
      {/* Animated grid background */}
      <div className={styles.gridPattern}></div>
      
      {/* Background floating elements */}
      <div className={styles.backgroundDecor}>
        <div className={styles.floatingElement} style={{ top: '10%', left: '5%' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
            <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
          </svg>
        </div>
        <div className={styles.floatingElement} style={{ top: '60%', right: '8%' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
          </svg>
        </div>
        <div className={styles.floatingElement} style={{ bottom: '15%', left: '10%' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        </div>
      </div>

      <div className={styles.contentWrapper}>
        {/* Header Section */}
        <div className={styles.headerSection}>
          <div className={styles.decorativeCorner}></div>
          
          <div className={styles.iconContainer}>
            <svg className={styles.mainIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          
          <h1 className={styles.title}>
            Choose Your Perfect Spot, <span className={styles.nameHighlight}>{userName}</span>
          </h1>
          <p className={styles.subtitle}>
           Saan mo gusto mag kape?
          </p>
        </div>

        {/* Coffee Shops Grid */}
        <div className={styles.shopsGrid}>
          {coffeeShops.map((shop) => (
            <div
              key={shop.id}
              className={`${styles.shopCard} ${selectedShop?.id === shop.id ? styles.selected : ''} ${hoveredShop === shop.id ? styles.hovered : ''}`}
              onClick={() => handleSelect(shop)}
              onMouseEnter={() => setHoveredShop(shop.id)}
              onMouseLeave={() => setHoveredShop(null)}
            >
              <div className={styles.shopIcon}>
                {getIcon(shop.icon)}
              </div>
              
              <h3 className={styles.shopName}>{shop.name}</h3>
              <p className={styles.shopVibe}>{shop.vibe}</p>
              
              <div className={styles.shopDetails}>
                <div className={styles.detailItem}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                  </svg>
                  <span>{shop.specialty}</span>
                </div>
                <div className={styles.detailItem}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  </svg>
                  <span>{shop.atmosphere}</span>
                </div>
              </div>
              
              {selectedShop?.id === shop.id && (
                <div className={styles.checkmark}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Submit Button */}
        {selectedShop && (
          <button 
            className={`${styles.confirmButton} ${isSubmitting ? styles.submitting : ''}`}
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <div className={styles.spinner}></div>
                Confirming...
              </>
            ) : (
              <>
                <span>Confirm Selection</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default Location;