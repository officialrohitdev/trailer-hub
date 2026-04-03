import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] px-10 2xl:px-20 py-10">
      <div className="text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} TrailerHub. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
