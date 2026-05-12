import { createFileRoute } from "@tanstack/react-router";
import { MoodPage } from "@/features/mood";

export const Route = createFileRoute("/mood")({
  head: () => ({
    meta: [
      { title: "Mood Playlist — Soundwave" },
      { name: "description", content: "Describe a mood or sentence and get a playlist that matches the vibe and lyrics." },
    ],
  }),
  component: MoodPage,
});