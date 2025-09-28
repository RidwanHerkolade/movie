import { createContext, useContext, useState, useEffect } from "react";
import { useDebounce } from "react-use";
import { updateSearchContent,getTrendingMovies } from "../appwrite";
const AddContext = createContext();
const API_BASE_URL = "https://api.themoviedb.org/3/";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};
export const ContextProvider = ({ children }) => {
  const [inputSearch, setInputSearch] = useState("");
  const [errorMessage, setErrorMessage] = useState();
  const [isMovieList, setIsMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debounceSearch, setDebounceSearch] = useState("");
  const [trendingMovies, setTrendingMovies] = useState([]);
  const handleSearchInputChange = (event) => {
    setInputSearch(event.target.value);
  };
  useDebounce(() => setDebounceSearch(inputSearch), 500, [inputSearch]);
  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);
      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }
      const data = await response.json();
      //    console.log(data)
      if (data.response === "false") {
        setErrorMessage(data.error || "failed to fetch movies");
        setIsMovieList([]);
        return;
      }
      setIsMovieList(data.results || []);
        if(query && data.results.length > 0) {
        await updateSearchContent(query, data.results[0]);
      }
    //   updateSearchContent();
    } catch (error) {
      console.error(`error fetching movies ${error}`);
      setErrorMessage("Error movies. Please try again later");
    } finally {
      setIsLoading(false);
    }
  };
   const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();
      setTrendingMovies(movies);
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
    }
  }
  useEffect(() => {
    fetchMovies(debounceSearch);
  }, [debounceSearch]);

   useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <AddContext.Provider
      value={{
        inputSearch,
        setInputSearch,
        setErrorMessage,
        errorMessage,
        handleSearchInputChange,
        isLoading,
        setIsLoading,
        isMovieList,
        setIsMovieList,
        loadTrendingMovies
      }}
    >
      {children}
    </AddContext.Provider>
  );
};
// export const useAddContext = () => {
//   return useContext(AddContext);
// };
export const useAddContext = () => {
  const context = useContext(AddContext);
  if (!context) {
    throw new Error("useAddContext must be used inside <ContextProvider>");
  }
  return context;
};