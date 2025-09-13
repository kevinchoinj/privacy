import { useState } from 'react'
import './App.css'
import PrivacyDashboard from './components/PrivacyDashboard'

function App() {
  const [devMode, setDevMode] = useState(false)

  return (
    <div className="app">
      {/* Dev Toggle - Only show in development */}
      <div className="dev-toggle">
        <label>
          <input 
            type="checkbox" 
            checked={devMode} 
            onChange={(e) => setDevMode(e.target.checked)}
          />
          <span className="toggle-text">
            🔧 Dev Mode: {devMode ? 'Premium View' : 'Basic View'}
          </span>
        </label>
      </div>
      
      <PrivacyDashboard devSubscriptionOverride={devMode} />
    </div>
  )
}

export default App
