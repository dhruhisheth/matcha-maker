import React, { useState } from 'react';
import './App.css';
import MainPage from './components/MainPage';
import MatchaMaking from './components/MatchaMaking';
import MilkSelection from './components/MilkSelection';
import FinalCombination from './components/FinalCombination';

function App() {
  const [currentPage, setCurrentPage] = useState('main');
  const [selectedMilk, setSelectedMilk] = useState(null);

  const handlePlayClick = () => {
    setCurrentPage('matcha-making');
  };

  const handleMatchaComplete = () => {
    setCurrentPage('milk-selection');
  };

  const handleMilkSelected = (milkType) => {
    setSelectedMilk(milkType);
    setCurrentPage('final-combination');
  };

  const handleBackToMain = () => {
    setCurrentPage('main');
    setSelectedMilk(null);
  };

  const handleBackToMatcha = () => {
    setCurrentPage('matcha-making');
  };

  const handleBackToMilk = () => {
    setCurrentPage('milk-selection');
  };

  return (
    <div className="App">
      <div className={`page-container ${currentPage}`}>
        {currentPage === 'main' && (
          <div className="page-slide">
            <MainPage onPlayClick={handlePlayClick} />
          </div>
        )}
        {currentPage === 'matcha-making' && (
          <div className="page-slide">
            <MatchaMaking onComplete={handleMatchaComplete} onBack={handleBackToMain} />
          </div>
        )}
        {currentPage === 'milk-selection' && (
          <div className="page-slide">
            <MilkSelection onMilkSelected={handleMilkSelected} onBack={handleBackToMatcha} />
          </div>
        )}
        {currentPage === 'final-combination' && (
          <div className="page-slide">
            <FinalCombination 
              selectedMilk={selectedMilk} 
              onBack={handleBackToMilk} 
              onComplete={handleBackToMain} 
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;