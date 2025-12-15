import React, { useState } from 'react'
import '../styles/PaymentPage.css'

function PaymentPage({ onBack, totalAmount = 440, onMakePayment }) {
  const [selectedPayment, setSelectedPayment] = useState('cash')
  const [expandedSection, setExpandedSection] = useState('cash')
  const [selectedCard, setSelectedCard] = useState(0)

  const cards = [
    {
      id: 0,
      type: 'visa',
      name: 'VISA',
      image: '/Assets/visa-logo.png'
    },
    {
      id: 1,
      type: 'mastercard',
      name: 'Mastercard',
      image: '/Assets/mastercard-logo.png'
    },
    {
      id: 2,
      type: 'discover',
      name: 'Discover',
      image: '/Assets/discover-logo.png'
    }
  ]

  const savedCard = {
    type: 'Mastercard',
    cardNumber: '0282-9018-2918-8793',
    holderName: 'Samson Sheffield',
    validThru: '12/23'
  }

  return (
    <div className="payment-page">
      {/* Header */}
      <div className="payment-header">
        <button className="payment-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="payment-title">Payment</h1>
        <div className="payment-header-spacer"></div>
      </div>

      {/* Content */}
      <div className="payment-content">
        {/* Select Payment Mode */}
        <div className="payment-mode-label">Select Payment mode</div>

        {/* Cash on Delivery */}
        <div className={`payment-option ${selectedPayment === 'cash' ? 'selected' : ''}`}>
          <button 
            className={`payment-option-btn ${selectedPayment === 'cash' ? 'active' : ''}`}
            onClick={() => {
              setSelectedPayment('cash')
              setExpandedSection('cash')
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#2ecc71">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6z"/>
              <text x="12" y="14" textAnchor="middle" fill="#2ecc71" fontSize="10" fontWeight="bold">₹</text>
            </svg>
            <span className="payment-option-text">Cash on Delivery</span>
          </button>
        </div>

        {/* Credit/Debit Card */}
        <div className={`payment-option ${selectedPayment === 'card' ? 'selected' : ''}`}>
          <button 
            className={`payment-option-header ${selectedPayment === 'card' ? 'active' : ''}`}
            onClick={() => {
              setSelectedPayment('card')
              setExpandedSection(expandedSection === 'card' ? null : 'card')
            }}
          >
            <div className="payment-option-left">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#2ecc71">
                <rect x="2" y="5" width="20" height="14" rx="2" stroke="#2ecc71" strokeWidth="2" fill="none"/>
                <line x1="2" y1="9" x2="22" y2="9" stroke="#2ecc71" strokeWidth="2"/>
              </svg>
              <span className="payment-option-text">Credit/Debit Card</span>
            </div>
            <svg 
              className={`payment-toggle ${expandedSection === 'card' ? 'expanded' : ''}`}
              width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>

          {/* Card Details */}
          {expandedSection === 'card' && (
            <div className="payment-card-section">
              {/* Add Card Button */}
              <div className="saved-cards-label">Saved Cards</div>
              <div className="card-options">
                <button className="card-add-btn">
                  <span>Add Card +</span>
                </button>
                {cards.map((card, index) => (
                  <button 
                    key={card.id}
                    className={`card-logo-btn ${selectedCard === index ? 'selected' : ''}`}
                    onClick={() => setSelectedCard(index)}
                  >
                    {card.type === 'visa' && (
                      <svg width="50" height="32" viewBox="0 0 50 32" fill="none">
                        <rect width="50" height="32" fill="white" stroke="#ddd" strokeWidth="1" rx="4"/>
                        <text x="25" y="20" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1A1F71">VISA</text>
                      </svg>
                    )}
                    {card.type === 'mastercard' && (
                      <svg width="50" height="32" viewBox="0 0 50 32" fill="none">
                        <rect width="50" height="32" fill="white" stroke="#ddd" strokeWidth="1" rx="4"/>
                        <circle cx="18" cy="16" r="8" fill="#FF5F00"/>
                        <circle cx="32" cy="16" r="8" fill="#EB001B"/>
                        <text x="25" y="25" textAnchor="middle" fontSize="8" fill="#999">Mastercard</text>
                      </svg>
                    )}
                    {card.type === 'discover' && (
                      <svg width="50" height="32" viewBox="0 0 50 32" fill="none">
                        <rect width="50" height="32" fill="white" stroke="#ddd" strokeWidth="1" rx="4"/>
                        <text x="25" y="20" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FF6000">DISCOVER</text>
                      </svg>
                    )}
                  </button>
                ))}
              </div>

              {/* Saved Card Display */}
              <div className="saved-card-display">
                <img src="/Assets/image 4.png" alt="Mastercard" className="saved-card-image" />
              </div>
            </div>
          )}
        </div>

        {/* Google Pay */}
        <div className={`payment-option ${selectedPayment === 'gpay' ? 'selected' : ''}`}>
          <button 
            className={`payment-option-header ${selectedPayment === 'gpay' ? 'active' : ''}`}
            onClick={() => {
              setSelectedPayment('gpay')
              setExpandedSection(expandedSection === 'gpay' ? null : 'gpay')
            }}
          >
            <div className="payment-option-left">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <text x="12" y="14" textAnchor="middle" fontSize="16" fontWeight="bold">G</text>
              </svg>
              <span className="payment-option-text">Google Pay/Other</span>
            </div>
            <svg 
              className={`payment-toggle ${expandedSection === 'gpay' ? 'expanded' : ''}`}
              width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>

        {/* Netbanking */}
        <div className={`payment-option ${selectedPayment === 'netbanking' ? 'selected' : ''}`}>
          <button 
            className={`payment-option-header ${selectedPayment === 'netbanking' ? 'active' : ''}`}
            onClick={() => {
              setSelectedPayment('netbanking')
              setExpandedSection(expandedSection === 'netbanking' ? null : 'netbanking')
            }}
          >
            <div className="payment-option-left">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#2ecc71">
                <rect x="2" y="2" width="20" height="12" rx="1" fill="none" stroke="#2ecc71" strokeWidth="2"/>
                <line x1="2" y1="10" x2="22" y2="10" stroke="#2ecc71" strokeWidth="2"/>
                <path d="M6 14v6h12v-6" fill="none" stroke="#2ecc71" strokeWidth="2"/>
                <circle cx="12" cy="18" r="1" fill="#2ecc71"/>
              </svg>
              <span className="payment-option-text">Netbanking</span>
            </div>
            <svg 
              className={`payment-toggle ${expandedSection === 'netbanking' ? 'expanded' : ''}`}
              width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>

        {/* Wallet */}
        <div className={`payment-option ${selectedPayment === 'wallet' ? 'selected' : ''}`}>
          <button 
            className={`payment-option-header ${selectedPayment === 'wallet' ? 'active' : ''}`}
            onClick={() => {
              setSelectedPayment('wallet')
              setExpandedSection(expandedSection === 'wallet' ? null : 'wallet')
            }}
          >
            <div className="payment-option-left">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#2ecc71">
                <path d="M2 6c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6z" fill="none" stroke="#2ecc71" strokeWidth="2"/>
                <path d="M20 10H4" stroke="#2ecc71" strokeWidth="2"/>
              </svg>
              <span className="payment-option-text">Wallet</span>
            </div>
            <svg 
              className={`payment-toggle ${expandedSection === 'wallet' ? 'expanded' : ''}`}
              width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Make Payment Button */}
      <div className="payment-button-container">
        <button className="make-payment-btn" onClick={onMakePayment}>
          Make Payment: {totalAmount}DT
        </button>
      </div>
    </div>
  )
}

export default PaymentPage
