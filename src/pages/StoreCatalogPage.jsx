import React, { useState } from 'react'
import '../styles/StoreCatalogPage.css'

function StoreCatalogPage({ store, onBack, onProductClick }) {
  const [activeCategory, setActiveCategory] = useState('New & Featured')
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)

  const isNike = store?.name === 'Nike'
  const isPullBear = store?.name === 'Pull&Bear'

  const categories = isNike ? ['New & Featured', 'Men', 'Women', 'Kids'] : ['All', 'Apparel', 'Dress', 'T-Shirt', 'Accessories']

  const nikeCarouselBanners = [
    {
      id: 1,
      title: 'NIKE INDY NET',
      subtitle: 'Now in Mega Sells\nAvailable in nike Stores',
      image: '/Assets/555d15560e3fd41a33fde72b0cbeaf7d-removebg-preview.png'
    },
    {
      id: 2,
      title: 'NIKE COLLECTION',
      subtitle: 'Exclusive Offers\nLimited Stock',
      image: '/Assets/WechatIMG644.jpeg'
    },
    {
      id: 3,
      title: 'NIKE SALE',
      subtitle: 'Shop Latest Styles\nFree Shipping',
      image: '/Assets/WechatIMG644.jpeg'
    }
  ]

  const pullBearBanners = [
    {
      id: 1,
      title: '50-40% OFF',
      subtitle: 'Now in Mega Sells\nAvailable in P&B',
      image: '/Assets/OIP (2).webp'
    },
    {
      id: 2,
      title: '30% DISCOUNT',
      subtitle: 'New Collection\nLimited Time',
      image: '/Assets/OIP (2).webp'
    },
    {
      id: 3,
      title: 'SUMMER SALE',
      subtitle: 'Shop Now\nFree Delivery',
      image: '/Assets/OIP (2).webp'
    }
  ]

  const carouselBanners = isNike ? nikeCarouselBanners : pullBearBanners

  const nikeProducts = [
    {
      id: 1,
      name: 'New Stride',
      category: 'Womens',
      price: '188DT',
      image: '/Assets/18-edgy-womens-fashion.webp',
      isFavorite: false
    },
    {
      id: 2,
      name: 'Nike Widerunner',
      category: 'Mens',
      price: '188DT',
      image: '/Assets/dz2989-100_tee-shirt-nike-sportswear-pour-homme-dz2989-100_01_3-removebg-preview.png',
      isFavorite: true
    },
    {
      id: 3,
      name: 'NIKE 85',
      category: 'Womens',
      price: '188DT',
      image: '/Assets/20381248-02-FT-XL-removebg-preview.png',
      isFavorite: false
    },
    {
      id: 4,
      name: 'NIKE 85',
      category: 'Mens',
      price: '188DT',
      image: '/Assets/555d15560e3fd41a33fde72b0cbeaf7d-removebg-preview.png',
      isFavorite: false
    }
  ]

  const pullBearProducts = [
    {
      id: 1,
      name: 'Lunista Reversible Womens Top',
      category: 'Womens',
      price: '4.9',
      image: '/Assets/18-edgy-womens-fashion.webp',
      isFavorite: false
    },
    {
      id: 2,
      name: 'ZIWN Auto mens Top',
      category: 'Mens',
      price: '4.9',
      image: '/Assets/Mens-Trenchcoat.jpg',
      isFavorite: true
    },
    {
      id: 3,
      name: 'Lunista Reversible Womens Top',
      category: 'Womens',
      price: '4.9',
      image: '/Assets/women\ -fashion-clothes-dress.jpg',
      isFavorite: false
    },
    {
      id: 4,
      name: 'ZIWN Auto mens Top',
      category: 'Mens',
      price: '4.9',
      image: '/Assets/giorgio_18ss_94.jpg',
      isFavorite: false
    }
  ]

  const products = isNike ? nikeProducts : pullBearProducts

  const filteredProducts = activeCategory === 'New & Featured' || activeCategory === 'All'
    ? products 
    : products.filter(p => p.category.includes(activeCategory))

  return (
    <div className={`catalog-page-container ${isNike ? 'nike-style' : 'pull-bear-style'}`}>
      {/* Header */}
      <div className="catalog-header">
        <button className="catalog-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isNike ? '#000000' : 'white'} strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <div className="header-logo">
          {isNike ? (
            <svg width="40" height="24" viewBox="0 0 40 24" fill="#000000">
              <path d="M8 20c3.3 0 5.9-2.6 5.9-5.9S11.3 8.1 8 8.1 2.1 10.7 2.1 14.1 4.7 20 8 20zm0-1.5c-2.4 0-4.4-2-4.4-4.4s2-4.4 4.4-4.4 4.4 2 4.4 4.4-2 4.4-4.4 4.4z"/>
              <path d="M20.3 2h1.5v17h-1.5z"/>
              <path d="M27 2h1.5v17H27z"/>
              <path d="M34 2h1.5v17H34z"/>
            </svg>
          ) : (
            <span className="header-title">{store?.name || 'MALL of SOUSSE'}</span>
          )}
        </div>
        <button className="catalog-profile-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill={isNike ? '#000000' : 'white'} strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </button>
      </div>

      {/* Main Content */}
      <div className="catalog-content">
        {/* Carousel Banner - Nike Style */}
        {isNike && (
          <div className="carousel-container nike-carousel">
            <div className="carousel-banners-wrapper">
              <div className="carousel-banner nike-banner">
                <div className="banner-content">
                  <h2 className="banner-title">{carouselBanners[0].title}</h2>
                  <p className="banner-subtitle">{carouselBanners[0].subtitle}</p>
                  <div className="banner-squares">
                    <div className="banner-square"></div>
                    <div className="banner-square"></div>
                    <div className="banner-square"></div>
                  </div>
                  <button className="banner-button">Details <span>→</span></button>
                </div>
                <img src={carouselBanners[0].image} alt="Banner" className="banner-image" />
              </div>
              {carouselBanners.length > 1 && (
                <div className="carousel-banner nike-banner carousel-next">
                  <div className="banner-content">
                    <h2 className="banner-title">{carouselBanners[1].title}</h2>
                    <p className="banner-subtitle">{carouselBanners[1].subtitle}</p>
                  </div>
                  <img src={carouselBanners[1].image} alt="Banner" className="banner-image" />
                </div>
              )}
            </div>
            <div className="carousel-dots">
              {carouselBanners.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${index === currentBannerIndex ? 'active' : ''}`}
                  onClick={() => setCurrentBannerIndex(index)}
                ></span>
              ))}
            </div>
          </div>
        )}

        {/* Carousel Banner - Pull&Bear Style */}
        {!isNike && (
          <div className="carousel-container">
            <div className="carousel-banner pull-bear-banner">
              <div className="banner-content">
                <h2 className="banner-title">{carouselBanners[currentBannerIndex].title}</h2>
                <p className="banner-subtitle">{carouselBanners[currentBannerIndex].subtitle}</p>
                <button className="banner-button">Details <span>→</span></button>
              </div>
              <img src={carouselBanners[currentBannerIndex].image} alt="Banner" className="banner-image" />
            </div>
            <div className="carousel-dots">
              {carouselBanners.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${index === currentBannerIndex ? 'active' : ''}`}
                  onClick={() => setCurrentBannerIndex(index)}
                ></span>
              ))}
            </div>
          </div>
        )}

        {/* Nike: New Popular Item Section */}
        {isNike && (
          <div className="popular-section">
            <div className="popular-header">
              <h2>New Popular Item</h2>
              <a href="#" className="see-all-link">See all</a>
            </div>
            <div className="popular-items">
              {nikeProducts.slice(0, 2).map((product) => (
                <div key={product.id} className="popular-card">
                  <div className="product-image-container">
                    <img src={product.image} alt={product.name} className="product-image" />
                    <button className={`favorite-btn ${product.isFavorite ? 'active' : ''}`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </button>
                  </div>
                  <h3 className="product-name">{product.name}</h3>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category Filters */}
        <div className="category-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {(isNike ? nikeProducts : filteredProducts).map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <button className={`favorite-btn ${product.isFavorite ? 'active' : ''}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>
              </div>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-footer">
                <span className="product-price">{product.price}</span>
                <button className="buy-btn" onClick={() => onProductClick && onProductClick(product)}><span className="buy-text">Buy</span> »</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Store Logo Footer */}
      <div className="store-footer">
        <div className="store-footer-logo">
          <img src={store?.logoImage} alt={store?.name} />
        </div>
        <div className="store-footer-info">
          <h3>{store?.name}</h3>
          <p>{store?.brand}</p>
        </div>
      </div>
    </div>
  )
}

export default StoreCatalogPage
