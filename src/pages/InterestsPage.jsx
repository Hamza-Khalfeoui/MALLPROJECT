import React, { useState } from 'react'
import '../styles/InterestsPage.css'

function InterestsPage({ onBack, onNext }) {
  const [selectedInterests, setSelectedInterests] = useState([])

  const [searchTerm, setSearchTerm] = useState('')

  const allInterests = [
    'Banks and Payments',
    'Optics',
    'Electronics',
    'Lingerie, Socks, Hosiery',
    'Movies and',
    'Women\'s Clothing',
    'Accessories',
    'Home',
    'Clothing',
    'Food',
  ]

  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest))
    } else {
      setSelectedInterests([...selectedInterests, interest])
    }
  }

  const filteredInterests = allInterests.filter(interest =>
    interest.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="interests-container">
      {/* Header */}
      <div className="interests-header">
        <button className="back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
      </div>

      {/* Title */}
      <div className="interests-title-section">
        <h1 className="interests-title">Choose everything<br/>that interests you here !</h1>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-box">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="Search for other interests"
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Interests Section */}
      <div className="interests-section">
        <div className="interests-label">
          <h2>Interests</h2>
          <p>You have chosen {selectedInterests.length} interests</p>
        </div>

        {/* Interest Chips */}
        <div className="interests-chips">
          {filteredInterests.map((interest, index) => (
            <button
              key={index}
              className={`interest-chip ${selectedInterests.includes(interest) ? 'selected' : ''}`}
              onClick={() => toggleInterest(interest)}
            >
              <span className="chip-text">{interest}</span>
              {selectedInterests.includes(interest) ? (
                <svg className="chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                </svg>
              ) : (
                <svg className="chip-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <div className="button-section">
        <button className="continue-btn" onClick={() => onNext(selectedInterests)}>Continue</button>
      </div>
    </div>
  )
}

export default InterestsPage
