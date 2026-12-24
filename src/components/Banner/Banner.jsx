import React, { useEffect, useState } from "react";
import { Play, Info } from "lucide-react";
import styles from "./Banner.module.css";
import { MovieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/RequestUrls";

const BANNER_BASE = "https://image.tmdb.org/t/p/original/";

function Banner() {
    const [bannerImage, setBannerImage] = useState({});

    useEffect(() => {
        async function fetchBannerImage() {
            const request = await MovieInstance.get(
                requests.fetchNetflixOriginals,
            );
            setBannerImage(
                request.data.results[
                    Math.floor(Math.random() * request.data.results.length)
                ],
            );
        }
        fetchBannerImage();
    }, []);

    function truncate(str, n) {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    }

    return (
        <div
            className={styles.banner}
            style={{
                backgroundSize: "cover",
                backgroundImage: `url("${BANNER_BASE}${bannerImage.backdrop_path}")`,
            }}
        >
            <div className={styles.contents}>
                {/* title */}
                <h1 className={styles.title}>{bannerImage?.original_name}</h1>

                {/* description */}
                <h1 className={styles.description}>
                    {truncate(bannerImage?.overview, 120)}
                </h1>

                {/* buttons */}
                <div className={styles.buttonContainer}>
                    <button className={styles.button}>
                        <Play size={30} />
                        Play
                    </button>
                    <button className={styles.button}>
                        <Info size={30} />
                        My List
                    </button>
                </div>
            </div>

            {/* fading */}
            <div className={styles.fadeBottom}></div>
        </div>
    );
}

export default Banner;
