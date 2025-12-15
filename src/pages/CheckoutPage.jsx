import React, { useState } from 'react'
import '../styles/CheckoutPage.css'

function CheckoutPage({ onBack, cartItems = [], onContinue }) {
  const [expandedSummary, setExpandedSummary] = useState(false)
  const [couponApplied, setCouponApplied] = useState(false)
  const [addressFilled, setAddressFilled] = useState(false)

  const defaultItems = [
    {
      id: 1,
      name: "Fashionable Man's Sneakers",
      price: '188',
      image: '/Assets/555d15560e3fd41a33fde72b0cbeaf7d-removebg-preview.png',
      quantity: 1
    },
    {
      id: 2,
      name: "Man's Hoodie",
      price: '70',
      image: '/Assets/Mens-Trenchcoat.jpg',
      quantity: 1
    },
    {
      id: 3,
      name: "Man's sneakers",
      price: '200',
      image: '/Assets/20381248-02-FT-XL-removebg-preview.png',
      quantity: 1
    }
  ]

  const displayItems = cartItems.length > 0 ? cartItems : defaultItems

  const calculateTotal = () => {
    return displayItems.reduce((total, item) => {
      const price = parseInt(item.price) || 0
      return total + (price * (item.quantity || 1))
    }, 0)
  }

  const totalPrice = calculateTotal()

  return (
    <div className="checkout-page">
      {/* Header */}
      <div className="checkout-header">
        <button className="checkout-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="checkout-title">Shopping Cart</h1>
        <div className="checkout-header-spacer"></div>
      </div>

      {/* Content */}
      <div className="checkout-content">
        {/* Cart Items */}
        <div className="checkout-items">
          {displayItems.map((item) => (
            <div key={item.id} className="checkout-item-card">
              <div className="checkout-item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="checkout-item-info">
                <h3 className="checkout-item-name">{item.name}</h3>
                <p className="checkout-item-price">{item.price}.00DT</p>
              </div>
            </div>
          ))}
        </div>

        {/* Apply Coupon */}
        <div className="checkout-section">
          <button className="checkout-section-btn" onClick={() => setCouponApplied(!couponApplied)}>
            <div className="section-icon coupon-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2zm19-8.5V6c0-.55-.45-1-1-1h-1V3h-2v2h-4V3h-2v2H5V3H3v2H2c-.55 0-1 .45-1 1v14c0 .55.45 1 1 1h20c.55 0 1-.45 1-1v-9.5z"/>
              </svg>
            </div>
            <div className="section-content">
              <span className="section-label">Apply Coupon</span>
            </div>
            <svg className="section-edit" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
        </div>

        {/* Address */}
        <div className="checkout-section">
          <button className="checkout-section-btn" onClick={() => setAddressFilled(!addressFilled)}>
            <div className="section-icon address-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
              </svg>
            </div>
            <div className="section-content">
              <span className="section-label">Address</span>
            </div>
            <svg className="section-edit" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
        </div>

        {/* Order Summary */}
        <div className="checkout-section">
          <button 
            className="checkout-section-btn summary-btn"
            onClick={() => setExpandedSummary(!expandedSummary)}
          >
            <span className="section-label">Order Summary</span>
            <svg 
              className={`summary-toggle ${expandedSummary ? 'expanded' : ''}`}
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#000000" 
              strokeWidth="2"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          {expandedSummary && (
            <div className="order-summary-details">
              <div className="summary-products">
                {displayItems.map((item) => (
                  <div key={item.id} className="summary-product-item">
                    <div className="summary-product-info">
                      <span className="summary-product-name">{item.name}</span>
                      <span className="summary-product-qty">x{item.quantity || 1}</span>
                    </div>
                    <span className="summary-product-price">{(parseInt(item.price) * (item.quantity || 1))}DT</span>
                  </div>
                ))}
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row">
                <span className="summary-label">Subtotal</span>
                <span className="summary-value">{totalPrice}DT</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Shipping</span>
                <span className="summary-value">0DT</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Tax</span>
                <span className="summary-value">0DT</span>
              </div>
              <div className="summary-row total-row">
                <span className="summary-label">Total</span>
                <span className="summary-value">{totalPrice}DT</span>
              </div>
            </div>
          )}
        </div>

        {/* Continue Button */}
        <button className="checkout-continue-btn" onClick={onContinue}>Continue</button>
      </div>
    </div>
  )
}

export default CheckoutPage
