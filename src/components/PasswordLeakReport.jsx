import { useEffect, useRef } from 'react'
import './PasswordLeakReport.css'

const PasswordLeakReport = ({ data, isSubscribed, email }) => {
  const previewGridRef = useRef(null)
  const fullGridRef = useRef(null)

  useEffect(() => {
    const resizeGridItems = (grid) => {
      if (!grid) return
      
      const items = grid.querySelectorAll('.leak-card')
      items.forEach(item => {
        item.style.gridRowEnd = 'auto'
        const rowHeight = parseInt(window.getComputedStyle(grid).getPropertyValue('grid-auto-rows')) || 1
        const rowGap = parseInt(window.getComputedStyle(grid).getPropertyValue('grid-row-gap')) || 16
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
    return data.length > 4 ? data.substring(0, 4) + '••••••••' : '••••••••'
  }

  const isSimpleLeakData = (leakData) => {
    if (!leakData || !Array.isArray(leakData) || leakData.length === 0) return false
    
    // Check if all entries have only simple fields
    return leakData.every(entry => {
      const keys = Object.keys(entry)
      // Allow only basic authentication fields
      const allowedFields = ['Email', 'Username', 'Password', 'Password(SHA1)', 'Password(MD5)', 'Password(MD5+Salt)', 'Salt']
      const hasOnlyAllowedFields = keys.every(key => allowedFields.includes(key))
      
      // Must have at least email or username, and ideally a password field
      const hasBasicAuth = keys.includes('Email') || keys.includes('Username')
      
      return hasOnlyAllowedFields && hasBasicAuth && keys.length <= 4
    })
  }

  const renderSimpleLeakTable = (simpleLeaks) => {
    if (simpleLeaks.length === 0) return null

    return (
      <div className="leak-table-container">
        <div className="leak-header">
          <h3>Authentication Leaks ({simpleLeaks.length} entries)</h3>
        </div>
        <table className="simple-leak-table">
          <thead>
            <tr>
              <th>Source</th>
              <th>Email/Username</th>
              <th>Password</th>
            </tr>
          </thead>
          <tbody>
            {simpleLeaks.map((leak, index) => (
              <tr key={`simple-leak-${index}`}>
                <td>{leak.source}</td>
                <td>{maskSensitiveData(leak.Email || leak.Username || 'N/A', isSubscribed)}</td>
                <td>{maskSensitiveData(leak.Password || leak['Password(SHA1)'] || leak['Password(MD5)'] || leak['Password(MD5+Salt)'] || 'N/A', isSubscribed)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  const getPreviewData = () => {
    const leakNames = Object.keys(data)
    const totalLeaks = leakNames.length
    const totalPasswords = leakNames.reduce((total, leakName) => {
      return total + (data[leakName].Data?.length || 0)
    }, 0)

    // Separate simple and complex leaks
    const simpleLeaks = []
    const complexLeaks = []

    leakNames.forEach(leakName => {
      const leakData = data[leakName].Data || []
      if (isSimpleLeakData(leakData)) {
        // Collect all entries from simple leaks with their source
        leakData.forEach(entry => {
          simpleLeaks.push({
            ...entry,
            source: leakName
          })
        })
      } else {
        complexLeaks.push({
          name: leakName,
          description: data[leakName].Description?.substring(0, 120) + '...',
          count: leakData.length,
          sampleData: leakData.slice(0, 2)
        })
      }
    })

    // For preview, limit simple leaks
    const previewSimpleLeaks = simpleLeaks.slice(0, 6)
    const previewComplexLeaks = complexLeaks.slice(0, 3)

    return { 
      totalLeaks, 
      totalPasswords, 
      simpleLeaks: previewSimpleLeaks,
      complexLeaks: previewComplexLeaks,
      totalSimpleLeaks: simpleLeaks.length,
      totalComplexLeaks: complexLeaks.length
    }
  }

  const getFullData = () => {
    const simpleLeaks = []
    const complexLeaks = []

    Object.keys(data).forEach(leakName => {
      const leakData = data[leakName].Data || []
      if (isSimpleLeakData(leakData)) {
        leakData.forEach(entry => {
          simpleLeaks.push({
            ...entry,
            source: leakName
          })
        })
      } else {
        complexLeaks.push({
          name: leakName,
          description: data[leakName].Description,
          data: leakData
        })
      }
    })

    return { simpleLeaks, complexLeaks }
  }

  const preview = getPreviewData()
  const fullData = getFullData()

  const renderComplexLeakCard = (leak, isPreview = false) => {
    // Render as complex card for data with additional fields
    const dataToShow = isPreview ? leak.sampleData : leak.data?.slice(0, 5) || []
    const headerText = isPreview ? "Sample Exposed Data:" : "Exposed Data:"

    return (
      <div key={leak.name} className="leak-card">
        <div className="leak-header">
          <h4>{leak.name}</h4>
          <span className="entry-count">{leak.data?.length || leak.count || 0} entries</span>
        </div>
        <p className="leak-description">{leak.description?.substring(0, 120)}...</p>
        
        <div className="exposed-data-compact">
          <h5>{headerText}</h5>
          <div className="data-table-compact">
            {dataToShow.map((item, itemIndex) => (
              <div key={itemIndex} className="data-row-compact">
                {Object.entries(item).map(([key, value]) => (
                  <span key={key}>
                    <strong>{key}:</strong> {maskSensitiveData(value, isSubscribed)}
                  </span>
                ))}
              </div>
            ))}
            {isPreview && leak.count > 2 && (
              <div className="more-entries">+{leak.count - 2} more entries hidden</div>
            )}
            {!isPreview && leak.data && leak.data.length > 5 && (
              <div className="show-more">
                <button className="show-more-btn">Show all {leak.data.length} entries</button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="password-leak-report">
      <div className="report-header">
        <h2>🚨 Password Leak Analysis</h2>
        <div className="threat-summary">
          <p>🚨 CRITICAL ALERT: Your email <strong>{email}</strong> was COMPROMISED in <strong>{preview.totalLeaks}</strong> data breaches with <strong>{preview.totalPasswords}</strong> passwords STOLEN and being sold to hackers</p>
        </div>
      </div>

      {!isSubscribed ? (
        <div className="preview-section">
          {/* Simple leaks table first */}
          {preview.simpleLeaks && preview.simpleLeaks.length > 0 && renderSimpleLeakTable(preview.simpleLeaks)}
          
          {/* Complex leaks as cards */}
          {preview.complexLeaks && preview.complexLeaks.length > 0 && (
            <div className="leaks-grid" ref={previewGridRef}>
              {preview.complexLeaks.map(leak => renderComplexLeakCard(leak, true))}
            </div>
          )}
          
          {(preview.totalComplexLeaks > 3 || preview.totalSimpleLeaks > 6) && (
            <div className="preview-footer">
              <p>⚠️ + {Math.max(0, (preview.totalComplexLeaks - 3) + Math.max(0, preview.totalSimpleLeaks - 6))} more ACTIVE BREACHES hidden • Hackers are using this data to steal from you RIGHT NOW</p>
            </div>
          )}
        </div>
      ) : (
        <div className="full-section">
          {/* Simple leaks table first */}
          {fullData.simpleLeaks && fullData.simpleLeaks.length > 0 && renderSimpleLeakTable(fullData.simpleLeaks)}
          
          {/* Complex leaks as cards */}
          {fullData.complexLeaks && fullData.complexLeaks.length > 0 && (
            <div className="leaks-grid" ref={fullGridRef}>
              {fullData.complexLeaks.map(leak => renderComplexLeakCard(leak, false))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default PasswordLeakReport
