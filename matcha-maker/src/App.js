import React, { useState } from 'react';
import './App.css';
import MainPage from './components/MainPage';
import MatchaMaking from './components/MatchaMaking';

function App() {
  const [currentPage, setCurrentPage] = useState('main');

  const handlePlayClick = () => {
    setCurrentPage('matcha-making');
  };

  const handleBackToMain = () => {
    setCurrentPage('main');
  };

  return (
    <div className="App">
      {currentPage === 'main' ? (
        <MainPage onPlayClick={handlePlayClick} />
      ) : (
        <MatchaMaking onBackToMain={handleBackToMain} />
      )}
    </div>
  );
}

export default App;