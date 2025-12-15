import React from 'react'
import '../styles/TicketPage.css'

function TicketPage({ onBack }) {
  return (
    <div className="ticket-page">
      {/* Header */}
      <div className="ticket-header">
        <button className="ticket-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="ticket-title">Ticket</h1>
        <div className="ticket-header-spacer"></div>
      </div>

      {/* Content */}
      <div className="ticket-content">
        {/* Ticket Card */}
        <div className="ticket-card">
          {/* Top Section with QR and Info */}
          <div className="ticket-top">
            <div className="ticket-qr-section">
              <div className="qr-code">
                <img src="/Assets/image 5.png" alt="QR Code" className="qr-image" />
              </div>
              <button className="ticket-info-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
              </button>
            </div>

            {/* Reservation Details */}
            <div className="ticket-details">
              <div className="detail-row">
                <span className="detail-label">Creditor of the reservation:</span>
                <span className="detail-value name">Hamza Khalfaoui</span>
              </div>
              <div className="detail-row">
                <span className="detail-value id">22.025.154 - 1</span>
              </div>

              {/* Visitor and Date Info */}
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label-small">Visitors</span>
                  <span className="detail-value-bold">1 Adult</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label-small">Date</span>
                  <span className="detail-value-bold">10 Nov<br/>2025</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label-small">Time</span>
                  <span className="detail-value-bold">18h00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="ticket-divider"></div>

          {/* Bottom Section */}
          <div className="ticket-bottom">
            <div className="detail-row bottom-row">
              <div>
                <span className="detail-label-small">Reservation code</span>
                <span className="detail-value-bold">357675382<br/>P-B3-W2613</span>
              </div>
              <div className="total-section">
                <span className="detail-label-small">Total</span>
                <span className="detail-value-bold total-amount">440DT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mall Logo Section */}
        <div className="mall-logo-section">
          <div className="mall-logo-background">
            <svg width="200" height="120" viewBox="0 0 200 120" fill="none">
              <text x="100" y="40" textAnchor="middle" fontSize="28" fontWeight="bold" fill="white">MALL</text>
              <text x="100" y="70" textAnchor="middle" fontSize="24" fontWeight="bold" fill="white">of</text>
              <text x="100" y="100" textAnchor="middle" fontSize="24" fontWeight="bold" fill="white">SOUSSE</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TicketPage
