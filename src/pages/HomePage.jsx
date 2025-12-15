import React, { useState, useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import '../styles/HomePage.css'
import RecommendedProducts from '../components/RecommendedProducts'
import { getAIRecommendations } from '../utils/aiRecommendationEngine'

// Set your Mapbox token
mapboxgl.accessToken = 'pk.eyJ1IjoiaGFtemEyMDAzIiwiYSI6ImNtaWFtNm9rdzBia2Iya3NkMDB4NzF1cWQifQ.ICvRltFHKOvixT6BOq0MOw'

function HomePage({ selectedMall, userInterests, onBack, onStoreClick, onSearchClick, onProfileClick, onExploreClick, onRecommendationsClick }) {
  const [activeTab, setActiveTab] = useState('stores')
  const [searchQuery, setSearchQuery] = useState('')
  const [recommendedProducts, setRecommendedProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedBuilding, setSelectedBuilding] = useState(null)
  const mapContainer = useRef(null)
  const map = useRef(null)
  const selectedBuildingIdRef = useRef(null)

  // Load recommended products based on user interests using AI
  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const interests = userInterests && userInterests.length > 0 ? userInterests : []
        const recommendations = await getAIRecommendations(interests, 6)
        setRecommendedProducts(recommendations)
      } catch (error) {
        console.error('Error loading recommendations:', error)
        setRecommendedProducts([])
      }
    }
    loadRecommendations()
  }, [userInterests])

  // Building data for different stores
  const buildingData = {
    // You can map specific building IDs to store information
    // For now, we'll use modulo to cycle through stores
    0: { 
      name: 'P&B', 
      brand: 'PULL&BEAR', 
      category: 'Major Store, Clothes, Accessories', 
      image: '/Assets/pull-and-bear-brand-logo-with-name-black-symbol-clothes-design-icon-abstract-illustration-free-vector-removebg-preview.png', 
      storeImage: '/Assets/hong-kong-china-10th-oct-2020-spanish-multinational-clothing-design-retail-company-by-inditex-pull-bear-store-and-logo-seen-in-hong-kong-credit-sopa-images-limitedalamy-live-news-2D4PTRC.jpg',
      location: 'Area A',
      website: 'PULL&BEAR Tunisia.com',
      phone: '+216 71 456 789'
    },
    1: { 
      name: 'Nike', 
      brand: 'NIKE', 
      category: 'Major Store, Clothes, Accessories', 
      image: '/Assets/R__1_-removebg-preview.png', 
      storeImage: '/Assets/WechatIMG644.jpeg',
      location: 'Area C',
      website: 'www.Nike.com',
      phone: '+216 71 456 789'
    }
  }

  useEffect(() => {
    if (!mapContainer.current) {
      console.error('Map container not found')
      return
    }
    
    if (map.current) {
      console.log('Map already initialized')
      return
    }

    console.log('Initializing Mapbox map...')

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: [2.2945, 48.8584], // Parking Tour Eiffel, 75007 Paris, France
        zoom: 16,
        pitch: 50,
        bearing: -15
      })

      const loadHandler = () => {
        console.log('Map loaded')
        
        // Wait for style to be ready
        setTimeout(() => {
          try {
            // Add terrain for 3D effect
            if (!map.current.getSource('mapbox-dem')) {
              map.current.addSource('mapbox-dem', {
                type: 'raster-dem',
                url: 'mapbox://mapbox.mapbox-terrain-dem-v1',
                tileSize: 512,
                maxzoom: 14
              })
            }

            // Set terrain with strong exaggeration for dramatic 3D
            map.current.setTerrain({
              source: 'mapbox-dem',
              exaggeration: 2
            })

            // Add enhanced 3D buildings layer with light monochrome colors
            if (!map.current.getLayer('3d-buildings')) {
              map.current.addLayer({
                id: '3d-buildings',
                source: 'composite',
                'source-layer': 'building',
                type: 'fill-extrusion',
                paint: {
                  'fill-extrusion-color': '#d9cec3', // Light beige/cream color
                  'fill-extrusion-height': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    15,
                    0,
                    15.05,
                    ['get', 'height']
                  ],
                  'fill-extrusion-base': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    15,
                    0,
                    15.05,
                    ['get', 'min_height']
                  ],
                  'fill-extrusion-opacity': 0.85
                }
              })
            }

            // Add water layer with light purple tint
            if (map.current.getLayer('water')) {
              map.current.setPaintProperty('water', 'fill-color', '#d4d9e8')
            }

            // Add park/green space layer
            if (map.current.getLayer('landuse-park')) {
              map.current.setPaintProperty('landuse-park', 'fill-color', '#d5e8d4')
            }

            console.log('3D terrain and buildings with monochrome theme added')

            // Add click event to buildings
            map.current.on('click', '3d-buildings', (e) => {
              if (e.features.length > 0) {
                const clickedBuildingId = e.features[0].id

                // If clicking the same building, deselect it
                if (selectedBuildingIdRef.current === clickedBuildingId) {
                  map.current.setFeatureState(
                    { source: 'composite', sourceLayer: 'building', id: clickedBuildingId },
                    { clicked: false }
                  )
                  selectedBuildingIdRef.current = null
                  setSelectedBuilding(null)
                } else {
                  // Deselect previous building if any
                  if (selectedBuildingIdRef.current !== null) {
                    map.current.setFeatureState(
                      { source: 'composite', sourceLayer: 'building', id: selectedBuildingIdRef.current },
                      { clicked: false }
                    )
                  }
                  // Select the new building
                  map.current.setFeatureState(
                    { source: 'composite', sourceLayer: 'building', id: clickedBuildingId },
                    { clicked: true }
                  )
                  selectedBuildingIdRef.current = clickedBuildingId
                  
                  // Set building info for popup - alternate between stores based on building ID
                  const storeIndex = clickedBuildingId % 2
                  const storeData = buildingData[storeIndex]
                  
                  setSelectedBuilding({
                    id: clickedBuildingId,
                    ...storeData
                  })
                }
              }
            })

            // Change cursor on hover
            map.current.on('mouseenter', '3d-buildings', () => {
              map.current.getCanvas().style.cursor = 'pointer'
            })

            map.current.on('mouseleave', '3d-buildings', () => {
              map.current.getCanvas().style.cursor = ''
            })

            // Update paint properties to use feature state
            map.current.setPaintProperty('3d-buildings', 'fill-extrusion-color', [
              'case',
              ['boolean', ['feature-state', 'clicked'], false],
              '#4A90E2', // Blue color when clicked
              '#d9cec3'  // Original beige color
            ])
          } catch (err) {
            console.error('Error adding 3D elements:', err)
          }
        }, 500)
      }

      map.current.on('load', loadHandler)

      map.current.on('error', (error) => {
        console.error('Mapbox error:', error)
      })

    } catch (error) {
      console.error('Map initialization error:', error)
    }

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  const mallInfo = {
    name: 'MALL of SOUSSE',
    address: 'RN1, Tunis Km 128, 4060',
    image: '/Assets/mall-of-sousse-facade.jpg'
  }

  const categories = [
    { id: 1, name: 'Major Stores', icon: '/Assets/solar_buildings-2-bold.png' },
    { id: 2, name: 'Major Restaurants', icon: '/Assets/Group 21.png' },
    { id: 3, name: 'Food Court', icon: '/Assets/mdi_burger.png' },
    { id: 4, name: 'Pharmacies', icon: '/Assets/icon-park-solid_medicine-chest.png' }
  ]

  return (
    <div className="home-page-container">
      {/* Full-screen Map */}
      <div ref={mapContainer} className="map-full-screen"></div>

      {/* Floating Header */}
      <div className="floating-header">
        <div className="header-top">
          <div className="mall-info">
            <img src="/Assets/OIP-removebg-preview.png" alt="Mall of Sousse" className="mall-logo" />
            <p className="mall-address">RN1, Tunis Km 128, 4060</p>
          </div>
          <div className="header-icons">
            <button className="header-icon-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </button>
            <button className="header-icon-btn" onClick={onProfileClick}>
              <img src="/Assets/profile-avatar.jpg" alt="Profile" className="profile-avatar" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Search Bar */}
      <div className="floating-search" onClick={onSearchClick} style={{ cursor: 'pointer' }}>
        <div className="search-box">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="what are you looking for"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            readOnly
          />
        </div>
      </div>

      {/* Floating Categories */}
      <div className="floating-categories">
        <div className="categories-grid">
          {categories.map((category) => (
            <button 
              key={category.id} 
              className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <div className="category-icon">
                <img src={category.icon} alt={category.name} className="icon-img" />
              </div>
              <span className="category-name">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Tab Navigation */}
      <div className="floating-tabs">
        <button
          className={`tab ${activeTab === 'explore' ? 'active' : ''}`}
          onClick={() => onExploreClick ? onExploreClick() : setActiveTab('explore')}
        >
          Explore
        </button>
        <button
          className={`tab ${activeTab === 'stores' ? 'active' : ''}`}
          onClick={() => setActiveTab('stores')}
        >
          Stores
        </button>
        <button
          className="tab recommendations-btn"
          onClick={onRecommendationsClick}
        >
          🤖 Recommendations
        </button>
      </div>

      {/* Building Info Popup */}
      {selectedBuilding && (
        <div className="building-popup">
          <div className="building-popup-content">
            <img src={selectedBuilding.image} alt={selectedBuilding.name} className="building-popup-image" />
            <div className="building-popup-info">
              <div className="building-popup-header">
                <div>
                  <h3 className="building-popup-title">{selectedBuilding.name}</h3>
                  <p className="building-popup-brand">{selectedBuilding.brand}</p>
                </div>
              </div>
              <p className="building-popup-category">{selectedBuilding.category}</p>
              <button 
                className="building-popup-btn"
                onClick={() => {
                  const storeInfo = {
                    name: selectedBuilding.name,
                    brand: selectedBuilding.brand,
                    category: selectedBuilding.category,
                    logoImage: selectedBuilding.image,
                    image: selectedBuilding.storeImage || selectedBuilding.image,
                    location: selectedBuilding.location,
                    website: selectedBuilding.website,
                    phone: selectedBuilding.phone
                  }
                  onStoreClick && onStoreClick(storeInfo)
                }}
              >
                See more
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recommended Products Section */}
      <RecommendedProducts 
        products={recommendedProducts}
        userInterests={userInterests}
        onProductClick={(product) => {
          console.log('Product selected:', product)
          // You can expand this to navigate to product detail page
        }}
      />
    </div>
  )
}

export default HomePage
