import React, { useState, useEffect } from 'react'
import '../styles/SettingsPage.css'

function SettingsPage({ onBack }) {
  const [apiKey, setApiKey] = useState('')
  const [savedMessage, setSavedMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Load saved API key on component mount
    const savedKey = localStorage.getItem('anthropic_api_key')
    if (savedKey) {
      setApiKey(savedKey)
    }
  }, [])

  const handleSaveApiKey = () => {
    if (!apiKey.trim()) {
      setSavedMessage('Please enter an API key')
      return
    }

    setIsLoading(true)
    // Validate API key format (Claude API keys start with sk-)
    if (!apiKey.startsWith('sk-')) {
      setSavedMessage('Invalid API key format. Anthropic keys start with "sk-"')
      setIsLoading(false)
      return
    }

    // Save to localStorage
    localStorage.setItem('anthropic_api_key', apiKey)
    setSavedMessage('API key saved successfully! ✓')
    setIsLoading(false)

    // Clear message after 3 seconds
    setTimeout(() => setSavedMessage(''), 3000)
  }

  const handleClearApiKey = () => {
    if (confirm('Are you sure you want to remove the saved API key?')) {
      localStorage.removeItem('anthropic_api_key')
      setApiKey('')
      setSavedMessage('API key removed')
      setTimeout(() => setSavedMessage(''), 2000)
    }
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <button className="back-button" onClick={onBack}>
          ← Back
        </button>
        <h1>Settings</h1>
      </div>

      <div className="settings-container">
        <div className="settings-section">
          <h2>AI Recommendations</h2>
          <p className="settings-description">
            To enable smart AI-powered product recommendations, add your Anthropic API key below.
          </p>

          <div className="api-key-section">
            <div className="form-group">
              <label htmlFor="apiKey">Anthropic API Key</label>
              <input
                type="password"
                id="apiKey"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-ant-..."
                className="api-key-input"
              />
              <small className="help-text">
                Get your free API key from <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer">console.anthropic.com</a>
              </small>
            </div>

            <div className="button-group">
              <button 
                className="save-button"
                onClick={handleSaveApiKey}
                disabled={isLoading}
              >
                {isLoading ? 'Saving...' : 'Save API Key'}
              </button>
              {apiKey && (
                <button 
                  className="clear-button"
                  onClick={handleClearApiKey}
                >
                  Remove Key
                </button>
              )}
            </div>

            {savedMessage && (
              <div className={`status-message ${savedMessage.includes('successfully') ? 'success' : 'error'}`}>
                {savedMessage}
              </div>
            )}
          </div>
        </div>

        <div className="settings-section">
          <h2>About AI Recommendations</h2>
          <ul className="info-list">
            <li><strong>What is it?</strong> Uses Claude AI to intelligently recommend products based on your interests</li>
            <li><strong>How it works:</strong> Claude analyzes your interests and our product catalog to suggest the best matches</li>
            <li><strong>Privacy:</strong> Your API key is stored locally in your browser and never sent to our servers</li>
            <li><strong>Free tier:</strong> Anthropic offers a free API tier with monthly usage limits</li>
            <li><strong>No key?</strong> The app uses a smart fallback system to still recommend products without an API key</li>
          </ul>
        </div>

        <div className="settings-section info-box">
          <h3>🔑 How to Get an API Key</h3>
          <ol className="steps">
            <li>Visit <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer">console.anthropic.com</a></li>
            <li>Sign up for a free account or log in</li>
            <li>Navigate to "API Keys" in your account settings</li>
            <li>Click "Create Key" and copy your new API key</li>
            <li>Paste it above and click "Save API Key"</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
