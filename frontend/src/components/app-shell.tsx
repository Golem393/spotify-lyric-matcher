import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Home, BarChart3, Trophy, Sparkles, Library, Search, Play, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Heart, CheckCircle2 } from "lucide-react";
import type { ComponentType } from "react";
import { useSpotifyToken } from "@/hooks/use-spotify-token";

const navItems: { to: string; label: string; icon: ComponentType<{ className?: string }> }[] = [
  { to: "/", label: "Home", icon: Home },
  { to: "/stats", label: "Your Stats", icon: BarChart3 },
  { to: "/tournament", label: "Tournament", icon: Trophy },
  { to: "/mood", label: "Mood Playlist", icon: Sparkles },
];

export function AppShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const token = useSpotifyToken();

  return (
    <div className="flex h-screen w-full flex-col bg-background text-foreground">
      <div className="flex flex-1 gap-2 overflow-hidden p-2">
        {/* Sidebar */}
        <aside className="hidden w-64 flex-col gap-2 md:flex">
          <div className="rounded-lg bg-sidebar p-4">
            <div className="mb-6 flex items-center gap-2 px-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Play className="h-4 w-4 fill-current" />
              </div>
              <span className="text-lg font-bold">Soundwave</span>
            </div>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = pathname === item.to;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-4 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                      active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex-1 overflow-hidden rounded-lg bg-sidebar p-4">
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-3 text-sm font-semibold text-sidebar-foreground">
                <Library className="h-5 w-5" />
                Your Library
              </div>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="rounded-md bg-card p-3">
                <span className="font-semibold text-foreground">Connect Spotify</span>
                <br />
                Sign in to see your real library here.
              </p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto rounded-lg bg-gradient-to-b from-card to-background">
          <header className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-card/40 px-6 py-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full bg-background px-4 py-2 text-sm text-muted-foreground md:flex">
                <Search className="h-4 w-4" />
                <input
                  className="w-64 bg-transparent outline-none placeholder:text-muted-foreground"
                  placeholder="What do you want to play?"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              {token ? (
                <div className="flex items-center gap-2 rounded-full bg-sidebar-accent px-4 py-2 text-sm font-semibold text-sidebar-accent-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Connected
                </div>
              ) : (
                <button
                  onClick={() => (window.location.href = "/api/auth/login")}
                  className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  Connect Spotify
                </button>
              )}
            </div>
          </header>
          <div className="px-6 pb-10">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Now playing bar */}
      <footer className="flex h-20 shrink-0 items-center justify-between gap-4 border-t border-border bg-background px-4">
        <div className="flex w-1/4 items-center gap-3">
          <img src="https://picsum.photos/seed/now/80" alt="" className="h-14 w-14 rounded" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Blinding Lights</p>
            <p className="truncate text-xs text-muted-foreground">The Weeknd</p>
          </div>
          <Heart className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex flex-1 max-w-xl flex-col items-center gap-2">
          <div className="flex items-center gap-5 text-muted-foreground">
            <Shuffle className="h-4 w-4" />
            <SkipBack className="h-5 w-5" />
            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background">
              <Play className="h-4 w-4 fill-current" />
            </button>
            <SkipForward className="h-5 w-5" />
            <Repeat className="h-4 w-4" />
          </div>
          <div className="flex w-full items-center gap-2 text-xs text-muted-foreground">
            <span>1:24</span>
            <div className="relative h-1 flex-1 rounded-full bg-muted">
              <div className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-foreground" />
            </div>
            <span>3:20</span>
          </div>
        </div>
        <div className="flex w-1/4 items-center justify-end gap-2 text-muted-foreground">
          <Volume2 className="h-4 w-4" />
          <div className="h-1 w-24 rounded-full bg-muted">
            <div className="h-full w-2/3 rounded-full bg-foreground" />
          </div>
        </div>
      </footer>
    </div>
  );
}