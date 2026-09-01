import { useTranslations } from "next-intl";
import { NodeNetwork } from "@/components/ui/NodeNetwork";

export function Hero() {
  const t = useTranslations("hero");
  const tags = t.raw("tags") as string[];
  const headline = t.raw("headline") as string[];

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[var(--color-graphite)]">
      <div className="absolute inset-0">
        <NodeNetwork density={70} interactive opacity={0.85} />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, var(--color-graphite) 0%, rgba(21,24,28,0.55) 42%, transparent 68%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24">
        <div className="flex max-w-xl flex-col items-start gap-8">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--color-line-dark)] px-3 py-1 text-xs text-[var(--color-muted-on-dark)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl">
            {headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="max-w-md text-base leading-relaxed text-[var(--color-muted-on-dark)]">
            {t("sub")}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-signal)] hover:text-white"
            >
              {t("ctaProjects")}
            </a>
            <a
              href="#partnership"
              className="rounded-full border border-[var(--color-line-dark)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[var(--color-signal)] hover:text-[var(--color-signal)]"
            >
              {t("ctaPartner")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
