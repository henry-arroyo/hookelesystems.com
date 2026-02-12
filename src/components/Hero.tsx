export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-darkest"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 via-transparent to-brand-darkest" />

      {/* Decorative accent circles */}
      <div className="absolute -left-32 top-1/4 h-64 w-64 rounded-full bg-brand-mint/5 blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-brand-mint/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h1 className="font-heading text-5xl font-extrabold leading-tight tracking-tight text-brand-white sm:text-6xl md:text-7xl">
          HO&rsquo;OKELE
          <br />
          SYSTEMS
        </h1>

        <p className="mt-4 text-lg font-medium tracking-widest text-brand-mint">
          IT Infrastructure&ensp;&middot;&ensp;Cybersecurity&ensp;&middot;&ensp;Fractional CTO
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-xl text-brand-gray-light md:text-2xl">
          Enterprise Technical Expertise for Maui Businesses
        </p>

        <a
          href="#contact"
          className="mt-10 inline-block rounded-md bg-brand-mint px-8 py-3.5 text-base font-semibold text-brand-darkest shadow-lg shadow-brand-mint/20 transition-all hover:bg-brand-mint-bright hover:shadow-brand-mint/30"
        >
          Schedule a Consultation
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-brand-gray/40 p-1">
          <div className="h-1.5 w-1 animate-bounce rounded-full bg-brand-mint" />
        </div>
      </div>
    </section>
  );
}
