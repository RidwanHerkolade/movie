import React from 'react'
import Hero from './Component/Hero/Hero'
import AllMovies from './Component/Allmovies/AllMovies'
import './App.css'
function App() {
  return (
     <main className='h-screen w-screen'>
        <div className="bg-[url('bg.png')] bg-cover bg-center bg-no-repeat w-screen h-full">
           <Hero/>
        </div>
        <AllMovies/>
     </main>
  )
}
export default App
