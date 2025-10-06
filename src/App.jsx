import React from 'react'
import Hero from './Component/Hero/Hero'
import AllMovies from './Component/Allmovies/AllMovies'
import './App.css'
function App() {
  return (
     <main className='h-screen'>
      {/* <div className=''> */}
        <div className="bg-[url('bg.png')] bg-cover bg-center bg-no-repeat p-[4rem]">
           <Hero/>
        </div>
        <AllMovies/>
        {/* </div> */}
     </main>
  )
}
export default App
