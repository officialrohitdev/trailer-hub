const MovieCastSection = ({ cast }) => {
  return (
    <div className="mt-14">
      <h2 className="text-2xl font-oswald font-semibold text-white tracking-wide mb-6">
        Star Cast
      </h2>
      <div
        className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {cast.map((actor) => (
          <div key={actor.name} className="flex-shrink-0 w-32 text-center group">
            <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-slate-700 group-hover:border-primary transition-colors duration-300">
              <img
                src={actor.image}
                alt={actor.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.classList.add('bg-slate-800', 'flex', 'items-center', 'justify-center')
                  e.target.parentElement.innerHTML = '<span class="material-icons text-4xl text-slate-500">person</span>'
                }}
              />
            </div>
            <p className="text-white text-sm font-medium mt-3 truncate">{actor.name}</p>
            <p className="text-slate-500 text-xs mt-0.5 truncate">{actor.role}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieCastSection
