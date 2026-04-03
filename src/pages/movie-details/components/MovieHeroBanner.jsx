import { useNavigate } from 'react-router-dom'

const MovieHeroBanner = ({ movie, onWatchTrailer }) => {
  const navigate = useNavigate()

  return (
    <div className="relative w-full h-[100vh] 2xl:h-[90vh] overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#16171d] via-transparent to-black/40" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-end pb-16 px-10 2xl:px-20">
        <div className="flex gap-8 items-end max-w-5xl">
          {/* Poster with Back Button */}
          <div className="hidden md:flex flex-col items-start gap-3">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-1 text-slate-300 hover:text-white transition text-sm"
            >
              <span className="material-icons text-lg">arrow_back</span>
              Back
            </button>
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-56 min-h-[370px] object-cover rounded-lg shadow-2xl border border-slate-800"
            />
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-white font-oswald font-bold drop-shadow-lg">
              {movie.title}
            </h1>

            {/* Meta Tags */}
            <div className="flex flex-wrap items-center gap-3 mt-4">
              {movie.rating > 0 && (
                <span className="flex items-center gap-1 bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-medium">
                  <span className="material-icons text-base">star</span>
                  {movie.rating}/10
                </span>
              )}
              <span className="flex items-center gap-1 text-slate-400 text-sm">
                <span className="material-icons text-base">calendar_today</span>
                {movie.releaseDate}
              </span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mt-3">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 rounded-full text-xs font-medium border border-slate-600 text-slate-300 bg-white/5"
                >
                  {g}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="text-slate-300 text-base mt-4 max-w-xl leading-relaxed">
              {movie.description}
            </p>

            {/* CTA */}
            <button
              onClick={onWatchTrailer}
              className="btn-primary mt-6 rounded-lg font-semibold"
            >
              <span className="material-icons text-base">play_arrow</span>
              Watch Trailer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieHeroBanner
