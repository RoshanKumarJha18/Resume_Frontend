import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'
import Contact from './components/section2/Contact'
import Builder from './components/section1/Builder'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="bg-[#00020f]">
            <Section1 />
            <Section2 />
            <Contact />
          </div>
        } />
        <Route path="/builder" element={<Builder />} />
      </Routes>
    </Router>
  )
}

export default App