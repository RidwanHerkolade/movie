import React from "react";
import { useAddContext } from "../../Context/ContextProvider";
import Spinner from "../Spinner/Spinner";
import MovieCard from "../MovieCard/MovieCard";
const AllMovies = () => {
  const {
    errorMessage,
    isLoading,
    isMovieList,
    loadTrendMovies,
    trendingMovies,
  } = useAddContext();
  return (
    <div className="border-2 border-transparent">
      <div className=" mx-[2rem] my-[2rem] sm:mx-[3rem] sm:my-[2rem] md:mx-[3rem] md:my-[2rem] lg:mx-[3rem] lg:my-[2rem]">
      {trendingMovies.length > 0 && (
        <section className="trending">
          <h2>Trending Movies</h2>
          <ul className="flex flex-row overflow-y-auto gap-5 -mt-10 w-full hide-scrollbar">
            {trendingMovies.map((movie, index) => (
              <li
                key={movie.$id}
                className="min-w-[230px] flex flex-row items-center"
              >
                <p className="fancy-text mt-[22px] text-nowrap">{index + 1}</p>
                <img
                  src={movie.poster_url}
                  alt={movie.title}
                  className="w-[127px] h-[163px] rounded-lg object-cover -ml-3.5"
                />
              </li>
            ))}
          </ul>
        </section>
      )}
      <h1 className="">All movies</h1>
      {isLoading ? (
        <Spinner />
      ) : errorMessage ? (
        <p className="text-red-500">{errorMessage}</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[2rem] mt-[2rem]">
          {isMovieList.map((movieData) => {
            return (
              <MovieCard key={movieData.id} movieData={movieData} />
            );
          })}
        </ul>
      )}
      </div>
    </div>
  );
};
export default AllMovies;
