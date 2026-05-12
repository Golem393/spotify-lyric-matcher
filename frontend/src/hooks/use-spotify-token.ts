import { useState, useEffect } from "react";

export function useSpotifyToken() {
  const [token, setToken] = useState("");
  
  useEffect(() => {
    const match = document.cookie.match(/spotify_logged_in=([^;]+)/);
    setToken(match ? "true" : "");
  }, []);
  
  return token;
}
