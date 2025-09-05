import React, { useState } from 'react';
import './MatchaMaking.css';

const MatchaMaking = ({ onBackToMain }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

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
      setCompletedSteps(prev => [...prev, stepIndex]);
      if (stepIndex < steps.length - 1) {
        setCurrentStep(stepIndex + 1);
      } else {
        // Last step completed - show confetti
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onBackToMain();
    }
  };

  const handleBack = () => {
    onBackToMain();
  };

  return (
    <div className="matcha-making-container">
      <div className="matcha-making-content">
        <h1 className="matcha-making-title">Matcha Making Process</h1>
        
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
                  <img src={step.image} alt={step.name} className="step-image" />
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
              Finish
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

        {showConfetti && (
          <div className="confetti-container">
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchaMaking;
