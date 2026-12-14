import { Button } from "./Button";

type CTASectionProps = {
  title: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export function CTASection({
  title,
  description,
  primaryCta = { label: "Hablar con alguien", href: "#contacto" },
  secondaryCta,
}: CTASectionProps) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-3xl bg-brand-50 border border-ink-100 p-10 md:p-16">
          <div className="relative max-w-2xl">
            <h2 className="display text-3xl md:text-[2.5rem] mb-5 leading-tight text-ink-900">
              {title}
            </h2>
            {description && (
              <p className="text-lg text-ink-500 mb-8 leading-relaxed">
                {description}
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              <Button href={primaryCta.href} variant="primary" arrow className="!bg-ink-900 !text-white hover:!bg-ink-700">
                {primaryCta.label}
              </Button>
              {secondaryCta && (
                <Button href={secondaryCta.href} variant="ghost" arrow className="!text-ink-700 hover:!text-brand-500">
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
