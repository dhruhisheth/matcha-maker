import React, { useState } from 'react';
import './MilkSelection.css';

const MilkSelection = ({ onMilkSelected, onBack }) => {
  const [selectedMilk, setSelectedMilk] = useState(null);

  const milkOptions = [
    { name: 'Dairy', image: './dairy.png' },
    { name: 'Oat', image: './oat.png' },
    { name: 'Soy', image: './soy.png' }
  ];

  const handleMilkClick = (milkType) => {
    setSelectedMilk(milkType);
  };

  const handleNext = () => {
    if (selectedMilk) {
      onMilkSelected(selectedMilk);
    }
  };

  return (
    <div className="milk-selection-container">
      <div className="milk-selection-content">
        <header className="milk-selection-header">
          <h1 className="milk-selection-title">Choose Your Milk</h1>
          <p className="milk-selection-subtitle">Select your preferred milk type for the perfect matcha latte</p>
        </header>
        
        <div className="milk-options-grid">
          {milkOptions.map((milk, index) => (
            <div 
              key={index} 
              className={`milk-option ${selectedMilk === milk.name ? 'selected' : ''}`}
              onClick={() => handleMilkClick(milk.name)}
            >
              <img src={milk.image} alt={milk.name} className="milk-image" />
              <span className="milk-name">{milk.name}</span>
            </div>
          ))}
        </div>

        <div className="navigation-buttons">
          <button className="back-button" onClick={onBack}>
            Back to Matcha Making
          </button>
          <button 
            className={`next-button ${selectedMilk ? 'enabled' : 'disabled'}`}
            onClick={handleNext}
            disabled={!selectedMilk}
          >
            Next: Add Toppings
          </button>
        </div>

        {selectedMilk && (
          <div className="selection-feedback">
            <p>Selected: {selectedMilk} Milk</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MilkSelection;
