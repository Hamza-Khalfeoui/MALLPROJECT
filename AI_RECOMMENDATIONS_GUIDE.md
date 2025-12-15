# AI-Powered Recommendation System Setup Guide

## Overview

Your shopping mall app now features an intelligent **AI-powered product recommendation system** powered by Claude AI. The system analyzes user interests and suggests the most relevant products from the catalog.

## Features

✅ **Smart Recommendations** - AI analyzes user interests and recommends relevant products  
✅ **Fallback System** - Still works without API key using rule-based recommendations  
✅ **Local Storage** - API keys stored safely in your browser (never sent to servers)  
✅ **Easy Setup** - One-time configuration through Settings page  
✅ **15+ Products** - Diverse product catalog across multiple categories  

## System Architecture

### How It Works

1. **User Interests Collection** - Users select interests during onboarding (InterestsPage)
2. **Interest Storage** - Selected interests stored in app state
3. **Recommendation Load** - HomePage loads recommendations via AI engine
4. **AI Analysis** - Claude API analyzes interests against product database
5. **Display** - Recommended products shown in RecommendedProducts component

### Product Categories

- **Electronics**: Headphones, Phone Stand, Wireless Charger, Fitness Tracker
- **Clothing**: Winter Jacket, Running Shoes, Casual T-Shirt
- **Home**: Coffee Maker, Desk Lamp, Yoga Mat
- **Food & Beverages**: Organic Coffee Beans
- **Beauty**: Moisturizing Cream, Face Serum
- **Eyewear**: Sunglasses, Reading Glasses

## Getting Started

### Step 1: Get an Anthropic API Key

1. Visit **https://console.anthropic.com**
2. Sign up for a free account or log in
3. Navigate to **"API Keys"** section
4. Click **"Create Key"**
5. Copy your new API key (starts with `sk-`)

### Step 2: Configure API Key in App

1. Navigate to **Profile** (click profile icon on HomePage)
2. Click **Settings**
3. Paste your API key in the "Anthropic API Key" field
4. Click **Save API Key**
5. You'll see a success message

### Step 3: Test Recommendations

1. Go back to HomePage
2. Scroll down to see **"Recommended Products"** section
3. Products will be recommended based on your selected interests

## File Structure

```
src/
├── pages/
│   ├── HomePage.jsx (modified - uses AI recommendations)
│   ├── ProfilePage.jsx (modified - added Settings button)
│   └── SettingsPage.jsx (NEW - API key configuration)
├── components/
│   └── RecommendedProducts.jsx (displays recommendations)
├── utils/
│   ├── recommendationEngine.js (original rule-based system)
│   └── aiRecommendationEngine.js (NEW - AI-powered system)
└── styles/
    ├── RecommendedProducts.css
    └── SettingsPage.css (NEW)
```

## Code Implementation Details

### AI Recommendation Engine (aiRecommendationEngine.js)

**Main Function**: `getAIRecommendations(userInterests, limit=6)`

```javascript
// Usage in HomePage
const recommendations = await getAIRecommendations(userInterests, 6)
setRecommendedProducts(recommendations)
```

**How it works:**
1. Checks for saved API key in localStorage
2. Sends prompt to Claude API with user interests and product catalog
3. Claude returns IDs of most relevant products sorted by relevance
4. Returns full product objects with details

**Fallback behavior:**
- If no API key found: Uses rule-based system
- If API request fails: Falls back to rule-based system
- If user has no interests: Shows popular products

### Claude API Integration

**Model**: `claude-3-5-sonnet-20241022`  
**Max Tokens**: 200 (optimized for response speed)  
**API Endpoint**: `https://api.anthropic.com/v1/messages`

**Request Flow:**
```
User Interests + Product Data → Claude API
                    ↓
          Claude analyzes and ranks products
                    ↓
          Returns top N product IDs (JSON array)
                    ↓
          App fetches full product details and displays
```

## Configuration Details

### HomePage.jsx Changes

