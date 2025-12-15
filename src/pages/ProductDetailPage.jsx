import React, { useState } from 'react'
import '../styles/ProductDetailPage.css'

function ProductDetailPage({ product, store, onBack, onAddToCart, onCartClick }) {
  const [selectedSize, setSelectedSize] = useState('40')
  const [isFavorite, setIsFavorite] = useState(product?.isFavorite || false)
  const [isAdded, setIsAdded] = useState(false)

  const sizes = ['38', '39', '40', '41', '42', '43']

  // Debug: check if product exists
  React.useEffect(() => {
    console.log('ProductDetailPage mounted with product:', product)
  }, [product])

  const handleAddToCart = () => {
    setIsAdded(true)
    if (onAddToCart) {
      onAddToCart({
        ...product,
        selectedSize
      })
    }
    // Reset button after 2 seconds
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="product-detail-page">
      {/* Header */}
      <div className="product-detail-header">
        <button className="detail-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <div className="header-logo">
          {store?.name === 'Nike' ? (
            <svg width="40" height="24" viewBox="0 0 40 24" fill="#000000">
              <path d="M8 20c3.3 0 5.9-2.6 5.9-5.9S11.3 8.1 8 8.1 2.1 10.7 2.1 14.1 4.7 20 8 20zm0-1.5c-2.4 0-4.4-2-4.4-4.4s2-4.4 4.4-4.4 4.4 2 4.4 4.4-2 4.4-4.4 4.4z"/>
              <path d="M20.3 2h1.5v17h-1.5z"/>
              <path d="M27 2h1.5v17H27z"/>
              <path d="M34 2h1.5v17H34z"/>
            </svg>
          ) : (
            <span className="header-title">{store?.name || 'Pull&Bear'}</span>
          )}
        </div>
        <button className="detail-profile-btn" onClick={onCartClick}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#000000" stroke="#000000" strokeWidth="2">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
        </button>
      </div>

      {/* Main Content */}
      <div className="product-detail-content">
        {/* Product Image */}
        <div className="product-image-section">
          <img src={product?.image} alt={product?.name} className="product-main-image" />
          <button 
            className={`favorite-icon-btn ${isFavorite ? 'active' : ''}`}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>

        {/* Product Info */}
        <div className="product-info-section">
          {/* Product Title */}
          <h1 className="product-title">{product?.name}</h1>

          {/* Size Selection */}
          <div className="size-section">
            <h3 className="size-label">Size</h3>
            <div className="size-options">
              {sizes.map((size) => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="description-section">
            <h3 className="description-label">Description</h3>
            <p className="description-text">
              Get a little lift from these Sam Edelman sneakers Featuring rushed straps and leather lace-u while a braided just sale makes a fresh strat forsummer
            </p>
          </div>

          {/* Footer with Price and Add to Cart */}
          <div className="product-footer">
            <div className="price-section">
              <span className="price-label">Total Price</span>
              <span className="price-value">{product?.price}</span>
            </div>
            <button className="add-to-cart-btn" onClick={handleAddToCart} disabled={isAdded}>
              {isAdded ? (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                  </svg>
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 2C8.44772 2 8 2.44772 8 3V4H5C3.89543 4 3 4.89543 3 6V7C3 8.1 3.89 9 5 9L6.10 18.74C6.37 20.72 8.13 22 10.13 22H17.87C19.87 22 21.63 20.72 21.9 18.74L23 9C24.1 9 25 8.1 25 7V6C25 4.89543 24.1046 4 23 4H20V3C20 2.44772 19.5523 2 19 2H9ZM10 4H18V3H10V4ZM6 7H22L21.12 18.33C21.03 19.26 20.27 20 19.33 20H10.67C9.73 20 8.97 19.26 8.88 18.33L8 7H6Z"/>
                  </svg>
                  ADD TO CART
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
