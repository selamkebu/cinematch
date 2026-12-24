import styles from "./MovieCard.module.css";

import { FaCirclePlay, FaThumbsUp, FaRegThumbsUp } from "react-icons/fa6";

import { BsPlusCircle } from "react-icons/bs";
import { IoIosArrowDropdownCircle } from "react-icons/io";

import { useApp, likeKey, mediaTypeOf } from "../../context/AppContext";
import { GENRES } from "../../Utility/geners.js";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w780";

function MovieCard({ movie }) {
  const genres = (movie.genre_ids || [])
    .map((id) => GENRES[id])
    .filter(Boolean)
    .slice(0, 3);

  const { likes, toggleLike } = useApp();

  const liked = likes.has(likeKey(movie));
  const Thumb = liked ? FaThumbsUp : FaRegThumbsUp;

  // Use landscape backdrop, falling back to poster.
  const imagePath = movie?.backdrop_path || movie?.poster_path;

  const imageUrl = imagePath
    ? `${IMAGE_BASE}${imagePath}`
    : "/images/movie-placeholder.png";

  const likeButton = (className) => (
    <button
      type="button"
      className={className}
      onClick={() => toggleLike(movie)}
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      title={liked ? "Unlike" : "Like"}
    >
      <Thumb size={18} />
    </button>
  );

  return (
    <div className={styles.cardWrapper}>
      {/* Main thumbnail */}
      <img
        className={styles.poster}
        src={imageUrl}
        alt={movie?.title || movie?.name || "Movie"}
        loading="lazy"
      />

      {/* Like button for touch devices */}
      {likeButton(`${styles.likeButton} ${styles.touchLike}`)}

      {/* Hover popup */}
      <div className={styles.hoverCard}>
        <img
          className={styles.hoverImage}
          src={imageUrl}
          alt={movie?.title || movie?.name || "Movie preview"}
          loading="lazy"
        />

        <div className={styles.badge}>Recently added</div>

        <div className={styles.buttonsRow}>
          <FaCirclePlay className={styles.circleButton} color="white" />

          <BsPlusCircle className={styles.circleButton} color="white" />

          {likeButton(styles.likeButton)}

          <IoIosArrowDropdownCircle
            className={styles.circleButtonSmall}
            color="white"
          />
        </div>

        <div className={styles.metaRow}>
          <span className={styles.tag}>{movie.matureRating || "U/A 13+"}</span>

          <span className={styles.tag}>
            {mediaTypeOf(movie) === "tv" ? "TV Show" : "Movie"}
          </span>

          <span className={styles.tag}>{movie.quality || "HD"}</span>
        </div>

        {movie.reason && <p className={styles.reason}>{movie.reason}</p>}

        <div className={styles.genres}>
          {genres.map((genre, index) => (
            <span key={`${genre}-${index}`}>
              <span>{genre}</span>

              {index < genres.length - 1 && (
                <span className={styles.dot}>•</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
