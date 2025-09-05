import React from 'react';
import './MainPage.css';

const MainPage = ({ onPlayClick }) => {
  return (
    <div className="main-container">
      <div className="main-content">
        <h1 align = "center" className="matcha-title">Matcha Maker</h1>
        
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
