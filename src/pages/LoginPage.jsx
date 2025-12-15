import React, { useState } from 'react'
import '../styles/LoginPage.css'

function LoginPage({ onNext }) {
  const [email, setEmail] = useState('')

  const handleEmailLogin = () => {
    console.log('Login with email:', email)
    onNext()
  }

  return (
    <div className="login-container">
      
      <div className="header-section">
        <img 
          src="/Assets/OIP-removebg-preview.png" 
          alt="Mall of Sousse" 
          className="mall-image"
        />
        <img 
          src="/Assets/Group 97.svg" 
          alt="Decorative Elements" 
          className="decorative-svg"
        />
        <img 
          src="/Assets/Group 97.svg" 
          alt="Decorative Elements Right" 
          className="decorative-svg decorative-svg-right"
        />
      </div>

      

      {/* Main Content */}
      <div className="content-section">
        <h2 className="welcome-title">We're thrilled to<br/>have you here!</h2>
        <p className="welcome-subtitle">Log in the way you prefer and enjoy<br/>your experience at the mall</p>

        {/* Email Login Button */}
        <button className="btn btn-email" onClick={handleEmailLogin}>
          <span className="btn-text">Log in with your email</span>
        </button>

        {/* Google Login Button */}
        <button className="btn btn-google" onClick={onNext}>
          <span className="btn-text">Log in with Google</span>
        </button>

        {/* Facebook Login Button */}
        <button className="btn btn-facebook" onClick={onNext}>
          <span className="btn-text">Log in with Facebook</span>
        </button>
      </div>
    </div>
  )
}

export default LoginPage
