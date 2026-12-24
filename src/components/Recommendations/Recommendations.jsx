import { useEffect, useState } from "react";
import SlideShow from "../SlideShow/SlideShow";
import { api } from "../../Utility/api";
import { useApp } from "../../context/AppContext";
import styles from "./Recommendations.module.css";

export default function Recommendations() {
  const { likes, likesVersion } = useApp();
  const [movies, setMovies] = useState([]);
  const [message, setMessage] = useState("");
  const hasLikes = likes.size > 0;

  useEffect(() => {
    if (!hasLikes) {
      setMovies([]);
      setMessage("");
      return;
    }
    let cancelled = false;
    setMessage("Finding suggestions for you...");
    // wait a moment so several quick likes make only one AI request
    const timer = setTimeout(async () => {
      try {
        const { data } = await api.get("/recommendations");
        if (cancelled) return;
        setMovies(data.movies);
        setMessage(
          data.movies.length
            ? ""
            : "No suggestions yet. Try liking another title.",
        );
      } catch (error) {
        if (!cancelled)
          setMessage(
            error.response?.data?.message ||
              "Suggestions are unavailable right now.",
          );
      }
    }, 1500);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [hasLikes, likesVersion]);

  if (!hasLikes) {
    return <p className={styles.note}>Like a movie to get AI suggestions.</p>;
  }
  return (
    <>
      {movies.length > 0 && (
        <SlideShow title="Recommended for You" movies={movies} />
      )}
      {message && <p className={styles.note}>{message}</p>}
    </>
  );
}
