const TrailerModal = ({ movie, onClose }) => {
  if (!movie?.trailer) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
    >
      <div className="relative w-full max-w-2xl 2xl:max-w-5xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 flex items-center gap-2 text-slate-400 hover:text-white transition"
        >
          <span className="text-sm font-medium">Close</span>
          <span className="material-icons text-2xl">close</span>
        </button>

        {/* Video */}
        <div className="aspect-video rounded-xl overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${movie.trailer}?autoplay=1&rel=0`}
            title={`${movie.title} - Official Trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>

        {/* Title below video */}
        <p className="text-slate-400 text-sm mt-4 text-center">
          {movie.title} — Official Trailer
        </p>
      </div>
    </div>
  )
}

export default TrailerModal
