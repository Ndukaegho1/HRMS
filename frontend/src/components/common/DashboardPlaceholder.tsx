interface DashboardPlaceholderProps {
  title: string;
  description: string;
}

export function DashboardPlaceholder({
  title,
  description
}: DashboardPlaceholderProps) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">{description}</p>
    </section>
  );
}

