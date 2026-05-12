import { useState } from "react";
import { Sparkles, Play, Plus } from "lucide-react";
import { moodLyrics } from "@/lib/mock-data";

const suggestions = ["Heartbreak", "Late-night drive", "Sunny morning", "Focus", "Hype", "Crying in the club"];

export function MoodPage() {
  const [mood, setMood] = useState("");
  const [generated, setGenerated] = useState<string | null>(null);

  const generate = () => {
    const m = mood.trim();
    if (!m) return;
    setGenerated(m);
  };

  const tracks = moodLyrics.default;

  return (
    <div className="space-y-8 pt-4">
      <div className="rounded-lg bg-gradient-to-b from-chart-4/30 to-transparent p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">AI Playlist</p>
        <h1 className="mt-2 text-5xl font-extrabold tracking-tight">Mood → Playlist</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Describe a mood, paste a sentence, or share what's on your mind. We'll match it to lyrics from your library.
        </p>
      </div>

      <div className="rounded-lg bg-card p-6">
        <textarea
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          placeholder="e.g. 'Driving home at 2am after a long week, headlights and rain'..."
          rows={4}
          className="w-full resize-none rounded-md bg-background p-4 text-sm outline-none ring-primary/40 focus:ring-2"
        />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setMood(s)}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:border-primary hover:text-foreground"
            >
              {s}
            </button>
          ))}
          <button
            onClick={generate}
            disabled={!mood.trim()}
            className="ml-auto inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            Generate playlist
          </button>
        </div>
      </div>

      {generated && (
        <section>
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Generated for your mood</p>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight">"{generated}"</h2>
              <p className="mt-1 text-sm text-muted-foreground">{tracks.length} tracks · matched on lyrics</p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
              <Play className="h-4 w-4 fill-current" />
              Play all
            </button>
          </div>
          <div className="overflow-hidden rounded-lg bg-card">
            {tracks.map((t, i) => (
              <div key={i} className="flex items-start gap-4 border-b border-border/50 px-4 py-3 last:border-0 hover:bg-accent/40">
                <span className="w-6 pt-1 text-center text-sm text-muted-foreground">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{t.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{t.artist}</p>
                  <p className="mt-1 text-xs italic text-primary/90">"{t.lyric}"</p>
                </div>
                <button className="text-muted-foreground hover:text-foreground">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
