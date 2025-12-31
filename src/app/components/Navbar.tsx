import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="flex gap-4 p-4 bg-gray-50">
        <Link 
          href="/" 
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
        >
          Home
        </Link>
        <Link 
          href="/about"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
        >
          About me
        </Link>
        <Link 
          href="/contact"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
        >
          Contact us
        </Link>
    </nav>
  )
}

export default Navbar
