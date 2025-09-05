import React, { useState } from 'react';
import './MatchaMaking.css';

const MatchaMaking = ({ onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [showMatchaAnimation, setShowMatchaAnimation] = useState(false);
  const [showWaterAnimation, setShowWaterAnimation] = useState(false);

  const steps = [
    { 
      id: 'materials', 
      name: 'Materials Needed', 
      description: 'Gather your matcha, whisk, and bowl',
      items: [
        { name: 'Matcha', image: './MatchaTin.png' },
        { name: 'Whisk', image: './whisk.png' },
        { name: 'Bowl', image: './Bowl.png' }
      ]
    },
    { 
      id: 'add-matcha', 
      name: 'Add Matcha', 
      description: 'Add matcha powder to the bowl',
      image: './Unwisked.png'
    },
    { 
      id: 'add-water', 
      name: 'Add Hot Water', 
      description: 'Pour hot water from the kettle',
      image: './kettle.png'
    },
    { 
      id: 'whisk', 
      name: 'Whisk', 
      description: 'Whisk the matcha until frothy',
      image: './Wisked.png'
    }
  ];

  const handleStepClick = (stepIndex) => {
    if (stepIndex === currentStep) {
      // Trigger specific animations based on step
      if (stepIndex === 1) { // Add Matcha step
        setShowMatchaAnimation(true);
        setTimeout(() => setShowMatchaAnimation(false), 2000);
      } else if (stepIndex === 2) { // Add Water step
        setShowWaterAnimation(true);
        setTimeout(() => setShowWaterAnimation(false), 2000);
      }
      
      setCompletedSteps(prev => [...prev, stepIndex]);
      if (stepIndex < steps.length - 1) {
        setCurrentStep(stepIndex + 1);
      }
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    onBack();
  };

  return (
    <div className="matcha-making-container">
      <div className="matcha-making-content">
        <header className="matcha-making-header">
          <h1 className="matcha-making-title">Matcha Making Process</h1>
          <p className="matcha-making-subtitle">Follow these steps to prepare your matcha</p>
        </header>
        
        <div className="steps-container">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`step ${index === currentStep ? 'active' : ''} ${completedSteps.includes(index) ? 'completed' : ''}`}
              onClick={() => handleStepClick(index)}
            >
              <div className="step-image-container">
                {step.id === 'materials' ? (
                  <div className="materials-grid">
                    {step.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="material-item">
                        <img src={item.image} alt={item.name} className="material-image" />
                        <span className="material-name">{item.name}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="step-image-wrapper">
                    <img src={step.image} alt={step.name} className="step-image" />
                    {index === 1 && showMatchaAnimation && (
                      <div className="matcha-powder-animation">
                        <div className="powder-particle"></div>
                        <div className="powder-particle"></div>
                        <div className="powder-particle"></div>
                        <div className="powder-particle"></div>
                        <div className="powder-particle"></div>
                      </div>
                    )}
                    {index === 2 && showWaterAnimation && (
                      <div className="water-pour-animation">
                        <div className="water-stream"></div>
                        <div className="water-splash"></div>
                        <div className="steam-effect"></div>
                      </div>
                    )}
                  </div>
                )}
                {completedSteps.includes(index) && (
                  <div className="checkmark">✓</div>
                )}
              </div>
              <h3 className="step-name">{step.name}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="navigation-buttons">
          <button className="back-button" onClick={handleBack}>
            Back to Main
          </button>
          {currentStep < steps.length - 1 && (
            <button className="next-button" onClick={handleNext}>
              Next Step
            </button>
          )}
          {currentStep === steps.length - 1 && (
            <button className="finish-button" onClick={handleNext}>
              Next: Choose Milk
            </button>
          )}
        </div>

        <div className="progress-indicator">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(completedSteps.length / steps.length) * 100}%` }}
            ></div>
          </div>
          <p className="progress-text">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>

      </div>
    </div>
  );
};

export default MatchaMaking;
