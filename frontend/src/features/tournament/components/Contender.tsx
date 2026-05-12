export function Contender({
  item,
  onPick,
}: {
  item?: { id: string; label: string; sub: string; img: string };
  onPick: () => void;
}) {
  if (!item) return <div />;
  return (
    <button
      onClick={onPick}
      className="group flex flex-col items-center gap-4 rounded-lg bg-card p-8 transition-all hover:scale-[1.02] hover:bg-accent"
    >
      <img src={item.img} alt="" className="h-48 w-48 rounded-lg object-cover shadow-xl" />
      <div className="text-center">
        <h3 className="text-2xl font-bold">{item.label}</h3>
        <p className="text-sm text-muted-foreground">{item.sub}</p>
      </div>
      <span className="rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100">
        Vote
      </span>
    </button>
  );
}
