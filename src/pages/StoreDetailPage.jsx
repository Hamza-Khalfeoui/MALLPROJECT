import React from 'react'
import '../styles/StoreDetailPage.css'

function StoreDetailPage({ store, onBack, onEnterShopping }) {
  if (!store) return null

  return (
    <div className="store-detail-container">
      {/* Header with back button */}
      <div className="store-detail-header">
        <button className="back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1>Store Details</h1>
        <div className="header-spacer"></div>
      </div>

      {/* Store image */}
      <div className="store-image-section">
        <img src={store.image} alt={store.name} className="store-image" />
        <button className="favorite-btn-image">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      {/* Store info card */}
      <div className="store-info-card">
        <div className="store-logo-section">
          <div className="store-logo-circle">
            <img src={store.logoImage} alt={store.name} className="store-logo" />
          </div>
        </div>

        <div className="store-header-info">
          <h2 className="store-name">{store.name}</h2>
          <p className="store-brand">{store.brand}</p>
        </div>

        {/* Store status */}
        <div className="store-status">
          <div>
            <p className="status-label">{store.brand}</p>
          </div>
          <div className="status-badge">Open</div>
        </div>

        {/* Hours */}
        <div className="store-detail-row">
          <span className="detail-label">Monday to Saturday</span>
          <span className="detail-value">10:00 to 22:30 hrs</span>
        </div>

        {/* Location */}
        <div className="store-detail-row">
          <span className="detail-label">Location</span>
          <span className="detail-value">{store.location}</span>
        </div>

        {/* Category */}
        <div className="store-detail-row">
          <span className="detail-label">Category</span>
          <span className="detail-value">{store.category}</span>
        </div>

        {/* Website */}
        <div className="store-detail-row">
          <span className="detail-label">Web</span>
          <a href={`https://${store.website}`} className="detail-link">{store.website}</a>
        </div>

        {/* Phone */}
        <div className="store-detail-row">
          <span className="detail-label">Telephon</span>
          <a href={`tel:${store.phone}`} className="detail-link">{store.phone}</a>
        </div>

        {/* Action buttons */}
        <div className="store-actions">
          <button className="action-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
            </svg>
            How to get there ?
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>

          <button className="action-btn" onClick={onEnterShopping}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-0.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-0.9-2-2-2z"/>
            </svg>
            Enter Shopping
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default StoreDetailPage
