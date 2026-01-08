import { useState } from 'react'
import Landing_page from './Pages/Landing_page.jsx' // Adjust path if needed
import Hero_Page from './Pages/Hero_Page.jsx'       // Adjust path if needed

import './App.css' // Import the CSS we just made

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0, backgroundColor: '#111' }}>
        <Hero_Page />
      </div>

      <Landing_page 
        isOpen={isOpen} 
        onEnter={() => setIsOpen(true)} 
      />

    </>
  )
}

export default App