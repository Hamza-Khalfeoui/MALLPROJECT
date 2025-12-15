// Product database
const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
    category: 'Electronics',
    interests: ['technology', 'music', 'audio'],
    store: 'TechHub',
    description: 'Premium wireless headphones with noise cancellation'
  },
  {
    id: 2,
    name: 'Smartphone Stand',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=200&h=200&fit=crop',
    category: 'Electronics',
    interests: ['technology', 'productivity'],
    store: 'TechHub',
    description: 'Adjustable smartphone stand for desk'
  },
  {
    id: 3,
    name: 'Wireless Charger',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1591290621749-73d440642117?w=200&h=200&fit=crop',
    category: 'Electronics',
    interests: ['technology', 'convenience'],
    store: 'ElectroWorld',
    description: 'Fast wireless charging pad'
  },
  {
    id: 4,
    name: 'Winter Jacket',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=200&h=200&fit=crop',
    category: 'Clothing',
    interests: ['fashion', 'winter', 'style'],
    store: 'FashionHub',
    description: 'Warm and stylish winter jacket'
  },
  {
    id: 5,
    name: 'Running Shoes',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
    category: 'Clothing',
    interests: ['sports', 'fitness', 'fashion'],
    store: 'SportZone',
    description: 'Professional running shoes for athletes'
  },
  {
    id: 6,
    name: 'Casual T-Shirt',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop',
    category: 'Clothing',
    interests: ['fashion', 'casual', 'style'],
    store: 'FashionHub',
    description: 'Comfortable casual t-shirt'
  },
  {
    id: 7,
    name: 'Coffee Maker',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=200&h=200&fit=crop',
    category: 'Home',
    interests: ['kitchen', 'coffee', 'home'],
    store: 'HomeDecor',
    description: 'Automatic coffee maker with timer'
  },
  {
    id: 8,
    name: 'Desk Lamp',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1565636192335-14f694be546f?w=200&h=200&fit=crop',
    category: 'Home',
    interests: ['productivity', 'home', 'lighting'],
    store: 'HomeDecor',
    description: 'LED desk lamp with adjustable brightness'
  },
  {
    id: 9,
    name: 'Organic Coffee Beans',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=200&h=200&fit=crop',
    category: 'Food',
    interests: ['coffee', 'organic', 'food'],
    store: 'CafeGoods',
    description: 'Premium organic coffee beans'
  },
  {
    id: 10,
    name: 'Moisturizing Cream',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200&fit=crop',
    category: 'Beauty',
    interests: ['skincare', 'beauty', 'wellness'],
    store: 'BeautyBox',
    description: 'Hydrating moisturizer for all skin types'
  },
  {
    id: 11,
    name: 'Face Serum',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200&fit=crop',
    category: 'Beauty',
    interests: ['skincare', 'beauty', 'wellness'],
    store: 'BeautyBox',
    description: 'Vitamin C face serum'
  },
  {
    id: 12,
    name: 'Fitness Tracker',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=200&h=200&fit=crop',
    category: 'Electronics',
    interests: ['fitness', 'health', 'technology'],
    store: 'SportZone',
    description: 'Smart fitness tracker with heart monitor'
  },
  {
    id: 13,
    name: 'Sunglasses',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=200&fit=crop',
    category: 'Eyewear',
    interests: ['fashion', 'style', 'outdoor'],
    store: 'StyleShop',
    description: 'UV protection sunglasses'
  },
  {
    id: 14,
    name: 'Reading Glasses',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1606933248051-5ce98c0b61d5?w=200&h=200&fit=crop',
    category: 'Eyewear',
    interests: ['reading', 'productivity', 'health'],
    store: 'StyleShop',
    description: 'Blue light blocking reading glasses'
  },
  {
    id: 15,
    name: 'Yoga Mat',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=200&h=200&fit=crop',
    category: 'Sports',
    interests: ['fitness', 'wellness', 'yoga'],
    store: 'FitnessPro',
    description: 'Non-slip yoga mat for exercise'
  }
]

export const getAIRecommendations = async (userInterests, limit = 6) => {
  try {
    const apiKey = process.env.REACT_APP_ANTHROPIC_API_KEY || 
                   localStorage.getItem('anthropic_api_key')
    
    if (!apiKey) {
      console.warn('No API key found. Using fallback recommendations.')
      return getFallbackRecommendations(userInterests, limit)
    }

    const productDescriptions = products
      .map(p => `ID: ${p.id}, Name: ${p.name}, Category: ${p.category}, Price: $${p.price}, Tags: ${p.interests.join(', ')}, Description: ${p.description}`)
      .join('\n')

    const prompt = `You are a smart product recommendation AI for a shopping mall app.

User Interests: ${userInterests.join(', ') || 'General shopping'}

Available Products:
${productDescriptions}

Based on the user's interests, recommend the top ${limit} products that would be most relevant and useful for them. 

Consider:
1. Direct matches with user interests
2. Complementary products that enhance the matched interests
3. Product quality and popularity
4. Price-to-value ratio

Return ONLY a JSON array with the product IDs, sorted by relevance (most relevant first). Format: [1, 5, 12, 3, 8, 10]

DO NOT include any explanation, just the JSON array.`

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 200,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    })

    if (!response.ok) {
      console.warn('API request failed. Using fallback recommendations.')
      return getFallbackRecommendations(userInterests, limit)
    }

    const data = await response.json()
    const content = data.content[0].text.trim()
    
    // Parse the JSON response
    const recommendedIds = JSON.parse(content)
    
    // Get full product objects
    const recommendations = recommendedIds
      .map(id => products.find(p => p.id === id))
      .filter(Boolean)
      .slice(0, limit)

    return recommendations

  } catch (error) {
    console.error('Error getting AI recommendations:', error)
    return getFallbackRecommendations(userInterests, limit)
  }
}

// Fallback recommendation system (rule-based) if AI is unavailable
const getFallbackRecommendations = (userInterests, limit = 6) => {
  // If no interests, return empty (don't show unrelated products)
  if (!userInterests || userInterests.length === 0) {
    return []
  }

  // Score products based on interest matches
  const scoredProducts = products.map(product => {
    const matchCount = userInterests.filter(interest =>
      product.interests.some(tag =>
        tag.toLowerCase().includes(interest.toLowerCase()) ||
        interest.toLowerCase().includes(tag.toLowerCase())
      )
    ).length

    return { ...product, score: matchCount }
  })

  // Filter to only products with at least one matching interest, then sort by score
  return scoredProducts
    .filter(p => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ score, ...product }) => product)
}

// Get all products
export const getAllProducts = () => products

// Get product by ID
export const getProductById = (id) => {
  return products.find(p => p.id === id)
}

// Get products by interest
export const getProductsByInterest = (interest) => {
  return products.filter(p =>
    p.interests.some(tag =>
      tag.toLowerCase().includes(interest.toLowerCase())
    )
  )
}

// Get products by category
export const getProductsByCategory = (category) => {
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase())
}
