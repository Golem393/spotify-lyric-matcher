import { useEffect, useMemo, useRef, useState } from "react";
import { Trophy, RotateCw, CheckCircle } from "lucide-react";
import { topArtists, topTracks } from "@/lib/mock-data";
import { Contender } from "./components/Contender";

type Mode = "artists" | "tracks";
type Item = { id: string; label: string; sub: string; img: string };

function buildItems(mode: Mode): Item[] {
  if (mode === "artists") {
    return topArtists.map((a) => ({ id: a.id, label: a.name, sub: "Artist", img: a.img }));
  }
  return topTracks.map((t) => ({ id: t.id, label: t.title, sub: t.artist, img: t.img }));
}

export function TournamentPage() {
  const [mode, setMode] = useState<Mode>("artists");
  const [round, setRound] = useState(0);
  const [matchIdx, setMatchIdx] = useState(0);
  const [bracket, setBracket] = useState<Item[][]>(() => [buildItems("artists")]);
  const [saved, setSaved] = useState(false);
  const savedRef = useRef(false);

  const current = bracket[round] ?? [];
  const totalRounds = useMemo(() => Math.ceil(Math.log2(bracket[0]?.length || 2)), [bracket]);
  const a = current[matchIdx * 2];
  const b = current[matchIdx * 2 + 1];
  const winner = current.length === 1 ? current[0] : null;

  // --- Persist the result when a winner is crowned -------------------------
  useEffect(() => {
    if (!winner || savedRef.current) return;
    savedRef.current = true;

    fetch("/api/tournament/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode,
        winner_id: winner.id,
        winner_label: winner.label,
        winner_img: winner.img,
        bracket_size: bracket[0]?.length ?? 0,
      }),
    })
      .then((res) => {
        if (res.ok) setSaved(true);
      })
      .catch(() => {
        // Silently fail — don't block the celebration screen
      });
  }, [winner, mode, bracket]);

  const reset = (m: Mode = mode) => {
    setMode(m);
    setBracket([buildItems(m)]);
    setRound(0);
    setMatchIdx(0);
    setSaved(false);
    savedRef.current = false;
  };

  const pick = (chosen: Item) => {
    const next = bracket.slice();
    const winners = next[round + 1] ? [...next[round + 1]] : [];
    winners.push(chosen);
    next[round + 1] = winners;

    const totalMatches = current.length / 2;
    if (matchIdx + 1 >= totalMatches) {
      setBracket(next);
      setRound(round + 1);
      setMatchIdx(0);
    } else {
      setBracket(next);
      setMatchIdx(matchIdx + 1);
    }
  };

  return (
    <div className="space-y-8 pt-4">
      <div className="rounded-lg bg-gradient-to-b from-chart-3/30 to-transparent p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tournament</p>
        <h1 className="mt-2 text-5xl font-extrabold tracking-tight">Bracket Battle</h1>
        <p className="mt-2 text-sm text-muted-foreground">Pick your favorite, round by round, until one is crowned.</p>
      </div>

      <div className="flex items-center justify-between">
        <div className="inline-flex rounded-full bg-card p-1">
          {(["artists", "tracks"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => reset(m)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize transition-colors ${
                mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <button
          onClick={() => reset()}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm font-semibold hover:bg-accent"
        >
          <RotateCw className="h-4 w-4" /> Reset
        </button>
      </div>

      {winner ? (
        <div className="flex flex-col items-center gap-6 rounded-lg bg-card p-12 text-center">
          <Trophy className="h-16 w-16 text-primary" />
          <p className="text-sm uppercase tracking-wider text-muted-foreground">Champion</p>
          <img src={winner.img} alt="" className="h-48 w-48 rounded-full object-cover shadow-2xl" />
          <div>
            <h2 className="text-4xl font-extrabold">{winner.label}</h2>
            <p className="mt-1 text-muted-foreground">{winner.sub}</p>
          </div>
          {saved && (
            <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <CheckCircle className="h-3.5 w-3.5 text-green-500" />
              Result saved
            </p>
          )}
          <button
            onClick={() => reset()}
            className="rounded-full bg-primary px-6 py-2 font-semibold text-primary-foreground hover:opacity-90"
          >
            Play again
          </button>
        </div>
      ) : (
        <>
          <p className="text-center text-sm text-muted-foreground">
            Round {round + 1} of {totalRounds} · Match {matchIdx + 1} of {current.length / 2}
          </p>
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
            <Contender item={a} onPick={() => a && pick(a)} />
            <div className="text-center text-2xl font-extrabold text-muted-foreground">VS</div>
            <Contender item={b} onPick={() => b && pick(b)} />
          </div>
        </>
      )}
    </div>
  );
}
