import React from "react";
const MovieCard = ({
  movieData: {
    title,
    vote_average,
    poster_path,
    release_date,
    original_language,
  },
}) => {
  return (
    <div className="bg-[#0F0D23] rounded-2xl p-[1rem] w-full">
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : "/no-movie.png"
        }
        alt="{title}"
        className="w-screen h-[10rem] object-cover rounded-2xl"
      />
      <div className="mt-[1rem] font-[600]">
        <h3 className="text-[1rem]">{title}</h3>
        <div className="flex items-center mt-[0.8rem]">
          <div className="flex gap-[0.5rem] items-center">
            <img src="Rating.png" alt="star icon" className="" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>
          <span>•</span>
          <p className="lang">{original_language}</p>
          <span>•</span>
          <p className="year">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
      {/* <p className=''></p> */}
    </div>
  );
};

export default MovieCard;
