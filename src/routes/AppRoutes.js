import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your page components
import Log from '../pages/Log';
import Landing from '../pages/Landing';
import MainPage from '../pages/MainPage';
import Location from '../pages/Location';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* 1. The Entry Point: Log.js appears first */}
        <Route path="/" element={<Log />} />

        {/* 2. The Transition: Landing.js */}
        <Route path="/welcome" element={<Landing />} />

         {/* 3. The Location Reveal: Location.js */ }
        <Route path="/invite" element={<Location />} />

        {/* 4. The Main Invite: MainPage.js */}
        <Route path="/confirmation" element={<MainPage />} />
        
        {/* Optional: Redirect any unknown URL back to the Log page */}
        <Route path="*" element={<Log />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;