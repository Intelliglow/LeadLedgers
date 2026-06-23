import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import logo from './assets/favicon.jpg'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-maroon-dark text-gray-100">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <footer className="bg-gradient-to-br from-[#1a0000] via-[#2a0000] to-[#3b0000] text-gray-100 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <img src={logo} alt="Lead Ledgers Logo" className="w-8 h-8 rounded-lg object-cover" />
                  <span className="text-xl font-bold">Lead Ledgers</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Expert accounting and management solutions for businesses of all sizes.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li><a href="/" className="text-gray-300 hover:text-white transition-colors text-sm">Home</a></li>
                  <li><a href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">Services</a></li>
                  <li><a href="/about" className="text-gray-300 hover:text-white transition-colors text-sm">About</a></li>
                  <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">Contact</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Contact</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>info@leadledgers.com</li>
                  <li>0117221747 / 0777226444</li>
                  <li>301/2, Mihidu Mawatha, Makola North,</li>
                  <li>Makola, Sri Lanka</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-maroon-dark pt-8 text-center">
              <p className="text-gray-400 text-sm mb-2">
                &copy; 2026 Lead Ledgers. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs">
                Developed by <a href="https://ispl.lk" target="_blank" rel="noopener noreferrer" className="text-maroon hover:text-maroon-light transition-colors">Intelliglow Solutions</a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
