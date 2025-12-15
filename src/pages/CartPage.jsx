import React, { useState } from 'react'
import '../styles/CartPage.css'

function CartPage({ onBack, cartItems = [], onCheckout }) {
  const defaultItems = [
    {
      id: 1,
      name: "Man's sneakers",
      price: '170',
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

  const [items, setItems] = useState(cartItems.length > 0 ? cartItems : defaultItems)

  const handleQuantityChange = (id, quantity) => {
    if (quantity < 1) return
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity } : item
    ))
  }

  const handleRemoveItem = (id) => {
    setItems(items.filter(item => item.id !== id))
  }

  const calculateTotal = () => {
    return items.reduce((total, item) => {
      const price = parseInt(item.price) || 0
      return total + (price * (item.quantity || 1))
    }, 0)
  }

  const displayItems = items
  const totalPrice = calculateTotal()

  return (
    <div className="cart-page">
      {/* Header */}
      <div className="cart-header">
        <button className="cart-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="cart-title">My Cart</h1>
        <button className="cart-profile-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#000000" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </button>
      </div>

      {/* Cart Items */}
      <div className="cart-content">
        <div className="cart-items-container">
          {displayItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-image-container">
                <img src={item.image} alt={item.name} className="item-image" />
                <button className="item-remove-btn" onClick={() => handleRemoveItem(item.id)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </div>
              <div className="item-details">
                <h3 className="item-name">{item.name}</h3>
                <p className="item-price">{item.price}DT</p>
              </div>
              <div className="item-quantity">
                <button 
                  className="qty-btn"
                  onClick={() => handleQuantityChange(item.id, (item.quantity || 1) - 1)}
                >
                  −
                </button>
                <span className="qty-value">{item.quantity || 1}</span>
                <button 
                  className="qty-btn"
                  onClick={() => handleQuantityChange(item.id, (item.quantity || 1) + 1)}
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Total and Checkout */}
        <div className="cart-footer">
          <div className="total-section">
            <span className="total-label">Total</span>
            <span className="total-items">({displayItems.length} items)</span>
            <span className="total-price">{totalPrice}DT</span>
          </div>
          <button className="checkout-btn" onClick={onCheckout}>Proceed to checkout</button>
        </div>
      </div>
    </div>
  )
}

export default CartPage
