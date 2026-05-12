import type { SpotifyTrack, SpotifyArtist, SpotifyPlaylist } from "./types";

/**
 * Get the current user's top tracks.
 *
 * @example
 * ```ts
 * const tracks = await getTopTracks();
 * tracks.forEach(t => console.log(`${t.name} by ${t.artists.map(a => a.name).join(", ")}`));
 * ```
 */
export async function getTopTracks(
  timeRange: "short_term" | "medium_term" | "long_term" = "long_term",
  limit = 5,
) {
  const res = await fetch(`/api/spotify/top-tracks?time_range=${timeRange}&limit=${limit}`);
  if (!res.ok) {
    throw new Error(`Backend API ${res.status}: ${res.statusText}`);
  }
  const data = await res.json();
  return data.items as SpotifyTrack[];
}

/**
 * Get the current user's top artists.
 */
export async function getTopArtists(
  timeRange: "short_term" | "medium_term" | "long_term" = "long_term",
  limit = 5,
) {
  const res = await fetch(`/api/spotify/top-artists?time_range=${timeRange}&limit=${limit}`);
  if (!res.ok) {
    throw new Error(`Backend API ${res.status}: ${res.statusText}`);
  }
  const data = await res.json();
  return data.items as SpotifyArtist[];
}

/**
 * Create a playlist and optionally seed it with tracks.
 *
 * @example
 * ```ts
 * const playlist = await createPlaylist("Chill vibes", [
 *   "spotify:track:0nrRP2bk19rLc0orkWPQk2",
 *   "spotify:track:260jSxvzkFt71ksvkcy2ke",
 * ]);
 * ```
 */
export async function createPlaylist(
  name: string,
  trackUris: string[] = [],
  description = "",
  isPublic = false,
) {
  const res = await fetch(`/api/spotify/playlists`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, trackUris, description, public: isPublic }),
  });
  if (!res.ok) {
    throw new Error(`Backend API ${res.status}: ${res.statusText}`);
  }
  const data = await res.json();
  return data as SpotifyPlaylist;
}

