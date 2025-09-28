import { Client, Databases, ID, Query } from "appwrite";
import { useAddContext } from "./Context/ContextProvider";

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1") // 
  .setProject(PROJECT_ID);

const databases = new Databases(client);

export const updateSearchContent = async (inputSearch, movie) => {
//   const { inputSearch } = useAddContext(); // you don’t need setInputSearch here

  try {
    const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal("inputSearch", inputSearch),
    ]);

    if (result.documents.length > 0) {
      // Update count if already exists
      const doc = result.documents[0];
      await databases.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
        count: doc.count + 1,
      });
    } else {
      // Create new document if not found
      await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        inputSearch,
        count: 1,
        movie_id: movie?.id || null,
        poster_url: movie
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : null,
      });
    }
  } catch (error) {
    console.error("Appwrite error:", error);
  }
};
export const getTrendingMovies = async () => {
 try {
  const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
    Query.limit(5),
    Query.orderDesc("count")
  ])

  return result.documents;
 } catch (error) {
  console.error(error);
 }
}
