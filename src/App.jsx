import React from 'react'

import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Login from './pages/auth/Login'
import SignUp from './pages/auth/SignUp'
import Forgot from './pages/auth/Forgot'
import Layout from './pages/layout/Layout'
import Home from './pages/home/Home'
import MovieDetails from './pages/movie-details/MovieDetails'

const App = () => {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/movie/:slug" element={<MovieDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
