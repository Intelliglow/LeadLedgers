import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/favicon.jpg'

export default function Navigation() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="bg-[#1a0000]/80 backdrop-blur-lg border-b border-maroon-dark sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Lead Ledgers Logo" className="w-8 h-8 rounded-lg object-cover" />
            <span className="text-xl font-bold bg-gradient-to-r from-[#b30000] to-[#ff4d4d] bg-clip-text text-transparent">
              Lead Ledgers
            </span>
          </Link>
          <ul className="flex space-x-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? 'bg-maroon/20 text-maroon'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-maroon/10'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
