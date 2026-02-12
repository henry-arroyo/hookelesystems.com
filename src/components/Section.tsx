import { useInView } from "../hooks/useInView";

interface SectionProps {
  id: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ id, title, children, className = "" }: SectionProps) {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      id={id}
      ref={ref}
      className={`py-20 md:py-28 ${className} ${inView ? "fade-in-visible" : "fade-in-hidden"}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        {title && (
          <h2 className="mb-12 text-center font-heading text-3xl font-bold text-brand-white md:text-4xl">
            {title}
            <span className="mx-auto mt-3 block h-1 w-16 rounded bg-brand-mint" />
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
