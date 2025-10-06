import React from "react";
import { useAddContext } from "../../Context/ContextProvider";
const Search = () => {
  const { inputSearch, setInputSearch, handleSearchInputChange } =
    useAddContext();
  return (
    <div className="flex gap-[0.7rem] items-center w-[100%] sm:w-[80%] md:w-[60%] lg:w-[50%] mt-[1rem] bg-[#0F0D23] p-[1rem] rounded-[0.6rem]">
      <span className="flex justify-center items-center">
        <img
          src="Vector.png"
          className="flex justify-center bg:w-[1.5rem] bg:h-[1rem] md:w-[1.4rem] md:h-[1.4rem] sm:w-[1.3rem] sm:h-[1.2rem] w-[1.2rem] object-contain"
        />
      </span>
      <input
        type="text"
        name="search"
        value={inputSearch}
        placeholder="Search through 300+ movies online"
        className="outline-none w-screen sm:w-[80%] md:w-[60%] lg:w-[100%] text-[#A8B5DB] text-[0.7rem] sm:text-[0.8rem] md:text-[0.9rem] bg:text-[1.2rem]"
        onChange={handleSearchInputChange}
      />
    </div>
  );
};
export default Search;
