import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { playlists } from "@/lib/mock-data";
import { PlaylistRow } from "./components/PlaylistRow";
import { ArtistRow } from "./components/ArtistRow";
import { FeatureCard } from "./components/FeatureCard";
import { useQuery } from "@tanstack/react-query";
import { getTopArtists } from "@/api/client";
import { useSpotifyToken } from "@/hooks/use-spotify-token";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function HomePage() {
  const token = useSpotifyToken();

  const { data: topArtists } = useQuery({
    queryKey: ["topArtists", token],
    queryFn: () => getTopArtists(token, "short_term", 10),
    enabled: !!token,
  });

  // Map real artists to the format expected by ArtistRow if available
  const artistRowItems = topArtists
    ? topArtists.map((a) => ({
        id: a.id,
        name: a.name,
        img: a.images?.[0]?.url || "",
        listeners: `${a.followers?.total?.toLocaleString()} listeners`,
      }))
    : [];

  return (
    <div className="space-y-10 pt-4">
      <section>
        <h1 className="mb-6 text-3xl font-bold tracking-tight">{greeting()}</h1>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {playlists.slice(0, 6).map((p) => (
            <div
              key={p.id}
              className="group flex items-center gap-4 overflow-hidden rounded-md bg-card/60 transition-colors hover:bg-card"
            >
              <img src={p.img} alt="" className="h-16 w-16 object-cover" />
              <span className="truncate text-sm font-semibold">{p.title}</span>
              <button className="ml-auto mr-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg transition-all group-hover:translate-y-0 group-hover:opacity-100">
                <Play className="h-4 w-4 fill-current" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <PlaylistRow title="Made for you" items={playlists} />
      
      {token && topArtists && topArtists.length > 0 && (
        <ArtistRow title="Your top artists (Recent)" items={artistRowItems} />
      )}

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <FeatureCard to="/stats" title="Listening Stats" desc="See your top tracks, artists & habits." gradient="from-primary/40 to-card" />
        <FeatureCard to="/tournament" title="Tournament Mode" desc="Bracket battle your favorites." gradient="from-chart-3/40 to-card" />
        <FeatureCard to="/mood" title="Mood Playlists" desc="Describe a feeling, get a playlist." gradient="from-chart-4/40 to-card" />
      </section>
    </div>
  );
}
