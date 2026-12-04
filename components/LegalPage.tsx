type LegalPageProps = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <section className="relative pt-24 md:pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-[400px] bg-faint-grid opacity-30 pointer-events-none [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="wrap relative max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="display text-4xl md:text-5xl text-ink-900 tracking-tight mt-5 mb-4">
          {title}
        </h1>
        <p className="text-sm text-ink-500 mb-10">Última actualización: {updated}</p>

        <div className="text-ink-700 leading-relaxed [&_h2]:font-display [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-2xl [&_h2]:text-ink-900 [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-brand-500 [&_a:hover]:underline [&_strong]:text-ink-900">
          {children}
        </div>
      </div>
    </section>
  );
}
