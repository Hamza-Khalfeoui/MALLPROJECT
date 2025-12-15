import React, { useState } from 'react'
import '../styles/ProfilePage.css'

function ProfilePage({ onBack, onLogout, onSettings }) {
  const [isEditingProfile] = useState(false)

  return (
    <div className="profile-page">
      {/* Header */}
      <div className="profile-header">
        <button className="profile-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="profile-title">Profile</h1>
        <div className="profile-header-spacer"></div>
      </div>

      {/* Content */}
      <div className="profile-content">
        {/* Profile Picture Section */}
        <div className="profile-picture-section">
          <div className="profile-picture-container">
            <img src="/Assets/IMG_9224.jpg" alt="Profile" className="profile-picture" />
            <button className="profile-edit-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <div className="profile-menu">
          {/* Edit Profile */}
          <button className="profile-menu-item">
            <div className="menu-item-left">
              <div className="menu-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                  <path d="M20 21H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2z"/>
                  <path d="M16 11a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/>
                </svg>
              </div>
              <span className="menu-label">Edit Profile</span>
            </div>
            <svg className="menu-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2">
              <path d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          {/* Notification */}
          <button className="profile-menu-item">
            <div className="menu-item-left">
              <div className="menu-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </div>
              <span className="menu-label">Notification</span>
            </div>
            <svg className="menu-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2">
              <path d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          {/* Shipping Address */}
          <button className="profile-menu-item">
            <div className="menu-item-left">
              <div className="menu-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                  <circle cx="12" cy="12" r="1"/>
                  <path d="M12 1v6M1 12h6M23 12h-6M12 17v6M5.64 5.64l4.24 4.24M18.36 5.64l-4.24 4.24M18.36 18.36l-4.24-4.24M5.64 18.36l4.24-4.24"/>
                </svg>
              </div>
              <span className="menu-label">Shipping Address</span>
            </div>
            <svg className="menu-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2">
              <path d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          {/* XP Level */}
          <button className="profile-menu-item">
            <div className="menu-item-left">
              <div className="menu-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <span className="menu-label">XP Level</span>
            </div>
            <svg className="menu-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2">
              <path d="M9 5l7 7-7 7"/>
            </svg>
          </button>
          {/* Settings */}
          <button className="profile-menu-item" onClick={onSettings}>
            <div className="menu-item-left">
              <div className="menu-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24"/>
                </svg>
              </div>
              <span className="menu-label">Settings</span>
            </div>
            <svg className="menu-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2">
              <path d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        {/* Sign Out Button */}
        <div className="profile-button-container">
          <button className="sign-out-btn" onClick={onLogout}>
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
