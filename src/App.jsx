import React, { useState } from 'react'
import LoginPage from './pages/LoginPage'
import InterestsPage from './pages/InterestsPage'
import MallSelectionPage from './pages/MallSelectionPage'
import HomePage from './pages/HomePage'
import StoreDetailPage from './pages/StoreDetailPage'
import SearchPage from './pages/SearchPage'
import StoreCatalogPage from './pages/StoreCatalogPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import PaymentPage from './pages/PaymentPage'
import PaymentSuccessPage from './pages/PaymentSuccessPage'
import TicketPage from './pages/TicketPage'
import ProfilePage from './pages/ProfilePage'
import ExplorePage from './pages/ExplorePage'
import SettingsPage from './pages/SettingsPage'
import RecommendationsPage from './pages/RecommendationsPage'

function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const [selectedMall, setSelectedMall] = useState(null)
  const [selectedStore, setSelectedStore] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartItems, setCartItems] = useState([])
  const [userInterests, setUserInterests] = useState([])

  return (
    <div className="app">
      {currentPage === 'login' ? (
        <LoginPage onNext={() => setCurrentPage('interests')} />
      ) : currentPage === 'interests' ? (
        <InterestsPage 
          onBack={() => setCurrentPage('login')} 
          onNext={(interests) => {
            setUserInterests(interests)
            setCurrentPage('mall-selection')
          }}
        />
      ) : currentPage === 'mall-selection' ? (
        <MallSelectionPage 
          onBack={() => setCurrentPage('interests')} 
          onNext={(mall) => {
            setSelectedMall(mall)
            setCurrentPage('home')
          }}
        />
      ) : currentPage === 'search' ? (
        <SearchPage 
          onBack={() => setCurrentPage('home')}
          onStoreClick={(store) => {
            setSelectedStore(store)
            setCurrentPage('store-detail')
          }}
        />
      ) : currentPage === 'catalog' ? (
        <StoreCatalogPage 
          store={selectedStore}
          onBack={() => setCurrentPage('store-detail')}
          onProductClick={(product) => {
            setSelectedProduct(product)
            setCurrentPage('product-detail')
          }}
        />
      ) : currentPage === 'product-detail' ? (
        <ProductDetailPage 
          product={selectedProduct}
          store={selectedStore}
          onBack={() => setCurrentPage('catalog')}
          onAddToCart={(item) => {
            console.log('Added to cart:', item)
          }}
          onCartClick={() => setCurrentPage('cart')}
        />
      ) : currentPage === 'cart' ? (
        <CartPage 
          onBack={() => setCurrentPage('home')}
          cartItems={cartItems}
          onCheckout={() => setCurrentPage('checkout')}
        />
      ) : currentPage === 'checkout' ? (
        <CheckoutPage 
          onBack={() => setCurrentPage('cart')}
          cartItems={cartItems}
          onContinue={() => setCurrentPage('payment')}
        />
      ) : currentPage === 'payment' ? (
        <PaymentPage 
          onBack={() => setCurrentPage('checkout')}
          totalAmount={458}
          onMakePayment={() => setCurrentPage('payment-success')}
        />
      ) : currentPage === 'payment-success' ? (
        <PaymentSuccessPage 
          onGetTicket={() => setCurrentPage('ticket')}
        />
      ) : currentPage === 'ticket' ? (
        <TicketPage 
          onBack={() => setCurrentPage('payment')}
        />
      ) : currentPage === 'store-detail' ? (
        <StoreDetailPage 
          store={selectedStore}
          onBack={() => setCurrentPage(selectedStore?.fromSearch ? 'search' : 'home')}
          onEnterShopping={() => setCurrentPage('catalog')}
        />
      ) : currentPage === 'profile' ? (
        <ProfilePage 
          onBack={() => setCurrentPage('home')}
          onLogout={() => setCurrentPage('login')}
          onSettings={() => setCurrentPage('settings')}
        />
      ) : currentPage === 'settings' ? (
        <SettingsPage 
          onBack={() => setCurrentPage('profile')}
        />
      ) : currentPage === 'explore' ? (
        <ExplorePage 
          onBack={() => setCurrentPage('home')}
        />
      ) : currentPage === 'recommendations' ? (
        <RecommendationsPage 
          userInterests={userInterests}
          onBack={() => setCurrentPage('home')}
          onProductClick={(product) => {
            setSelectedProduct(product)
            setCurrentPage('product-detail')
          }}
        />
      ) : currentPage === 'home' ? (
        <HomePage 
          selectedMall={selectedMall}
          userInterests={userInterests}
          onBack={() => setCurrentPage('mall-selection')}
          onStoreClick={(store) => {
            setSelectedStore(store)
            setCurrentPage('store-detail')
          }}
          onSearchClick={() => setCurrentPage('search')}
          onProfileClick={() => setCurrentPage('profile')}
          onExploreClick={() => setCurrentPage('explore')}
          onRecommendationsClick={() => setCurrentPage('recommendations')}
        />
      ) : (
        <LoginPage onNext={() => setCurrentPage('interests')} />
      )}
    </div>
  )
}

export default App
