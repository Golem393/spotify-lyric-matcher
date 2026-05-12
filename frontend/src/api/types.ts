/**
 * Spotify Web API type definitions.
 *
 * These are intentionally minimal — extend as you hit more endpoints.
 * Full reference: https://developer.spotify.com/documentation/web-api/reference
 */

// ---------------------------------------------------------------------------
// Images
// ---------------------------------------------------------------------------

export interface SpotifyImage {
  url: string;
  height: number | null;
  width: number | null;
}

// ---------------------------------------------------------------------------
// Artists
// ---------------------------------------------------------------------------

export interface SpotifyArtist {
  id: string;
  name: string;
  uri: string;
  genres: string[];
  images: SpotifyImage[];
  popularity: number;
  followers?: { total: number };
  external_urls: { spotify: string };
}

// ---------------------------------------------------------------------------
// Tracks
// ---------------------------------------------------------------------------

export interface SpotifyTrack {
  id: string;
  name: string;
  uri: string;
  duration_ms: number;
  artists: Pick<SpotifyArtist, "id" | "name" | "uri" | "external_urls">[];
  album: {
    id: string;
    name: string;
    images: SpotifyImage[];
    release_date: string;
  };
  popularity: number;
  preview_url: string | null;
  external_urls: { spotify: string };
}

// ---------------------------------------------------------------------------
// Playlists
// ---------------------------------------------------------------------------

export interface SpotifyPlaylist {
  id: string;
  name: string;
  description: string | null;
  uri: string;
  images: SpotifyImage[];
  owner: {
    id: string;
    display_name: string | null;
  };
  tracks: {
    total: number;
  };
  public: boolean;
  external_urls: { spotify: string };
}

// ---------------------------------------------------------------------------
// User
// ---------------------------------------------------------------------------

export interface SpotifyUser {
  id: string;
  display_name: string | null;
  email?: string;
  images: SpotifyImage[];
  followers: { total: number };
  country?: string;
  product?: string;
  external_urls: { spotify: string };
}
