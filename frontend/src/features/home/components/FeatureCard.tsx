import { Link } from "@tanstack/react-router";

export function FeatureCard({
  to,
  title,
  desc,
  gradient,
}: {
  to: string;
  title: string;
  desc: string;
  gradient: string;
}) {
  return (
    <Link to={to} className={`block rounded-lg bg-gradient-to-br ${gradient} p-6 transition-transform hover:scale-[1.02]`}>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
    </Link>
  );
}
