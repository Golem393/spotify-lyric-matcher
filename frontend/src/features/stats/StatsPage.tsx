import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Clock, Flame, Music2 } from "lucide-react";
import { listeningByDay } from "@/lib/mock-data";
import { SummaryCard } from "./components/SummaryCard";
import { useQuery } from "@tanstack/react-query";
import { getTopTracks, getTopArtists } from "@/api/client";
import { useSpotifyToken } from "@/hooks/use-spotify-token";

export function StatsPage() {
  const token = useSpotifyToken();

  const { data: topTracks = [], isLoading: tracksLoading } = useQuery({
    queryKey: ["topTracks", token],
    queryFn: () => getTopTracks(token, "long_term", 10),
    enabled: !!token,
  });

  const { data: topArtists = [], isLoading: artistsLoading } = useQuery({
    queryKey: ["topArtists", token],
    queryFn: () => getTopArtists(token, "long_term", 6),
    enabled: !!token,
  });

  if (!token) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold tracking-tight">Connect your Spotify</h2>
        <p className="mt-2 text-muted-foreground">Sign in to view your personalized listening stats.</p>
        <button
          onClick={() => (window.location.href = "/api/auth/login")}
          className="mt-6 rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground hover:opacity-90"
        >
          Connect Spotify
        </button>
      </div>
    );
  }

  if (tracksLoading || artistsLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="text-muted-foreground animate-pulse text-lg">Loading your Spotify stats...</div>
      </div>
    );
  }

  return (
    <div className="space-y-10 pt-4">
      <div className="rounded-lg bg-gradient-to-b from-primary/30 to-transparent p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Profile</p>
        <h1 className="mt-2 text-5xl font-extrabold tracking-tight">Your Listening Stats</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last 4 weeks · 2,184 minutes · 312 tracks</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SummaryCard icon={Clock} label="Minutes listened" value="2,184" sub="this month" />
        <SummaryCard icon={Music2} label="Top genre" value="Indie Pop" sub="38% of plays" />
        <SummaryCard icon={Flame} label="Streak" value="14 days" sub="keep it going" />
      </div>

      <section>
        <h2 className="mb-4 text-2xl font-bold tracking-tight">Listening this week</h2>
        <div className="rounded-lg bg-card p-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={listeningByDay}>
                <XAxis dataKey="day" stroke="var(--muted-foreground)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: "var(--accent)", opacity: 0.3 }}
                  contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }}
                />
                <Bar dataKey="minutes" fill="var(--primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold tracking-tight">Top tracks (All time)</h2>
        <div className="overflow-hidden rounded-lg bg-card">
          {topTracks.map((t, i) => (
            <div key={t.id} className="flex items-center gap-4 px-4 py-3 hover:bg-accent/50">
              <span className="w-6 text-center text-sm text-muted-foreground">{i + 1}</span>
              <img src={t.album?.images?.[0]?.url || ""} alt="" className="h-10 w-10 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{t.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {t.artists.map((a) => a.name).join(", ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold tracking-tight">Top artists (All time)</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {topArtists.map((a, i) => (
            <div key={a.id} className="rounded-md bg-card/60 p-4 text-center hover:bg-card">
              <img src={a.images?.[0]?.url || ""} alt="" className="mx-auto mb-2 aspect-square w-full rounded-full object-cover" />
              <p className="truncate text-sm font-semibold">#{i + 1} {a.name}</p>
              <p className="text-xs text-muted-foreground">{a.followers?.total?.toLocaleString()} listeners</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
