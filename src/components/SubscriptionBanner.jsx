import './SubscriptionBanner.css'

const SubscriptionBanner = ({ onSubscribe }) => {
  return (
    <div className="subscription-banner">
      <div className="banner-content">
        <div className="banner-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2L13.09,8.26L19,7L14.74,12.74L21,14L14.74,15.26L19,21L13.09,19.74L12,26L10.91,19.74L5,21L9.26,15.26L3,14L9.26,12.74L5,7L10.91,8.26L12,2Z"/>
          </svg>
        </div>
        <div className="banner-text">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: '8px', verticalAlign: 'middle'}}>
              <path d="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16"/>
            </svg>
            STOP THE DATA THEFT IMMEDIATELY
          </h3>
          <p>Hackers are ACTIVELY using your stolen information. Every second you wait, more damage is done to your identity and finances!</p>
        </div>
        <div className="banner-action">
          <button onClick={onSubscribe} className="subscribe-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10.5V11.5C14.9,11.6 15,11.8 15,12V16C15,16.4 14.6,16.8 14.2,16.8H9.8C9.4,16.8 9,16.4 9,16V12C9,11.6 9.4,11.2 9.8,11.2H10V10.5C10,8.6 11.6,7 12,7M12,8.2C11.2,8.2 10.8,8.7 10.8,9.5V11.2H13.2V9.5C13.2,8.7 12.8,8.2 12,8.2Z"/>
            </svg>
            PROTECT ME NOW
          </button>
          <span className="price">$9.99/month</span>
        </div>
      </div>
      <div className="banner-features">
        <div className="feature">
          <span className="feature-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,2L13.09,8.26L19,7L14.74,12.74L21,14L14.74,15.26L19,21L13.09,19.74L12,26L10.91,19.74L5,21L9.26,15.26L3,14L9.26,12.74L5,7L10.91,8.26L12,2Z"/>
            </svg>
          </span>
          <span>See ALL stolen passwords</span>
        </div>
        <div className="feature">
          <span className="feature-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,2L13.09,8.26L19,7L14.74,12.74L21,14L14.74,15.26L19,21L13.09,19.74L12,26L10.91,19.74L5,21L9.26,15.26L3,14L9.26,12.74L5,7L10.91,8.26L12,2Z"/>
            </svg>
          </span>
          <span>Track active data sales</span>
        </div>
        <div className="feature">
          <span className="feature-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,2L13.09,8.26L19,7L14.74,12.74L21,14L14.74,15.26L19,21L13.09,19.74L12,26L10.91,19.74L5,21L9.26,15.26L3,14L9.26,12.74L5,7L10.91,8.26L12,2Z"/>
            </svg>
          </span>
          <span>Monitor criminal networks</span>
        </div>
        <div className="feature">
          <span className="feature-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,2L13.09,8.26L19,7L14.74,12.74L21,14L14.74,15.26L19,21L13.09,19.74L12,26L10.91,19.74L5,21L9.26,15.26L3,14L9.26,12.74L5,7L10.91,8.26L12,2Z"/>
            </svg>
          </span>
          <span>Block identity theft</span>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionBanner
