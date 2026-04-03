import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides, getMovieBySlug } from '../../../data/movies'
import TrailerModal from './TrailerModal'

const HeroBanner = () => {
  const [current, setCurrent] = useState(0)
  const [trailerSlug, setTrailerSlug] = useState(null)

  const trailerMovie = trailerSlug ? getMovieBySlug(trailerSlug) : null

  useEffect(() => {
    if (trailerSlug) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [trailerSlug])

  const goTo = (index) => setCurrent(index)

  return (
    <div className="relative w-full h-[100vh] 2xl:h-[90vh] overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16171d] via-transparent to-transparent" />

          {/* Content */}
          <div className="relative z-10 h-full flex items-center px-10 2xl:px-20">
            <div className="max-w-4xl">
              <h1 className="text-white font-oswald font-bold leading-tight drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-slate-300 text-lg mt-4 max-w-lg">
                {slide.description}
              </p>
              <div className="flex items-center gap-4 mt-6">
                <button
                  onClick={() => setTrailerSlug(slide.slug)}
                  className="btn-primary rounded-lg text-white font-semibold"
                >
                  <span className="material-icons text-base">play_arrow</span>
                  Watch Trailer
                </button>
                <Link to={`/movie/${slide.slug}`}>
                  <button className="px-6 min-h-[40px] 2xl:min-h-[50px] rounded-lg font-semibold text-white border border-slate-500 bg-white/10 backdrop-blur-sm inline-flex items-center justify-center gap-2 hover:bg-white/20 transition">
                    <span className="material-icons text-base">info</span>
                    View Info
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current
                ? 'w-8 bg-[#0199ff]'
                : 'w-4 bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* ─── Trailer Popup Modal ─── */}
      {trailerSlug && trailerMovie && (
        <TrailerModal movie={trailerMovie} onClose={() => setTrailerSlug(null)} />
      )}
    </div>
  )
}

export default HeroBanner
