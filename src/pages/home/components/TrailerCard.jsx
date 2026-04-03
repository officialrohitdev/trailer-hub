import React from 'react'
import { Link } from 'react-router-dom'

const TrailerCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.slug}`} className="group relative flex-shrink-0 w-[180px] md:w-[200px]">
      <div className="relative overflow-hidden rounded-lg aspect-[2/3]">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="material-icons text-primary text-5xl">play_circle</span>
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-300 group-hover:text-white transition-colors truncate">
        {movie.title}
      </p>
    </Link>
  )
}

export default TrailerCard
