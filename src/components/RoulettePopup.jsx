import React, { useState } from 'react'
import '../styles/RoulettePopup.css'

function RoulettePopup({ isOpen, onClose, onSpin }) {
  const [isSpinning, setIsSpinning] = useState(false)
  const [selectedPrize, setSelectedPrize] = useState(null)
  const [showResult, setShowResult] = useState(false)

  const prizes = [
    { id: 1, label: '20% OFF', description: 'Nike Store', color: '#FF6B6B' },
    { id: 2, label: '+50 XP', description: 'Experience Points', color: '#4ECDC4' },
    { id: 3, label: '30% OFF', description: 'Pull&Bear', color: '#45B7D1' },
    { id: 4, label: 'Free Voucher', description: '$20 Gift Card', color: '#FFA502' },
    { id: 5, label: '+100 XP', description: 'Bonus Points', color: '#95E1D3' },
    { id: 6, label: '15% OFF', description: 'All Stores', color: '#F38181' }
  ]

  const handleSpin = () => {
    if (isSpinning) return
    
    setIsSpinning(true)
    setShowResult(false)
    
    // Simulate spinning
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * prizes.length)
      setSelectedPrize(prizes[randomIndex])
      setIsSpinning(false)
      setShowResult(true)
      
      if (onSpin) {
        onSpin(prizes[randomIndex])
      }
    }, 3000)
  }

  if (!isOpen) return null

  return (
    <div className="roulette-overlay">
      <div className="roulette-popup">
        {/* Header */}
        <div className="roulette-header">
          <div className="roulette-header-content">
            <div className="roulette-icon">🎰</div>
            <h2 className="roulette-title">Lucky Spin</h2>
          </div>
          <button className="roulette-close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Description */}
        <p className="roulette-description">
          🎁 <strong>ONE FREE SPIN</strong> to win amazing prizes!
        </p>

        {/* Roulette Wheel */}
        <div className="roulette-container">
          <div 
            className={`roulette-wheel ${isSpinning ? 'spinning' : ''}`}
            style={{
              transform: isSpinning 
                ? 'rotate(1800deg)' 
                : `rotate(${selectedPrize ? (360 - (selectedPrize.id - 1) * 60) : 0}deg)`
            }}
          >
            {prizes.map((prize, index) => (
              <div 
                key={prize.id} 
                className="prize-segment"
                style={{
                  backgroundColor: prize.color,
                  transform: `rotate(${index * 60}deg)`
                }}
              >
                <div className="prize-text">
                  <span className="prize-label">{prize.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Pointer */}
          <div className="roulette-pointer"></div>
        </div>

        {/* Spin Button */}
        <button 
          className={`spin-btn ${isSpinning ? 'disabled' : ''} ${showResult ? 'hidden' : ''}`}
          onClick={handleSpin}
          disabled={isSpinning}
        >
          <span className="spin-btn-icon">✨</span>
          {isSpinning ? 'SPINNING...' : 'SPIN NOW'}
        </button>

        {/* Result */}
        {showResult && selectedPrize && (
          <div className="result-container">
            <div className="result-content">
              <div className="celebration">🎉</div>
              <h3 className="result-title">Congratulations!</h3>
              <div className="result-prize" style={{ borderColor: selectedPrize.color }}>
                <div className="result-badge" style={{ backgroundColor: selectedPrize.color }}>
                  <span className="result-label">{selectedPrize.label}</span>
                </div>
                <span className="result-description">{selectedPrize.description}</span>
              </div>
              <button className="claim-btn" onClick={onClose}>
                <span className="claim-btn-icon">🎁</span>
                Claim Prize
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RoulettePopup
