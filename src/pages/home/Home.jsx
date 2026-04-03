import React from 'react'
import HeroBanner from './components/HeroBanner'
import TrailerSection from './components/TrailerSection'
import { upcomingTrailers, hollywoodTrailers, bollywoodTrailers } from '../../data/movies'

const Home = () => {
  return (
    <div>
      <HeroBanner />
      <TrailerSection title="Upcoming Trailers" movies={upcomingTrailers} />
      <TrailerSection title="Hollywood Trailers" movies={hollywoodTrailers} />
      <TrailerSection title="Bollywood Trailers" movies={bollywoodTrailers} />
    </div>
  )
}

export default Home
