import { createFileRoute } from "@tanstack/react-router";
import { StatsPage } from "@/features/stats";

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [
      { title: "Your Listening Stats — Soundwave" },
      { name: "description", content: "Top tracks, top artists, and listening habits at a glance." },
    ],
  }),
  component: StatsPage,
});