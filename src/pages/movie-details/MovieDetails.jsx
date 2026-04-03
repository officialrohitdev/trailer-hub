import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getMovieBySlug } from '../../data/movies'
import TrailerModal from '../home/components/TrailerModal'
import MovieHeroBanner from './components/MovieHeroBanner'
import MovieInfoSection from './components/MovieInfoSection'
import MovieCastSection from './components/MovieCastSection'

const MovieDetails = () => {
  const { slug } = useParams()
  const movie = getMovieBySlug(slug)
  const [showTrailer, setShowTrailer] = useState(false)

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-white font-oswald">Movie Not Found</h1>
          <p className="text-slate-400 mt-4">The movie you're looking for doesn't exist.</p>
          <Link to="/home" className="btn-primary mt-6 inline-block rounded-lg">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <MovieHeroBanner movie={movie} onWatchTrailer={() => setShowTrailer(true)} />

      <div className="px-10 2xl:px-20 py-12">
        <MovieInfoSection movie={movie} />
        <MovieCastSection cast={movie.cast} />
      </div>

      {showTrailer && movie.trailer && (
        <TrailerModal movie={movie} onClose={() => setShowTrailer(false)} />
      )}
    </div>
  )
}

export default MovieDetails
