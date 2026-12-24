# CineMatch

An AI-powered movie browsing app with accounts, AI recommendations and natural-language search. Built for learning. **Not affiliated with Netflix.**

![App screenshot](docs/screenshot.png)

## Features

- **Authentication:** signup, login and protected home page (bcrypt and JWT)
- **Movie rows:** trending, top rated and genre rows from TMDB
- **Likes:** saved per user in MySQL
- **AI recommendations:** Gemini suggests titles based on your likes, with a short reason for each
- **Ask AI search:** type a request such as "funny 90s movie under 100 minutes"

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React, Vite, React Router, CSS Modules, Swiper, Axios |
| Backend | Node.js, Express |
| Database | MySQL |
| APIs | TMDB, Google Gemini |

## How the AI works

- **Recommendations:** the server sends your liked titles to Gemini, then looks up each suggestion on TMDB. Titles that TMDB can't find are dropped.
- **Search:** Gemini turns your sentence into filters (genre, year, runtime, language), and the server uses them to search TMDB.

## Getting started

### Requirements

- Node.js 20.19+ or 22.12+
- MySQL (MAMP works)
- A [TMDB API key](https://www.themoviedb.org/settings/api)
- A [Gemini API key](https://aistudio.google.com/apikey)

### 1. Clone

```bash
git clone https://github.com/selamkebu/cinematch.git
cd cinematch
```

### 2. Create the database

Run `server/schema.sql` in phpMyAdmin or the MySQL command line.

### 3. Start the backend

```bash
cd server
cp .env.example .env   # then fill in your values
npm install
npm run dev
```

### 4. Start the frontend

In a second terminal, from the project root, create a `.env` file:

```env
VITE_TMDB_API_KEY=your_tmdb_key
VITE_API_URL=http://localhost:4000/api
```

Then run:

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current user |
| GET, POST | `/api/likes` | List or add likes |
| DELETE | `/api/likes/:mediaType/:tmdbId` | Remove a like |
| GET | `/api/recommendations` | AI recommendations |
| POST | `/api/search` | AI search |

All endpoints except signup and login need a sign-in token.

## Possible improvements

- Make the menu links and "My List" work
- Add movie details and trailers
- Replace the placeholder "Recently added" badge and age rating with real data

## Author

**Selam Kebu**
[GitHub](https://github.com/selamkebu) | [LinkedIn](https://linkedin.com/in/selam-kebu)

## Credits and disclaimer

This product uses the TMDB API but is not endorsed or certified by TMDB.

This is an educational project. Netflix is a trademark of Netflix, Inc., and this project is not affiliated with or endorsed by Netflix.
