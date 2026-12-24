import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.container}>
      <p>CineMatch is a demo project built for learning. It is not affiliated with Netflix.</p>
      <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
      <p>
        Movie data and images from{" "}
        <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer">TMDB</a>.
      </p>
      <div className={styles.copyright}>&copy; 2026 Selam Kebu</div>
    </div>
  </footer>
);

export default Footer;
