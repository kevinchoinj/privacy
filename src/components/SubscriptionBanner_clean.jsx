import './SubscriptionBanner.css'

const SubscriptionBanner = ({ onSubscribe }) => {
  return (
    <div className="subscription-banner">
      <div className="banner-content">
        <div className="banner-icon">🚨</div>
        <div className="banner-text">
          <h3>⚠️ STOP THE DATA THEFT IMMEDIATELY</h3>
          <p>Hackers are ACTIVELY using your stolen information. Every second you wait, more damage is done to your identity and finances!</p>
        </div>
        <div className="banner-action">
          <button onClick={onSubscribe} className="subscribe-button">
            🛡️ PROTECT ME NOW
          </button>
          <span className="price">$9.99/month</span>
        </div>
      </div>
      <div className="banner-features">
        <div className="feature">
          <span className="feature-icon">🚨</span>
          <span>See ALL stolen passwords</span>
        </div>
        <div className="feature">
          <span className="feature-icon">🚨</span>
          <span>Track active data sales</span>
        </div>
        <div className="feature">
          <span className="feature-icon">🚨</span>
          <span>Monitor criminal networks</span>
        </div>
        <div className="feature">
          <span className="feature-icon">🚨</span>
          <span>Block identity theft</span>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionBanner
