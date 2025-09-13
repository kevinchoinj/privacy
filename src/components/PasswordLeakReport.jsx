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
    return data.length > 4 ? data.substring(0, 3) + '••••••••' : '••••••••'
  }

  const getPreviewData = () => {
    const leakNames = Object.keys(data)
    const totalLeaks = leakNames.length
    const totalPasswords = leakNames.reduce((total, leakName) => {
      return total + (data[leakName].Data?.length || 0)
    }, 0)

    // Show preview of first 3 leaks with limited data
    const previewLeaks = leakNames.slice(0, 3).map(leakName => ({
      name: leakName,
      description: data[leakName].Description?.substring(0, 120) + '...',
      count: data[leakName].Data?.length || 0,
      sampleData: data[leakName].Data?.slice(0, 2) || [] // Show max 2 entries
    }))

    return { totalLeaks, totalPasswords, previewLeaks }
  }

  const getFullData = () => {
    return Object.keys(data).map(leakName => ({
      name: leakName,
      description: data[leakName].Description,
      data: data[leakName].Data || []
    }))
  }

  const preview = getPreviewData()
  const fullData = getFullData()

  return (
    <div className="password-leak-report">
      <div className="report-header">
        <h2>🚨 Password Leak Analysis</h2>
        <div className="threat-summary">
          <p>Your email <strong>{email}</strong> was found in <strong>{preview.totalLeaks}</strong> data breaches with <strong>{preview.totalPasswords}</strong> exposed passwords</p>
        </div>
      </div>

      {!isSubscribed ? (
        <div className="preview-section">
          <div className="leaks-grid" ref={previewGridRef}>
            {preview.previewLeaks.map((leak, index) => (
              <div key={index} className="leak-card">
                <div className="leak-header">
                  <h4>{leak.name}</h4>
                </div>
                <p className="leak-description">{leak.description}</p>
                
                <div className="sample-data-compact">
                  <h5>Sample Exposed Data:</h5>
                  {leak.sampleData.map((item, itemIndex) => (
                    <div key={itemIndex} className="data-row-compact">
                      <span>Email: {maskSensitiveData(item.Email, false)}</span>
                      <span>Password: {maskSensitiveData(item.Password, false)}</span>
                      {item['Leak Site'] && (
                        <span>Site: {maskSensitiveData(item['Leak Site'], false)}</span>
                      )}
                    </div>
                  ))}
                  {leak.count > 2 && (
                    <div className="more-entries">+{leak.count - 2} more entries hidden</div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {preview.totalLeaks > 3 && (
            <div className="preview-footer">
              <p>+ {preview.totalLeaks - 3} more breaches hidden • Subscribe to see full details</p>
            </div>
          )}
        </div>
      ) : (
        <div className="full-section">
          <div className="leaks-grid" ref={fullGridRef}>
            {fullData.map((leak, index) => (
              <div key={index} className="leak-card">
                <div className="leak-header">
                  <h4>{leak.name}</h4>
                </div>
                <p className="leak-description">{leak.description?.substring(0, 120)}...</p>
                
                <div className="exposed-data-compact">
                  <h5>Exposed Data:</h5>
                  <div className="data-table-compact">
                    {leak.data.slice(0, 5).map((item, itemIndex) => (
                      <div key={itemIndex} className="data-row-compact">
                        <span>Email: {maskSensitiveData(item.Email, true)}</span>
                        {item.Password && <span>Password: {maskSensitiveData(item.Password, true)}</span>}
                        {item['Password(SHA1)'] && <span>Hash: {maskSensitiveData(item['Password(SHA1)'], true)}</span>}
                        {item.Username && <span>Username: {maskSensitiveData(item.Username, true)}</span>}
                        {item['Leak Site'] && <span>Site: {maskSensitiveData(item['Leak Site'], true)}</span>}
                      </div>
                    ))}
                    {leak.data.length > 5 && (
                      <div className="show-more">
                        <button className="show-more-btn">Show all {leak.data.length} entries</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default PasswordLeakReport
