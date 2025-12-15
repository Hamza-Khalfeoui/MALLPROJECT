// Recommendation Engine based on user interests

// Product database with interest tags
const productDatabase = [
  // Electronics
  {
    id: 1,
    name: "Wireless Headphones",
    price: "89",
    image: "/Assets/headphones.jpg",
    category: "Electronics",
    interests: ["Electronics"],
    store: "Tech Store"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "199",
    image: "/Assets/smartwatch.jpg",
    category: "Electronics",
    interests: ["Electronics"],
    store: "Tech Store"
  },
  {
    id: 3,
    name: "USB-C Cable",
    price: "15",
    image: "/Assets/cable.jpg",
    category: "Electronics",
    interests: ["Electronics", "Accessories"],
    store: "Tech Store"
  },

  // Clothing & Fashion
  {
    id: 4,
    name: "Man's Sneakers",
    price: "170",
    image: "/Assets/555d15560e3fd41a33fde72b0cbeaf7d-removebg-preview.png",
    category: "Clothing",
    interests: ["Clothing", "Accessories"],
    store: "Nike"
  },
  {
    id: 5,
    name: "Hoodie",
    price: "70",
    image: "/Assets/Mens-Trenchcoat.jpg",
    category: "Clothing",
    interests: ["Clothing", "Women's Clothing"],
    store: "Pull&Bear"
  },
  {
    id: 6,
    name: "Running Shoes",
    price: "150",
    image: "/Assets/20381248-02-FT-XL-removebg-preview.png",
    category: "Clothing",
    interests: ["Clothing", "Accessories"],
    store: "Nike"
  },
  {
    id: 7,
    name: "Summer Dress",
    price: "95",
    image: "/Assets/dress.jpg",
    category: "Clothing",
    interests: ["Women's Clothing"],
    store: "Zara"
  },

  // Home & Living
  {
    id: 8,
    name: "Desk Lamp",
    price: "45",
    image: "/Assets/lamp.jpg",
    category: "Home",
    interests: ["Home"],
    store: "Home Decor"
  },
  {
    id: 9,
    name: "Throw Pillow",
    price: "28",
    image: "/Assets/pillow.jpg",
    category: "Home",
    interests: ["Home"],
    store: "Home Decor"
  },

  // Food & Beverages
  {
    id: 10,
    name: "Coffee Maker",
    price: "120",
    image: "/Assets/coffeemaker.jpg",
    category: "Food",
    interests: ["Food"],
    store: "Kitchen Plus"
  },

  // Health & Beauty
  {
    id: 11,
    name: "Face Cream",
    price: "35",
    image: "/Assets/facecream.jpg",
    category: "Beauty",
    interests: ["Beauty Plus"],
    store: "Beauty Plus"
  },
  {
    id: 12,
    name: "Perfume",
    price: "60",
    image: "/Assets/perfume.jpg",
    category: "Beauty",
    interests: ["Beauty Plus", "Accessories"],
    store: "Beauty Plus"
  },

  // Banking & Payments
  {
    id: 13,
    name: "Digital Wallet",
    price: "0",
    image: "/Assets/wallet.jpg",
    category: "Services",
    interests: ["Banks and Payments"],
    store: "Bank Services"
  },

  // Eyewear
  {
    id: 14,
    name: "Sunglasses",
    price: "120",
    image: "/Assets/sunglasses.jpg",
    category: "Accessories",
    interests: ["Optics", "Accessories"],
    store: "Vision Plus"
  },
  {
    id: 15,
    name: "Reading Glasses",
    price: "80",
    image: "/Assets/readingglasses.jpg",
    category: "Accessories",
    interests: ["Optics"],
    store: "Vision Plus"
  }
]

/**
 * Get recommended products based on user interests
 * @param {Array} userInterests - Array of user's selected interests
 * @param {number} limit - Maximum number of recommendations (default: 6)
 * @returns {Array} Array of recommended products
 */
export const getRecommendedProducts = (userInterests, limit = 6) => {
  if (!userInterests || userInterests.length === 0) {
    // Return popular products if no interests selected
    return productDatabase.slice(0, limit)
  }

  // Score each product based on interest matches
  const scoredProducts = productDatabase.map(product => {
    const matchCount = product.interests.filter(interest => 
      userInterests.some(userInterest => 
        userInterest.toLowerCase() === interest.toLowerCase()
      )
    ).length

    return {
      ...product,
      score: matchCount
    }
  })

  // Filter products with at least one match and sort by score (descending)
  const recommended = scoredProducts
    .filter(product => product.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ score, ...product }) => product) // Remove score from final result

  // If not enough recommendations from exact matches, fill with other popular products
  if (recommended.length < limit) {
    const remaining = productDatabase
      .filter(p => !recommended.find(r => r.id === p.id))
      .slice(0, limit - recommended.length)
    return [...recommended, ...remaining]
  }

  return recommended
}

/**
 * Get all products from database
 * @returns {Array} All products in database
 */
export const getAllProducts = () => {
  return productDatabase
}

/**
 * Search products by interest
 * @param {string} interest - Interest to search for
 * @returns {Array} Products matching the interest
 */
export const getProductsByInterest = (interest) => {
  return productDatabase.filter(product =>
    product.interests.some(p => p.toLowerCase() === interest.toLowerCase())
  )
}

/**
 * Get product by ID
 * @param {number} id - Product ID
 * @returns {Object} Product object or null
 */
export const getProductById = (id) => {
  return productDatabase.find(product => product.id === id) || null
}
