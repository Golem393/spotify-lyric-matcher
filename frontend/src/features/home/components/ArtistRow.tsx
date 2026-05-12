import type { ArtistCard } from "../types";

export function ArtistRow({ title, items }: { title: string; items: ArtistCard[] }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold tracking-tight">{title}</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((a) => (
          <div key={a.id} className="cursor-pointer rounded-md bg-card/60 p-4 text-center transition-colors hover:bg-card">
            <img src={a.img} alt="" className="mx-auto mb-3 aspect-square w-full rounded-full object-cover" />
            <p className="truncate text-sm font-semibold">{a.name}</p>
            <p className="text-xs text-muted-foreground">Artist</p>
          </div>
        ))}
      </div>
    </section>
  );
}
