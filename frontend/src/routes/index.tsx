import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/features/home";

export const Route = createFileRoute("/")(  {
  head: () => ({
    meta: [
      { title: "Soundwave — Your music, smarter" },
      { name: "description", content: "Spotify-powered stats, tournaments, and AI mood playlists." },
    ],
  }),
  component: HomePage,
});
