import { useState, useEffect } from 'react'
import PasswordLeakReport from './PasswordLeakReport'
import SocialMediaReport from './SocialMediaReport'
import SubscriptionBanner from './SubscriptionBanner'
import './PrivacyDashboard.css'

const PrivacyDashboard = ({ devSubscriptionOverride = null }) => {
  const [email] = useState('user@example.com') // Mock user email
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [passwordLeaks, setPasswordLeaks] = useState(null)
  const [socialMediaData, setSocialMediaData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [scanComplete, setScanComplete] = useState(false)

  // Use dev override if provided, otherwise use component state
  const effectiveSubscriptionStatus = devSubscriptionOverride !== null ? devSubscriptionOverride : isSubscribed

  useEffect(() => {
    // Auto-scan on component mount
    const performPrivacyScan = async () => {
      setLoading(true)
      setScanComplete(false)
      
      try {
        // Simulate scanning delay for dramatic effect
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Fetch mock data
        const passwordData = await fetchPasswordLeaks()
        const socialData = await fetchSocialMediaData()
        
        setPasswordLeaks(passwordData)
        setSocialMediaData(socialData)
        setScanComplete(true)
      } catch (error) {
        console.error('Error fetching privacy data:', error)
      } finally {
        setLoading(false)
      }
    }

    performPrivacyScan()
  }, [])

  const fetchPasswordLeaks = async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Return mock data directly - simulating finding threats for the user
    return {
      "2844": {
        "Data": [
          {
            "Email": "user@example.com",
            "Leak Site": "DataBreachSite.com",
            "Password": "password123"
          }
        ],
        "Description": "In February 2018, a huge collection of almost 3,000 expected data leaks was discovered on the Internet. Each file contained an email address and text passwords."
      },
      "AntiPublic": {
        "Data": [
          {
            "Email": "user@example.com",
            "Password": "mypassword"
          },
          {
            "Email": "user@example.com",
            "Password": "secretword"
          }
        ],
        "Description": "In December 2016, a huge leak appeared in the public domain containing 458 million unique posts and passwords to them."
      },
      "SocialNetwork2019": {
        "Data": [
          {
            "Email": "user@example.com",
            "Username": "userhandle",
            "Password": "oldpassword"
          }
        ],
        "Description": "A 2019 breach of a popular social networking site exposed millions of user credentials."
      }
    }
  }

  const fetchSocialMediaData = async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // Return mock social media data
    return {
      "checker": {
        "facebook.com": true,
        "twitter.com": true,
        "instagram.com": true,
        "linkedin.com": true,
        "tiktok.com": true,
        "snapchat.com": true,
        "reddit.com": true
      },
      "twitter": [
        {
          "Phone": "+...88",
          "Username": "user_handle"
        }
      ],
      "facebook": [
        {
          "Username": "john.doe",
          "Full Name": "John Doe",
          "Profile Image": "https://example.com/profile.jpg",
          "Profile Link": "https://facebook.com/john.doe"
        }
      ],
      "instagram": [
        {
          "Username": "johndoe_official",
          "Full Name": "John Doe",
          "Followers": "1.2K",
          "Following": "345"
        }
      ]
    }
  }

  return (
    <div className="privacy-dashboard">
      <header className="dashboard-header">
        <h1>🔒 Privacy Guardian</h1>
        <p>Comprehensive privacy threat detection and monitoring</p>
      </header>

      {loading ? (
        <div className="scanning-section">
          <div className="scanning-animation">
            <div className="scanner-icon">🛡️</div>
            <h2>Scanning for Privacy Threats...</h2>
            <p>Checking password breaches, social media exposure, and data leaks</p>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
            <div className="scanning-details">
              <div className="scan-item">✓ Checking password leak databases...</div>
              <div className="scan-item">✓ Analyzing social media footprint...</div>
              <div className="scan-item">⏳ Generating threat report...</div>
            </div>
          </div>
        </div>
      ) : scanComplete && (
        <div className="threat-detected">
          <div className="alert-banner">
            <h2>⚠️ PRIVACY THREATS DETECTED</h2>
            <p>We found serious privacy and security risks associated with your digital footprint</p>
          </div>
        </div>
      )}

      {!effectiveSubscriptionStatus && (passwordLeaks || socialMediaData) && (
        <SubscriptionBanner onSubscribe={() => setIsSubscribed(true)} />
      )}

      <div className="reports-section">
        {passwordLeaks && (
          <PasswordLeakReport 
            data={passwordLeaks} 
            isSubscribed={effectiveSubscriptionStatus}
            email={email}
          />
        )}
        
        {socialMediaData && (
          <SocialMediaReport 
            data={socialMediaData} 
            isSubscribed={effectiveSubscriptionStatus}
            email={email}
          />
        )}
      </div>
    </div>
  )
}

export default PrivacyDashboard
