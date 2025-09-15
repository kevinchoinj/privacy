import { useEffect, useRef } from 'react'
import './SocialMediaReport.css'

const SocialMediaReport = ({ data, isSubscribed, email }) => {
  const previewGridRef = useRef(null)
  const fullGridRef = useRef(null)

  useEffect(() => {
    const resizeGridItems = (grid) => {
      if (!grid) return
      
      const items = grid.querySelectorAll('.platform-card')
      items.forEach(item => {
        item.style.gridRowEnd = 'auto'
        const rowHeight = parseInt(window.getComputedStyle(grid).getPropertyValue('grid-auto-rows')) || 1
        const rowGap = parseInt(window.getComputedStyle(grid).getPropertyValue('grid-row-gap')) || 24
        const rowSpan = Math.ceil((item.getBoundingClientRect().height + rowGap) / (rowHeight + rowGap))
        item.style.gridRowEnd = `span ${rowSpan}`
      })
    }

    const handleResize = () => {
      resizeGridItems(previewGridRef.current)
      resizeGridItems(fullGridRef.current)
    }

    // Initial resize and setup observer
    setTimeout(handleResize, 100)
    window.addEventListener('resize', handleResize)
    
    // Cleanup
    return () => window.removeEventListener('resize', handleResize)
  }, [data, isSubscribed])

  if (!data) return null

  const isImageUrl = (url) => {
    if (typeof url !== 'string') return false
    
    // Check if it's a valid URL
    try {
      new URL(url)
    } catch {
      return false
    }
    
    // Check for image file extensions
    const imageExtensions = /\.(jpg|jpeg|png|gif|bmp|svg|webp)(\?.*)?$/i
    if (imageExtensions.test(url)) return true
    
    // Check for common image hosting domains or patterns
    const imagePatterns = [
      /gravatar\.com/i,
      /profile.*image/i,
      /avatar/i,
      /photo/i,
      /picture/i,
      /image/i,
      /static.*\.fitbit\.com.*profile/i,
      /googleusercontent\.com/i,
      /lh\d+\.googleusercontent\.com/i,
      /di2ponv0v5otw\.cloudfront\.net/i // Poshmark images
    ]
    
    return imagePatterns.some(pattern => pattern.test(url))
  }

  const renderValue = (value) => {
    if (value === null || value === undefined) {
      return 'null'
    }
    
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return '[]'
      }
      // Handle array of strings
      if (typeof value[0] === 'string') {
        return value.join(', ')
      }
      // Handle array of objects - show count
      return `${value.length} items`
    }
    
    if (typeof value === 'object') {
      if (Object.keys(value).length === 0) {
        return '{}'
      }
      // For objects, show a summary or convert to string
      return JSON.stringify(value)
    }
    
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No'
    }
    
    // Check if it's an image URL
    if (typeof value === 'string' && isImageUrl(value)) {
      return (
        <div className="image-value">
          <img 
            src={value} 
            alt="Profile" 
            style={{
              maxWidth: '100px',
              maxHeight: '100px',
              borderRadius: '8px',
              objectFit: 'cover',
              display: 'block',
              marginTop: '4px'
            }}
            onError={(e) => {
              // Fallback to text if image fails to load
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'block'
            }}
          />
          <span style={{display: 'none', fontSize: '12px', color: '#666'}}>
            {value}
          </span>
        </div>
      )
    }
    
    return String(value)
  }

  const maskSensitiveData = (data, shouldMask) => {
    if (!shouldMask) return data
    
    // If data is a React element (like our image), don't mask it - just return the original
    if (typeof data === 'object' && data !== null && data.type) {
      return data
    }
    
    if (!data || data === 'null' || data === 'undefined') return '••••••••'
    const stringData = String(data)
    return stringData.length > 4 ? stringData.substring(0, 4) + '••••••••' : '••••••••'
  }

  const renderCheckerCard = (foundSites, isPreview = false) => {
    const sitesToShow = isPreview ? foundSites.slice(0, 12) : foundSites
    const hiddenCount = foundSites.length - sitesToShow.length

    return (
      <div className="platform-card checker-card">
        <div className="platform-header">
          <h3>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: '8px', verticalAlign: 'middle'}}>
              <path d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"/>
            </svg>
            Account Discovery
          </h3>
        </div>
        <div className="checker-content">
          <p className="checker-description">
            Active accounts detected on these platforms:
          </p>
          <div className="sites-grid">
            {sitesToShow.map((site, index) => (
              <div key={index} className="site-item">
                <span className="site-name">
                  {site.replace('.com', '').replace('www.', '').replace('.net', '').replace('.org', '')}
                </span>
              </div>
            ))}
            {hiddenCount > 0 && (
              <div className="site-item more-indicator">
                <span className="site-name">
                  +{hiddenCount} more
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  const getPreviewData = () => {
    const checker = data.checker || {}
    const foundSites = Object.keys(checker).filter(site => checker[site])
    const totalSites = foundSites.length

    // Get detailed data for first 3 platforms
    const platformKeys = Object.keys(data).filter(key => key !== 'checker')
    const previewPlatforms = platformKeys.slice(0, 3)

    return { totalSites, foundSites: foundSites.slice(0, 5), previewPlatforms }
  }

  const getFullData = () => {
    const checker = data.checker || {}
    const foundSites = Object.keys(checker).filter(site => checker[site])
    const platformKeys = Object.keys(data).filter(key => key !== 'checker')
    
    return { foundSites, platformData: platformKeys }
  }

  const preview = getPreviewData()
  const fullData = getFullData()

  const renderPlatformData = (platformName, platformData, isPreview = false) => {
    // Handle null or undefined data
    if (!platformData) return null
    
    // Convert single objects to arrays for consistent processing
    if (!Array.isArray(platformData)) {
      if (typeof platformData === 'object') {
        platformData = [platformData]
      } else {
        // Handle primitive values or strings
        return (
          <div key={platformName} className="platform-card">
            <div className="platform-header">
              <h5>{platformName.charAt(0).toUpperCase() + platformName.slice(1)}</h5>
            </div>
            <div className="platform-item-compact">
              <span>
                <strong>Value:</strong> {maskSensitiveData(renderValue(platformData), !isSubscribed)}
              </span>
            </div>
          </div>
        )
      }
    }

    if (platformData.length === 0) return null

    // Handle arrays of strings (like hibp data)
    if (typeof platformData[0] === 'string') {
      return (
        <div key={platformName} className="platform-card">
          <div className="platform-header">
            <h5>{platformName.charAt(0).toUpperCase() + platformName.slice(1)}</h5>
          </div>
          <div className="platform-item-compact">
            <span>
              <strong>Items:</strong> {maskSensitiveData(
                isPreview && platformData.length > 3 
                  ? platformData.slice(0, 3).join(', ') + '...' 
                  : platformData.join(', '), 
                !isSubscribed
              )}
            </span>
          </div>
          {isPreview && platformData.length > 3 && (
            <p className="more-data">+ {platformData.length - 3} more items hidden</p>
          )}
        </div>
      )
    }

    // Handle arrays of objects (existing logic)
    const displayData = isPreview ? platformData.slice(0, 1) : platformData.slice(0, 3)

    return (
      <div key={platformName} className="platform-card">
        <div className="platform-header">
          <h5>{platformName.charAt(0).toUpperCase() + platformName.slice(1)}</h5>
        </div>
        {displayData.map((item, index) => (
          <div key={index} className="platform-item-compact">
            {Object.entries(item).slice(0, 4).map(([key, value]) => (
              <span key={key}>
                <strong>{key}:</strong> {maskSensitiveData(
                  renderValue(value), 
                  !isSubscribed
                )}
              </span>
            ))}
          </div>
        ))}
        {isPreview && platformData.length > 1 && (
          <p className="more-data">+ {platformData.length - 1} more profiles hidden</p>
        )}
        {!isPreview && platformData.length > 3 && (
          <div className="show-more">
            <button className="show-more-btn">Show all {platformData.length} profiles</button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="social-media-report">
      <div className="report-header">
        <h2>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: '8px', verticalAlign: 'middle'}}>
            <path d="M12,2L13.09,8.26L19,7L14.74,12.74L21,14L14.74,15.26L19,21L13.09,19.74L12,26L10.91,19.74L5,21L9.26,15.26L3,14L9.26,12.74L5,7L10.91,8.26L12,2Z"/>
          </svg>
          EXPOSED SOCIAL PROFILES
        </h2>
        <div className="threat-summary">
          <p>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: '4px', verticalAlign: 'middle'}}>
              <path d="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16"/>
            </svg>
            DANGER: Your email <strong>{email}</strong> is EXPOSED across <strong>{preview.totalSites}</strong> social media platforms - Stalkers and identity thieves are harvesting this data
          </p>
        </div>
      </div>

      {!isSubscribed ? (
        <div className="preview-section">
          <div className="sites-found">
            <h4>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: '4px', verticalAlign: 'middle'}}>
                <path d="M12,2L13.09,8.26L19,7L14.74,12.74L21,14L14.74,15.26L19,21L13.09,19.74L12,26L10.91,19.74L5,21L9.26,15.26L3,14L9.26,12.74L5,7L10.91,8.26L12,2Z"/>
              </svg>
              COMPROMISED PLATFORMS: {preview.totalSites} accounts actively being monitored by data brokers
            </h4>
          </div>
          
          <div className="platforms-grid" ref={previewGridRef}>
            {preview.foundSites.length > 0 && renderCheckerCard(preview.foundSites, true)}
            {preview.previewPlatforms.map(platform => 
              renderPlatformData(platform, data[platform], true)
            )}
          </div>
          
          {preview.totalSites > 3 && (
            <div className="preview-footer">
              <p>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: '4px', verticalAlign: 'middle'}}>
                  <path d="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16"/>
                </svg>
                CRITICAL: {preview.totalSites - 3} more platforms are EXPOSING your data to criminals and stalkers
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="full-section">
          
          <div className="platforms-grid" ref={fullGridRef}>
            {fullData.foundSites.length > 0 && renderCheckerCard(fullData.foundSites, false)}
            {fullData.platformData.map(platform => 
              renderPlatformData(platform, data[platform], false)
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default SocialMediaReport
