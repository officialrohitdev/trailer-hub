import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../../data/movies'

const Forgot = () => {
  const [bgIndex, setBgIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative min-h-screen flex items-center justify-center p-5 overflow-hidden">
      {/* Dynamic Background */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === bgIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}
      <div className="absolute inset-0 bg-black/95" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-[900px]">
        <h1 className="font-semibold text-white">
          Forgot Password
        </h1>

        <p className="text-slate-300 mt-2 text-xl 2xl:text-2xl">
          No worries! Enter your email and we'll send you a reset link.
        </p>

        {/* INPUTS */}
        <div className="mt-6 flex flex-col gap-2 w-full max-w-md">
          <input
            type="email"
            placeholder="Email address"
            className="auth-input px-3 rounded-lg text-white border border-slate-700 bg-white/5 backdrop-blur-sm outline-none focus:border-primary transition"
          />

          <button className="btn-primary w-full rounded-lg font-semibold transition">
            Send Reset Link
          </button>

          <div className="flex justify-center text-md text-slate-300 gap-1">
            <span>Remember your password?</span>
            <Link to="/login" className="text-primary hover:text-white transition">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Forgot
