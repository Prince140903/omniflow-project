import Link from "next/link";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
}

export default function CTASection({
  title = "Ready to Optimize Your Operations?",
  subtitle = "Contact our team to discuss your pump and energy solutions requirements. We provide comprehensive consultation and custom solutions tailored to your needs.",
  primaryAction = { label: "Contact Us", href: "/contact/" },
  secondaryAction,
}: CTASectionProps) {
  return (
    <section className="bg-primary-900 text-white">
      <div className="container-wide py-16 md:py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">{title}</h2>
        <p className="text-base text-primary-200 max-w-2xl mx-auto mb-8">{subtitle}</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href={primaryAction.href}
            className="inline-flex items-center gap-2 bg-accent-yellow hover:bg-accent-yellow/90 text-primary-900 font-semibold px-8 py-4 rounded transition-all hover:scale-105"
          >
            {primaryAction.label}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
          {secondaryAction && (
            <Link
              href={secondaryAction.href}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded border border-white/30 transition-all hover:scale-105"
            >
              {secondaryAction.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
