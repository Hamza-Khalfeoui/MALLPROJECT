import React from 'react'
import '../styles/RecommendedProducts.css'

function RecommendedProducts({ products, onProductClick, userInterests }) {
  if (!products || products.length === 0) {
    return (
      <div className="recommended-section">
        <h2 className="recommended-title">Recommended For You</h2>
        <p className="no-recommendations">No recommendations available</p>
      </div>
    )
  }

  return (
    <div className="recommended-section">
      <div className="recommended-header">
        <h2 className="recommended-title">Recommended For You</h2>
        {userInterests && userInterests.length > 0 && (
          <p className="recommended-subtitle">Based on {userInterests.slice(0, 2).join(', ')}</p>
        )}
      </div>

      <div className="recommended-grid">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="recommended-card"
            onClick={() => onProductClick && onProductClick(product)}
          >
            <div className="recommended-image">
              <img src={product.image} alt={product.name} />
              <span className="recommended-category">{product.category}</span>
            </div>

            <div className="recommended-info">
              <h3 className="recommended-name">{product.name}</h3>
              <p className="recommended-store">{product.store}</p>
              
              {product.interests && product.interests.length > 0 && (
                <div className="recommended-tags">
                  {product.interests.slice(0, 2).map((interest, idx) => (
                    <span key={idx} className="recommended-tag">
                      {interest}
                    </span>
                  ))}
                </div>
              )}

              <div className="recommended-footer">
                <span className="recommended-price">{product.price}DT</span>
                <button className="recommended-btn">View</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecommendedProducts
