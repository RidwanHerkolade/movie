import React from 'react'
import { useAddContext } from '../../Context/ContextProvider'
import Spinner from '../Spinner/Spinner'
import MovieCard from '../MovieCard/MovieCard'
const AllMovies = () => {
  const {errorMessage, isLoading, isMovieList, loadTrendMovies} = useAddContext();
  return (
    <div className=''>
       <h1 className='border-1'>All movies</h1>
       {isLoading ? (
          <Spinner/>
       ) : errorMessage ? (<p className='text-red-500'>{errorMessage}</p>) : (
        <ul className='grid grid-cols-4 gap-[2rem] mx-[7rem] my-[2rem]'>
            {isMovieList.map((movieData) => {
                return (
                    //  <div className='text-white' key={movieData.id}>{movieData.title}</div>
                    <MovieCard key={movieData.id} movieData={movieData}/>
                )
            })}
        </ul>
       )}
    </div>
  )
}
export default AllMovies