import React, { useState, useEffect } from 'react'
import '../styles/ExplorePage.css'

function ExplorePage({ onBack }) {
  const [ads, setAds] = useState([])

  const boutiques = [
    { id: 1, name: 'AutoPass', image: '/Assets/autopass.jpg', category: 'Transport' },
    { id: 2, name: 'Nike Store', image: '/Assets/nike.jpg', category: 'Fashion' },
    { id: 3, name: 'Pull&Bear', image: '/Assets/pullandbear.jpg', category: 'Fashion' },
    { id: 4, name: 'Beauty Plus', image: '/Assets/beauty.jpg', category: 'Beauty' },
    { id: 5, name: 'Tech Store', image: '/Assets/tech.jpg', category: 'Electronics' },
    { id: 6, name: 'Cafe Hub', image: '/Assets/cafe.jpg', category: 'Food' },
    { id: 7, name: 'Sports Zone', image: '/Assets/sports.jpg', category: 'Sports' },
    { id: 8, name: 'Home Decor', image: '/Assets/homedecor.jpg', category: 'Home' }
  ]

  const activities = [
    {
      id: 1,
      title: 'Activities\nFor Everyone',
      description: 'Join us for group activities',
      image: '/Assets/activity1.jpg',
      color: '#FF6B6B'
    },
    {
      id: 2,
      title: 'Discount\nSeason',
      description: 'Discover amazing discounts',
      image: '/Assets/activity2.jpg',
      color: '#7C8EFF'
    },
    {
      id: 3,
      title: 'We Care\nAbout Hours',
      description: 'Check our opening hours',
      image: '/Assets/activity3.jpg',
      color: '#1DD1A1'
    }
  ]

  const promotions = [
    {
      id: 1,
      title: '2x1',
      subtitle: 'Beauty Plus',
      description: 'Get 2 for 1 on selected items',
      image: '/Assets/promo1.jpg',
      badge: 'HOT'
    },
    {
      id: 2,
      title: 'Summer\nSale',
      subtitle: 'Fashion Week',
      description: 'Up to 50% off',
      image: '/Assets/promo2.jpg',
      badge: 'NEW'
    }
  ]

  // Generate random featured ads
  useEffect(() => {
    const randomAds = boutiques
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((boutique, index) => ({
        ...boutique,
        featured: true,
        discount: Math.floor(Math.random() * 40) + 10
      }))
    setAds(randomAds)
  }, [])

  return (
    <div className="explore-page">
      {/* Header */}
      <div className="explore-header">
        <button className="explore-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="explore-title">Explore</h1>
        <div className="explore-header-spacer"></div>
      </div>

      <div className="explore-content">
        {/* Featured Ad Banner */}
        {ads.length > 0 && (
          <div className="featured-ad-section">
            <div className="featured-ad-card">
              <div className="featured-ad-image">
                <img src={ads[0].image} alt={ads[0].name} />
                <div className="featured-ad-overlay">
                  <span className="featured-ad-discount">{ads[0].discount}% OFF</span>
                </div>
              </div>
              <div className="featured-ad-content">
                <h3 className="featured-ad-title">{ads[0].name}</h3>
                <p className="featured-ad-category">{ads[0].category}</p>
                <button className="featured-ad-btn">Learn More</button>
              </div>
            </div>
          </div>
        )}

        {/* Activities Section */}
        <div className="explore-section">
          <h2 className="explore-section-title">Activities</h2>
          <div className="activities-grid">
            {activities.map((activity) => (
              <div key={activity.id} className="activity-card">
                <div className="activity-card-image">
                  <div className="activity-placeholder" style={{ backgroundColor: activity.color }}>
                    <img src={activity.image} alt={activity.title} />
                  </div>
                </div>
                <div className="activity-card-content">
                  <h3 className="activity-title">{activity.title}</h3>
                  <p className="activity-description">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Promotions Section */}
        <div className="explore-section">
          <h2 className="explore-section-title">Promotions</h2>
          <div className="promotions-grid">
            {promotions.map((promo) => (
              <div key={promo.id} className="promotion-card">
                <div className="promotion-card-header">
                  <div className="promotion-badge">{promo.badge}</div>
                </div>
                <div className="promotion-card-image">
                  <img src={promo.image} alt={promo.title} />
                </div>
                <div className="promotion-card-content">
                  <h3 className="promotion-title">{promo.title}</h3>
                  <p className="promotion-subtitle">{promo.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="explore-nav-tabs">
          <button className="explore-nav-tab active">Explore</button>
          <button className="explore-nav-tab">Stores</button>
          <button className="explore-nav-tab">Services</button>
        </div>

        {/* More Boutiques Ads */}
        <div className="explore-section">
          <h2 className="explore-section-title">Discover More</h2>
          <div className="boutiques-carousel">
            {ads.map((boutique) => (
              <div key={boutique.id} className="boutique-card">
                <div className="boutique-card-image">
                  <img src={boutique.image} alt={boutique.name} />
                  <div className="boutique-discount-badge">{boutique.discount}% OFF</div>
                </div>
                <div className="boutique-card-content">
                  <h4 className="boutique-name">{boutique.name}</h4>
                  <p className="boutique-category">{boutique.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExplorePage
