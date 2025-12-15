import React, { useState } from 'react'
import '../styles/SearchPage.css'

function SearchPage({ onBack, onStoreClick }) {
  const [searchQuery, setSearchQuery] = useState('')

  const stores = [
    { id: 1, name: 'PAPA JHONS', category: 'Pizza', image: '/Assets/Papa-Johns-1.webp', area: 'Area A' },
    { id: 2, name: 'Baguette&Baguete', category: 'Sandwich&Burger', image: '/Assets/OIP (1).webp', area: 'Area B' },
    { id: 3, name: 'Echemi', category: 'Plateckaesandwiches', image: '/Assets/OIP (2).webp', area: 'Area B' },
    { id: 4, name: 'Burger King', category: 'Burger', image: '/Assets/OIP (3).webp', area: 'Area B' },
    { id: 5, name: 'LA GRAINE', category: 'Coffeeshop', image: '/Assets/1698086419986-959518803.webp', area: 'Area B' },
    { id: 6, name: 'PAUL', category: 'Restaurant', image: '/Assets/paul.png', area: 'Area B' }
  ]

  const filteredStores = stores.filter(store =>
    store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    store.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleStoreClick = (store) => {
    const storeInfo = {
      name: store.name,
      brand: store.name,
      category: store.category,
      logoImage: store.image,
      image: store.image,
      location: store.area,
      website: 'www.restaurant.com',
      phone: '+216 71 456 789'
    }
    onStoreClick && onStoreClick(storeInfo)
  }

  return (
    <div className="search-page-container">
      {/* Header */}
      <div className="search-page-header">
        <button className="back-btn-search" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1>Where Are you ?</h1>
      </div>

      {/* Search Bar */}
      <div className="search-bar-section">
        <div className="search-box-large">
          <svg className="search-icon-large" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="Search for a store or restaurant here"
            className="search-input-large"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      {/* Stores List */}
      <div className="stores-list">
        {filteredStores.length > 0 ? (
          filteredStores.map((store) => (
            <button
              key={store.id}
              className="store-item"
              onClick={() => handleStoreClick(store)}
            >
              <img src={store.image} alt={store.name} className="store-item-image" />
              <div className="store-item-info">
                <h3 className="store-item-name">{store.name}</h3>
                <div className="store-item-meta">
                  <span className="store-item-category">{store.category}</span>
                  <span className="store-item-area">{store.area}</span>
                </div>
              </div>
              <svg className="store-item-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          ))
        ) : (
          <div className="no-results">
            <p>No stores found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchPage
