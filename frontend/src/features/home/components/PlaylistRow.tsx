import { Play } from "lucide-react";
import type { PlaylistCard } from "../types";

export function PlaylistRow({ title, items }: { title: string; items: PlaylistCard[] }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold tracking-tight">{title}</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((p) => (
          <div key={p.id} className="group cursor-pointer rounded-md bg-card/60 p-4 transition-colors hover:bg-card">
            <div className="relative mb-3">
              <img src={p.img} alt="" className="aspect-square w-full rounded-md object-cover shadow-lg" />
              <button className="absolute bottom-2 right-2 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg transition-all group-hover:translate-y-0 group-hover:opacity-100">
                <Play className="h-4 w-4 fill-current" />
              </button>
            </div>
            <p className="truncate text-sm font-semibold">{p.title}</p>
            <p className="line-clamp-2 text-xs text-muted-foreground">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
