import { createFileRoute } from "@tanstack/react-router";
import { TournamentPage } from "@/features/tournament";

export const Route = createFileRoute("/tournament")({
  head: () => ({
    meta: [
      { title: "Tournament Mode — Soundwave" },
      { name: "description", content: "Bracket battle: vote your favorite artists and tracks against each other." },
    ],
  }),
  component: TournamentPage,
});