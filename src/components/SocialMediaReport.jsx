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

  const maskSensitiveData = (data, isSubscribed) => {
    if (isSubscribed) return data
    if (!data) return '••••••••'
    return data.length > 4 ? data.substring(0, 3) + '••••••••' : '••••••••'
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
    if (!Array.isArray(platformData) || platformData.length === 0) return null

    const displayData = isPreview ? platformData.slice(0, 1) : platformData.slice(0, 3)

    return (
      <div className="platform-card">
        <div className="platform-header">
          <h5>{platformName.charAt(0).toUpperCase() + platformName.slice(1)}</h5>
        </div>
        {displayData.map((item, index) => (
          <div key={index} className="platform-item-compact">
            {Object.entries(item).slice(0, 4).map(([key, value]) => (
              <span key={key}>
                <strong>{key}:</strong> {maskSensitiveData(value, !isPreview)}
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
        <h2>🔍 Social Media Footprint</h2>
        <div className="threat-summary">
          <p>Your email <strong>{email}</strong> is linked to <strong>{preview.totalSites}</strong> social media platforms</p>
        </div>
      </div>

      {!isSubscribed ? (
        <div className="preview-section">
          <div className="sites-found">
            <h4>Platforms Found: {preview.totalSites} connected accounts</h4>
          </div>
          
          <div className="platforms-grid" ref={previewGridRef}>
            {preview.previewPlatforms.map(platform => (
              renderPlatformData(platform, data[platform], true)
            ))}
          </div>
          
          {preview.totalSites > 3 && (
            <div className="preview-footer">
              <p>Subscribe to see full profiles and {preview.totalSites - 3} more platforms</p>
            </div>
          )}
        </div>
      ) : (
        <div className="full-section">
          <div className="sites-found">
            <h4>All Platforms Found: {fullData.foundSites.length} connected accounts</h4>
          </div>
          
          <div className="platforms-grid" ref={fullGridRef}>
            {fullData.platformData.map(platform => (
              renderPlatformData(platform, data[platform], false)
            ))}
          </div>
          
          <div className="recommendations">
            <h4>🛡️ Privacy Recommendations:</h4>
            <ul>
              <li>Review privacy settings on all connected platforms</li>
              <li>Remove unused accounts to reduce your digital footprint</li>
              <li>Use different email addresses for different services</li>
              <li>Enable two-factor authentication where available</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default SocialMediaReport
