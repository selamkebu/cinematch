import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import SlideShow from "../SlideShow/SlideShow";
import { api } from "../../Utility/api";
import styles from "./SearchResults.module.css";

export default function SearchResults() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q");
  const [result, setResult] = useState({ movies: [], message: "" });
  const box = useRef(null);

  useEffect(() => {
    if (!query) return;
    let cancelled = false;
    setResult({ movies: [], message: "Searching..." });
    box.current?.scrollIntoView({ behavior: "smooth" });
    api
      .post("/search", { query })
      .then(({ data }) => {
        if (!cancelled) {
          setResult({
            movies: data.movies,
            message: data.movies.length
              ? ""
              : "Nothing found. Try other words.",
          });
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setResult({
            movies: [],
            message:
              error.response?.data?.message || "Search failed. Try again.",
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [query]);

  if (!query) return null;
  return (
    <div ref={box} className={styles.results}>
      <button
        type="button"
        className={styles.clear}
        onClick={() => setParams({})}
      >
        Clear search
      </button>
      {result.movies.length > 0 && (
        <SlideShow
          key={query}
          title={`Results for "${query}"`}
          movies={result.movies}
        />
      )}
      {result.message && <p className={styles.note}>{result.message}</p>}
    </div>
  );
}
