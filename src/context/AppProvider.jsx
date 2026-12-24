import { useEffect, useState } from "react";
import { api, getToken } from "../Utility/api";
import { AppContext, likeKey, mediaTypeOf } from "./AppContext";

export default function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [likes, setLikes] = useState(new Set());
  const [loading, setLoading] = useState(Boolean(getToken()));
  // goes up after each saved like so the suggestions row reloads
  const [likesVersion, setLikesVersion] = useState(0);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setLikes(new Set());
  };

  const loadLikes = async () => {
    const { data } = await api.get("/likes");
    setLikes(new Set(data.likes.map((l) => `${l.media_type}-${l.tmdb_id}`)));
  };

  // restore the session after a page refresh
  useEffect(() => {
    if (!getToken()) return;
    api
      .get("/auth/me")
      .then(async ({ data }) => {
        await loadLikes();
        setUser(data.user);
      })
      .catch(logout)
      .finally(() => setLoading(false));
  }, []);

  // path is "login" or "signup"
  const authenticate = async (path, form) => {
    const { data } = await api.post(`/auth/${path}`, form);
    localStorage.setItem("token", data.token);
    await loadLikes();
    setUser(data.user);
  };

  const toggleLike = async (movie) => {
    const key = likeKey(movie);
    const liked = likes.has(key);
    try {
      if (liked) {
        await api.delete(`/likes/${mediaTypeOf(movie)}/${movie.id}`);
      } else {
        await api.post("/likes", {
          tmdbId: movie.id,
          mediaType: mediaTypeOf(movie),
          title: movie.title || movie.name,
          posterPath: movie.poster_path,
        });
      }
      setLikes((current) => {
        const next = new Set(current);
        if (liked) next.delete(key);
        else next.add(key);
        return next;
      });
      setLikesVersion((v) => v + 1);
    } catch (error) {
      if (error.response?.status === 401) logout();
      else console.error("Could not save like", error);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        loading,
        likes,
        likesVersion,
        authenticate,
        logout,
        toggleLike,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
