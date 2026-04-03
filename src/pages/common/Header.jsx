import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 2xl:px-20 py-4 transition-all duration-300 ${scrolled ? 'bg-[#0f0f0f]/95 backdrop-blur-md shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
    >
      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-8">
        <Link to="/home">
          <img src={logo} alt="Trailer Hub" className="w-36" />
        </Link>
      </div>

      {/* Right: Search + Profile */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="flex items-center">
          {searchOpen && (
            <input
              type="text"
              placeholder="Search trailers..."
              autoFocus
              className="bg-black/70 border border-slate-700 text-white text-sm px-3 h-9 rounded-l-md outline-none focus:border-primary transition w-48"
            />
          )}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className={`flex items-center justify-center w-9 h-9 text-slate-100 hover:text-primary transition ${searchOpen ? 'bg-black/70 border border-l-0 border-slate-700 rounded-r-md' : ''
              }`}
          >
            <span className="material-icons text-xl">search</span>
          </button>
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-9 h-9 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center cursor-pointer hover:bg-primary/30 transition"
          >
            <span className="material-icons text-primary text-xl">person</span>
          </button>

          {profileOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
              <div className="absolute right-0 mt-2 w-44 bg-[#1a1b21] border border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-700">
                  <p className="text-white text-sm font-medium">User</p>
                  <p className="text-slate-400 text-xs mt-0.5">user@example.com</p>
                </div>
                <Link
                  to="/login"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition"
                >
                  <span className="material-icons text-lg">logout</span>
                  Logout
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
