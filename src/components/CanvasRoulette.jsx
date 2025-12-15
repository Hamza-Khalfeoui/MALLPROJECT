import React, { useState, useEffect, useRef } from 'react'
import '../styles/CanvasRoulette.css'

function CanvasRoulette({ isOpen, onClose, onSpin, prizes }) {
  const canvasRef = useRef(null)
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [selectedPrize, setSelectedPrize] = useState(null)
  const [showResult, setShowResult] = useState(false)

  // Default prizes if not provided
  const defaultPrizes = [
    { label: '20% OFF', description: 'Nike Store', color: '#FF6B6B' },
    { label: '+50 XP', description: 'Experience Points', color: '#FF6B6B' },
    { label: '30% OFF', description: 'Pull&Bear', color: '#FFFFFF' },
    { label: 'Free Voucher', description: '$20 Gift Card', color: '#FF6B6B' },
    { label: '+100 XP', description: 'Bonus Points', color: '#FFFFFF' },
    { label: '15% OFF', description: 'All Stores', color: '#FF6B6B' }
  ]

  const wheelPrizes = prizes || defaultPrizes
  const segmentAngle = 360 / wheelPrizes.length

  // Draw the roulette wheel on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height
    const centerX = width / 2
    const centerY = height / 2
    const radius = 120

    // Clear canvas
    ctx.fillStyle = 'transparent'
    ctx.fillRect(0, 0, width, height)

    // Draw segments
    wheelPrizes.forEach((prize, index) => {
      const startAngle = (index * segmentAngle - 90) * (Math.PI / 180) + (rotation * Math.PI / 180)
      const endAngle = ((index + 1) * segmentAngle - 90) * (Math.PI / 180) + (rotation * Math.PI / 180)

      // Segment
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.arc(centerX, centerY, radius, startAngle, endAngle)
      ctx.lineTo(centerX, centerY)
      ctx.fillStyle = prize.color === '#FFFFFF' ? '#FFFFFF' : '#C41E3A'
      ctx.fill()

      // Segment border
      ctx.strokeStyle = '#DAA520'
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw text
      const textAngle = (startAngle + endAngle) / 2
      const textRadius = radius * 0.65
      const textX = centerX + Math.cos(textAngle) * textRadius
      const textY = centerY + Math.sin(textAngle) * textRadius

      ctx.save()
      ctx.translate(textX, textY)
      ctx.rotate(textAngle + Math.PI / 2)
      ctx.fillStyle = prize.color === '#FFFFFF' ? '#C41E3A' : '#FFFFFF'
      ctx.font = 'bold 11px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(prize.label, 0, 0)
      ctx.restore()
    })

    // Draw outer circle (golden border)
    ctx.strokeStyle = '#DAA520'
    ctx.lineWidth = 8
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.stroke()

    // Draw decorative dots on border
    ctx.fillStyle = '#FFD700'
    for (let i = 0; i < wheelPrizes.length; i++) {
      const angle = ((i * segmentAngle + segmentAngle / 2) * Math.PI / 180) + (rotation * Math.PI / 180)
      const dotX = centerX + Math.cos(angle - Math.PI / 2) * (radius + 4)
      const dotY = centerY + Math.sin(angle - Math.PI / 2) * (radius + 4)
      ctx.beginPath()
      ctx.arc(dotX, dotY, 4, 0, Math.PI * 2)
      ctx.fill()
    }

    // Draw center hub
    ctx.fillStyle = '#DAA520'
    ctx.beginPath()
    ctx.arc(centerX, centerY, 20, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#FFD700'
    ctx.beginPath()
    ctx.arc(centerX, centerY, 15, 0, Math.PI * 2)
    ctx.fill()
  }, [rotation, wheelPrizes, segmentAngle])

  const handleSpin = () => {
    if (isSpinning) return

    setIsSpinning(true)
    setShowResult(false)

    // Random spin duration (3-4 seconds) for variety
    const spinDuration = 3000 + Math.random() * 1000
    const randomRotation = Math.random() * 360 + 1800 // At least 5 full rotations
    const startTime = Date.now()
    const startRotation = rotation

    // Easing function for deceleration
    const easeOut = (t) => 1 - Math.pow(1 - t, 3)

    const animateSpin = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / spinDuration, 1)
      const easedProgress = easeOut(progress)

      const newRotation = startRotation + randomRotation * easedProgress
      setRotation(newRotation % 360)

      if (progress < 1) {
        requestAnimationFrame(animateSpin)
      } else {
        setIsSpinning(false)
        const finalRotation = (startRotation + randomRotation) % 360

        // Calculate which segment was won
        const normalizedRotation = (360 - finalRotation + 90) % 360
        const winningSegmentIndex = Math.floor(normalizedRotation / segmentAngle) % wheelPrizes.length
        const winningPrize = wheelPrizes[winningSegmentIndex]

        setSelectedPrize(winningPrize)
        setShowResult(true)

        if (onSpin) {
          onSpin(winningPrize)
        }
      }
    }

    requestAnimationFrame(animateSpin)
  }

  if (!isOpen) return null

  return (
    <div className="canvas-roulette-overlay">
      <div className="canvas-roulette-popup">
        {/* Header */}
        <div className="canvas-roulette-header">
          <div className="canvas-roulette-header-content">
            <div className="canvas-roulette-icon">🎰</div>
            <h2 className="canvas-roulette-title">Lucky Wheel</h2>
          </div>
          <button className="canvas-roulette-close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Description */}
        <p className="canvas-roulette-description">
          🎁 Spin the wheel and win amazing prizes!
        </p>

        {/* Wheel Container */}
        <div className="canvas-roulette-container">
          <div className="canvas-roulette-pointer"></div>
          <canvas
            ref={canvasRef}
            width={280}
            height={280}
            className="canvas-roulette-wheel"
          />
        </div>

        {/* Spin Button */}
        <button 
          className={`canvas-spin-btn ${isSpinning ? 'disabled' : ''} ${showResult ? 'hidden' : ''}`}
          onClick={handleSpin}
          disabled={isSpinning}
        >
          <span className="canvas-spin-btn-icon">✨</span>
          {isSpinning ? 'SPINNING...' : 'SPIN NOW'}
        </button>

        {/* Result */}
        {showResult && selectedPrize && (
          <div className="canvas-result-container">
            <div className="canvas-result-content">
              <div className="canvas-celebration">🎉</div>
              <h3 className="canvas-result-title">You Won!</h3>
              <div className="canvas-result-prize">
                <div className="canvas-result-badge">
                  <span className="canvas-result-label">{selectedPrize.label}</span>
                </div>
                <span className="canvas-result-description">{selectedPrize.description}</span>
              </div>
              <button className="canvas-claim-btn" onClick={onClose}>
                <span className="canvas-claim-btn-icon">🎁</span>
                Claim Prize
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CanvasRoulette
