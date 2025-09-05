import React from 'react';
import './MainPage.css';

const MainPage = ({ onPlayClick }) => {
  return (
    <div className="main-container">
      <div className="main-content">
        <header className="main-header">
          <h1 className="matcha-title">Matcha Maker</h1>
          <p className="main-subtitle">Create your perfect matcha latte</p>
        </header>
        
        <div className="background-rectangle">
          <button className="play-button" onClick={onPlayClick}>
            <img src="./Play1.PNG" alt="Play" className="play-icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
