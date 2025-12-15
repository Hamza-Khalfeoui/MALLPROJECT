import React, { useState, useEffect } from 'react'
import '../styles/PaymentSuccessPage.css'

function PaymentSuccessPage({ onGetTicket }) {
  const [xpLevel] = useState(6)
  const [xpProgress] = useState(70) // 70% progress

  return (
    <div className="payment-success-page">
      {/* Header */}
      <div className="success-header">
        <button className="success-back-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="success-title">Payment</h1>
        <div className="success-header-spacer"></div>
      </div>

      {/* Content */}
      <div className="success-content">
        {/* Success Circle */}
        <div className="success-circle">
          <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" fill="#22c55e" stroke="#22c55e" strokeWidth="2"/>
            <path d="M30 50L45 65L70 35" stroke="white" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Success Message */}
        <div className="success-message">
          <h2 className="success-heading">Transaction Effected</h2>
          <h2 className="success-heading">Successfully</h2>
        </div>

        {/* XP Level Section */}
        <div className="xp-section">
          <h3 className="xp-title">Your XP Level</h3>
          <div className="xp-level-display">
            <span className="xp-level-text">Level {xpLevel}</span>
          </div>

          {/* Progress Bar with Percentage */}
          <div className="xp-progress-container">
            <div className="xp-progress-bar">
              <div 
                className="xp-progress-fill" 
                style={{ width: `${xpProgress}%` }}
              ></div>
            </div>
            <span className="xp-percentage">{xpProgress}%</span>
          </div>

          {/* XP Message */}
          <p className="xp-message">Complete this level & Get a Special voucher</p>

          {/* XP Badge */}
          <div className="xp-badge">
            <svg width="40" height="40" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="28" fill="#22c55e" stroke="#22c55e" strokeWidth="2"/>
              <text x="30" y="38" textAnchor="middle" fontSize="24" fontWeight="bold" fill="white">XP</text>
            </svg>
          </div>
        </div>

        {/* Get Ticket Button */}
        <button className="get-ticket-btn" onClick={onGetTicket}>
          Get Ticket
        </button>
      </div>
    </div>
  )
}

export default PaymentSuccessPage
