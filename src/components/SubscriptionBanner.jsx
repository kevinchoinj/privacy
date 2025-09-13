import './SubscriptionBanner.css'

const SubscriptionBanner = ({ onSubscribe }) => {
  return (
    <div className="subscription-banner">
      <div className="banner-content">
        <div className="banner-icon">🔐</div>
        <div className="banner-text">
          <h3>Unlock Complete Privacy Report</h3>
          <p>Get access to all exposed data, detailed breach information, and personalized security recommendations</p>
        </div>
        <div className="banner-action">
          <button onClick={onSubscribe} className="subscribe-button">
            Upgrade to Premium
          </button>
          <span className="price">$9.99/month</span>
        </div>
      </div>
      <div className="banner-features">
        <div className="feature">
          <span className="feature-icon">✅</span>
          <span>Complete breach history</span>
        </div>
        <div className="feature">
          <span className="feature-icon">✅</span>
          <span>All exposed passwords</span>
        </div>
        <div className="feature">
          <span className="feature-icon">✅</span>
          <span>Social media deep scan</span>
        </div>
        <div className="feature">
          <span className="feature-icon">✅</span>
          <span>Real-time monitoring</span>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionBanner
