import React, { useState, useEffect } from 'react'
import '../styles/RecommendationsPage.css'
import { getAIRecommendations } from '../utils/aiRecommendationEngine'

function RecommendationsPage({ userInterests, onBack, onProductClick }) {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [sortBy, setSortBy] = useState('relevance')

  useEffect(() => {
    loadRecommendations()
  }, [userInterests, sortBy])

  const loadRecommendations = async () => {
    setLoading(true)
    setError(null)
    try {
      const interests = userInterests && userInterests.length > 0 ? userInterests : []
      console.log('Loading recommendations for interests:', interests)
      const recommendations = await getAIRecommendations(interests, 12)
      console.log('Recommendations received:', recommendations)
      
      // Sort based on selected option
      let sorted = [...recommendations]
      if (sortBy === 'price-low') {
        sorted.sort((a, b) => a.price - b.price)
      } else if (sortBy === 'price-high') {
        sorted.sort((a, b) => b.price - a.price)
      } else if (sortBy === 'name') {
        sorted.sort((a, b) => a.name.localeCompare(b.name))
      }
      
      setRecommendations(sorted)
    } catch (err) {
      console.error('Error loading recommendations:', err)
      setError('Failed to load recommendations')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="recommendations-page">
      {/* Header */}
      <div className="recommendations-header">
        <button className="back-button" onClick={onBack}>
          ← Back
        </button>
        <h1>AI Recommendations</h1>
        <div className="header-spacer"></div>
      </div>

      {/* Interests Display */}
      {userInterests && userInterests.length > 0 && (
        <div className="interests-tags">
          <div className="interests-label">Your Interests:</div>
          <div className="tags-container">
            {userInterests.map((interest, index) => (
              <span key={index} className="interest-tag">
                {interest}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Sort Options */}
      <div className="sort-container">
        <label htmlFor="sort">Sort by:</label>
        <select 
          id="sort" 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="relevance">Relevance (AI Ranked)</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading recommendations...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error-container">
          <p>{error}</p>
          <button onClick={loadRecommendations} className="retry-button">
            Try Again
          </button>
        </div>
      )}

      {/* Recommendations Grid */}
      {!loading && recommendations.length > 0 && (
        <div className="recommendations-grid">
          {recommendations.map((product) => (
            <div key={product.id} className="recommendation-card">
              <div className="card-image-container">
                <img src={product.image} alt={product.name} className="card-image" />
                <div className="card-category-badge">{product.category}</div>
                <button 
                  className="card-favorite-btn"
                  onClick={() => console.log('Added to favorites:', product.id)}
                >
                  ♡
                </button>
              </div>

              <div className="card-content">
                <h3 className="card-name">{product.name}</h3>
                <p className="card-store">{product.store}</p>

                {/* Interest Tags */}
                {product.interests && product.interests.length > 0 && (
                  <div className="card-interests">
                    {product.interests.slice(0, 2).map((interest, idx) => (
                      <span key={idx} className="interest-badge">
                        {interest}
                      </span>
                    ))}
                  </div>
                )}

                <div className="card-footer">
                  <span className="card-price">${product.price}</span>
                  <button 
                    className="card-view-btn"
                    onClick={() => onProductClick && onProductClick(product)}
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && recommendations.length === 0 && !error && (
        <div className="empty-state">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <p>No recommendations available</p>
          <small>Try selecting different interests to see recommendations</small>
        </div>
      )}
    </div>
  )
}

export default RecommendationsPage