```javascript
// Import AI recommendation engine
import { getAIRecommendations } from '../utils/aiRecommendationEngine'

// Load recommendations on component mount and when interests change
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
```

### SettingsPage.jsx

Users can manage API keys through a dedicated Settings page:
- Add new API key
- Remove existing key
- View help documentation
- Link to Anthropic console

### ProfilePage.jsx Enhancement

Added Settings button that navigates to SettingsPage for easy API key configuration.

## Data Flow Diagram

```
InterestsPage
    ↓
User selects interests (e.g., "Electronics", "Fashion")
    ↓
onNext(selectedInterests)
    ↓
App.jsx - setUserInterests(interests)
    ↓
userInterests state passed to HomePage
    ↓
HomePage useEffect triggers
    ↓
getAIRecommendations(userInterests)
    ↓
Claude API analyzes + ranks products
    ↓
RecommendedProducts.jsx displays 6 products
```

## Testing Recommendations

### Test Case 1: With API Key
1. Add API key in Settings
2. Select interests (e.g., "Technology", "Fitness")
3. Verify products with matching interests appear
4. Check that products are ranked by relevance

### Test Case 2: Without API Key
1. Clear API key or don't configure it
2. Select interests
3. Verify fallback recommendations appear
4. Check rule-based scoring works

### Test Case 3: Multiple Interests
1. Select 3+ interests
2. Verify recommendations include products matching multiple interests
3. Check scoring gives priority to multi-interest matches

## Troubleshooting

### Issue: No recommendations showing
**Solution:**
- Check browser console for errors (F12)
- Verify API key is correct (starts with `sk-`)
- Try clearing browser cache and refreshing
- Fallback system should still work

### Issue: API Key not saving
**Solution:**
- Verify key format (must start with `sk-`)
- Check browser localStorage is enabled
- Try different browser if persistent
- Key is stored locally only, not on servers

### Issue: Wrong products recommended
**Solution:**
- This is Claude making intelligent choices based on interests
- Different interests may yield different results
- Fallback system uses simple keyword matching
- Try with API key for best results

### Issue: API quota exceeded
**Solution:**
- Anthropic offers free tier with monthly limits
- Once limit is hit, fallback system activates
- Upgrade plan at console.anthropic.com if needed

## Advanced Features (Future)

These features can be added to enhance recommendations:

1. **User Interaction Tracking**
   - Track which products users click
   - Improve recommendations based on behavior
   
2. **Product Detail Page Recommendations**
   - Show "More Like This" on product detail
   - Suggest complementary products
   
3. **Search-Based Recommendations**
   - Recommend similar products in search results
   - Personalized search rankings
   
4. **Seasonal Recommendations**
   - Different recommendations for seasons
   - Holiday-specific suggestions
   
5. **Price-Based Filtering**
   - Filter recommendations by price range
   - Show budget-friendly alternatives

## API Costs

**Free Tier:**
- 50,000 tokens/month
- Approximately 8,000+ recommendations per month
- More than enough for personal use

**Pricing:**
- $0.003 per 1K input tokens
- $0.015 per 1K output tokens
- Check console.anthropic.com for current pricing

## Privacy & Security

✅ **Local Storage Only** - API keys stored in browser localStorage  
✅ **No Server Transmission** - Keys never sent to our servers  
✅ **User Control** - Easy to add/remove keys anytime  
✅ **API Key Format** - Only accepts valid Anthropic keys (`sk-*`)  

## Support

For issues with:
- **Claude API**: Visit https://console.anthropic.com/docs
- **This App**: Check src/utils/aiRecommendationEngine.js
- **Product Catalog**: Edit src/utils/aiRecommendationEngine.js (products array)

## Next Steps

1. ✅ Get API key from console.anthropic.com
2. ✅ Add key in Settings page
3. ✅ Select interests during onboarding
4. ✅ View personalized recommendations on HomePage
5. ✅ Test clicking products to verify flow

---

**Last Updated:** November 24, 2025  
**System Version:** 1.0  
**AI Model:** Claude 3.5 Sonnet
