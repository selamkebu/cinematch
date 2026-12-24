import styles from "./SlideShow.module.css";
import MovieCard from "../MovieCard/MovieCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

function SlideShow({ title, movies }) {
  return (
    <div>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.Row}>
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={14}
          slidesPerView={1.8}
          breakpoints={{
            480: { slidesPerView: 2.2, spaceBetween: 12 },
            768: { slidesPerView: 3.2, spaceBetween: 14 },
            1024: { slidesPerView: 4.2, spaceBetween: 16 },
            1440: { slidesPerView: 5, spaceBetween: 18 },
          }}
        >
          {movies?.map((movie) => (
            <SwiperSlide key={`${movie.media_type || ""}-${movie.id}`}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default SlideShow;
