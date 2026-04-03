import React, { useRef } from 'react'
import TrailerCard from './TrailerCard'

const TrailerSection = ({ title, movies }) => {
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = 600
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="px-10 2xl:px-20 py-8">
      <h2 className="text-2xl font-semibold text-white mb-5 font-oswald tracking-wide">
        {title}
      </h2>

      <div className="relative group/section">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-primary/80 text-white w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover/section:opacity-100 transition-opacity duration-300 -ml-4"
        >
          <span className="material-icons">chevron_left</span>
        </button>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie) => (
            <TrailerCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-primary/80 text-white w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover/section:opacity-100 transition-opacity duration-300 -mr-4"
        >
          <span className="material-icons">chevron_right</span>
        </button>
      </div>
    </section>
  )
}

export default TrailerSection
