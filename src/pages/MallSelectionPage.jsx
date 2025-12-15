import React, { useState } from 'react'
import '../styles/MallSelectionPage.css'
import CanvasRoulette from '../components/CanvasRoulette'

function MallSelectionPage({ onBack, onNext }) {
  const [selectedMall, setSelectedMall] = useState(null)
  const [showRoulette, setShowRoulette] = useState(false)

  const malls = [
    {
      id: 1,
      name: 'Mall of Sousse',
      image: '/Assets/mall-of-sousse-facade.jpg'
    },
    {
      id: 2,
      name: 'Mall of Sfax',
      image: '/Assets/ouverture-mall-of-sfax-2.jpg'
    }
  ]

  const handleContinue = () => {
    if (selectedMall) {
      setShowRoulette(true)
    }
  }

  const handleRouletteClose = () => {
    setShowRoulette(false)
    onNext(selectedMall)
  }

  return (
    <div className="mall-selection-container">
      {/* Header */}
      <div className="mall-selection-header">
        <button className="back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
      </div>

      {/* Title */}
      <div className="mall-selection-title-section">
        <h1 className="mall-selection-title">Select Your<br/>Favorite Mall</h1>
      </div>

      {/* Mall Cards Section */}
      <div className="mall-cards-section">
        {malls.map((mall) => (
          <button
            key={mall.id}
            className={`mall-card ${selectedMall?.id === mall.id ? 'selected' : ''}`}
            onClick={() => setSelectedMall(mall)}
          >
            <img src={mall.image} alt={mall.name} className="mall-card-image" />
            <div className="mall-card-overlay">
              <span className="mall-card-name">{mall.name}</span>
            </div>
            {selectedMall?.id === mall.id && (
              <div className="mall-card-checkmark">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Continue Button */}
      <div className="mall-selection-button-section">
        <button 
          className={`continue-btn ${selectedMall ? 'active' : 'disabled'}`}
          onClick={handleContinue}
          disabled={!selectedMall}
        >
          Continue
        </button>
      </div>

      {/* Roulette Popup */}
      <CanvasRoulette 
        isOpen={showRoulette} 
        onClose={handleRouletteClose}
        onSpin={(prize) => console.log('Won:', prize)}
      />
    </div>
  )
}

export default MallSelectionPage
