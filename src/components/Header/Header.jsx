import { Link, useNavigate } from "react-router";
import {
  Search,
  Bell,
  User,
  ChevronDown,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import styles from "./Header.module.css";
import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { user, logout } = useApp();
  const navigate = useNavigate();

  const askAI = (e) => {
    e.preventDefault();
    const query = new FormData(e.currentTarget).get("q").trim();
    if (query) navigate(`/?q=${encodeURIComponent(query)}`);
  };

  const navs = [
    "Home",
    "TV Shows",
    "Movies",
    "New & Popular",
    "My List",
    "Browse by Language",
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  },[]);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        {/* hamburger, small screens only */}
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
            setIsSearchOpen(false);
          }}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        {/* logo */}

        <Link to="/" className={styles.wordmark}>
          CineMatch
        </Link>

        {/* navLinks */}

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}>
          {navs.map((nav) => (
            <Link
              key={nav}
              className={styles.navLink}
              to="#"
              onClick={() => setIsMenuOpen(false)}
            >
              {nav}
            </Link>
          ))}
        </nav>

        {/* right side section */}

        <div className={styles.rightSection}>
          {/* search */}

          <div className={styles.searchContainer}>
            <button
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                setIsMenuOpen(false);
              }}
              className={styles.searchButton}
              // ADDED: aria-label because the button only has an icon
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            {isSearchOpen && (
              <form className={styles.searchForm} onSubmit={askAI}>
                <input
                  type="text"
                  name="q"
                  placeholder="What do you want to watch?"
                  aria-label="Ask AI"
                  maxLength={200}
                  className={styles.searchInput}
                  // ADDED: focuses the input as soon as it opens
                  autoFocus
                />
                <button type="submit" className={styles.askButton}>
                  <Sparkles size={16} />
                  Search
                </button>
              </form>
            )}
          </div>

          {/* notification */}

          {/* ADDED: aria-label because the button only has an icon */}
          <button className={styles.iconButton} aria-label="Notifications">
            <Bell size={20} />
            <span className={styles.notificationBadge}>3</span>
          </button>

          {/* profile */}

          <div className={styles.profileContainer}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={styles.profileButton}
              // ADDED: aria-label because the button only has icons
              aria-label="Profile menu"
            >
              <div className={styles.profileAvatar}>
                <User size={20} />
                <ChevronDown size={20} />
              </div>
            </button>
            {isProfileOpen && (
              <div className={styles.profileMenu}>
                <span className={styles.profileMenuItem}>{user?.name}</span>
                <Link to="#" className={styles.profileMenuItem}>
                  Account
                </Link>
                <Link to="#" className={styles.profileMenuItem}>
                  help center
                </Link>
                <hr className={styles.profileMenuDivider} />
                <button className={styles.profileMenuItem} onClick={logout}>
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
