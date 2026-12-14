import { Button } from "./Button";
import { ContactForm } from "./ContactForm";
import { Rings } from "./Rings";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

type ServiceHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  highlights: { icon: LucideIcon; label: string }[];
  service?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
};

export function ServiceHero({
  eyebrow,
  title,
  description,
  highlights,
  service = "general",
  ctaPrimary = { label: "Pedir propuesta", href: "https://wa.me/5491157482035" },
  ctaSecondary = { label: "Cómo funciona", href: "#proceso" },
}: ServiceHeroProps) {
  return (
    <section className="relative pt-12 md:pt-16 pb-20 overflow-hidden bg-ink-50">
      <Rings className="absolute -right-32 -top-24 w-[560px] h-[560px] text-ink-900/10 pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6">
        <div className="grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-start">
          {/* Left: title + description */}
          <div className="reveal">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display text-4xl sm:text-5xl md:text-6xl text-ink-900 leading-[1.05] tracking-tight mt-6 mb-7">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-ink-500 max-w-2xl leading-relaxed mb-9">
              {description}
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <Button href={ctaPrimary.href} variant="primary" arrow>
                {ctaPrimary.label}
              </Button>
              <Button href={ctaSecondary.href} variant="ghost" arrow>
                {ctaSecondary.label}
              </Button>
            </div>

            {/* Highlights row */}
            <div className="flex flex-wrap gap-3">
              {highlights.map((h, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-ink-100 shadow-soft text-sm text-ink-700"
                >
                  <h.icon size={14} className="text-brand-500" />
                  {h.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: inline contact form */}
          <div className="relative lg:mt-4">
            <div className="bg-white rounded-3xl shadow-card border border-ink-100 p-7 md:p-8">
              <ContactForm
                service={service}
                title="Pedir propuesta"
                subtitle="Te respondemos de Lun a Vie · 9 a 17h."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
