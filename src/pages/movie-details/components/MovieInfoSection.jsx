const MovieInfoSection = ({ movie }) => {
  return (
    <div>
      {/* Full Description */}
      <div className="max-w-4xl">
        <h2 className="text-2xl font-oswald font-semibold text-white tracking-wide mb-4">
          About the Movie
        </h2>
        <p className="text-slate-400 leading-relaxed text-base">
          {movie.fullDescription}
        </p>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        <div className="bg-white/5 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-primary mb-2">
            <span className="material-icons text-xl">calendar_today</span>
            <span className="text-sm font-semibold uppercase tracking-wider">Release Date</span>
          </div>
          <p className="text-white text-lg">{movie.releaseDate}</p>
        </div>

        <div className="bg-white/5 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-primary mb-2">
            <span className="material-icons text-xl">star</span>
            <span className="text-sm font-semibold uppercase tracking-wider">Rating</span>
          </div>
          <p className="text-white text-lg">
            {movie.rating > 0 ? `${movie.rating} / 10` : 'Not yet rated'}
          </p>
        </div>

        <div className="bg-white/5 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-primary mb-2">
            <span className="material-icons text-xl">theater_comedy</span>
            <span className="text-sm font-semibold uppercase tracking-wider">Genre</span>
          </div>
          <p className="text-white text-lg">{movie.genre.join(', ')}</p>
        </div>

        <div className="bg-white/5 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-primary mb-2">
            <span className="material-icons text-xl">people</span>
            <span className="text-sm font-semibold uppercase tracking-wider">Cast</span>
          </div>
          <p className="text-white text-lg">{movie.cast.length} actors</p>
        </div>
      </div>
    </div>
  )
}

export default MovieInfoSection
