import { createContext, useContext } from "react";

export const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export const mediaTypeOf = (movie) =>
  movie.media_type || (movie.title ? "movie" : "tv");
export const likeKey = (movie) => `${mediaTypeOf(movie)}-${movie.id}`;
