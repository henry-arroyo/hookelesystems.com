import Section from "./Section";

const services = [
  {
    title: "Cybersecurity & Compliance",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    items: [
      "Comprehensive Security Review",
      "Risk Assessment",
      "Prioritized Remediation Roadmap",
      "Compliance: HIPAA, PCI-DSS, SOC2, & more",
    ],
  },
  {
    title: "Infrastructure Audit",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z" />
      </svg>
    ),
    items: [
      "Current State Assessment",
      "Cost Optimization Analysis",
      "Architecture Review",
      "Future-Proof Recommendations",
    ],
  },
  {
    title: "Fractional CTO",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5m.75-9 3-3 2.148 2.148A12.061 12.061 0 0 1 16.5 7.605" />
      </svg>
    ),
    items: [
      "On-Demand CTO Expertise",
      "Strategic Technology Guidance",
      "Vendor Management",
      "Emergency Incident Response",
    ],
  },
];

export default function Services() {
  return (
    <Section id="services" title="Our Services" className="bg-brand-darker">
      <div className="grid gap-8 md:grid-cols-3">
        {services.map((s) => (
          <article
            key={s.title}
            className="group rounded-xl border border-brand-dark bg-brand-darkest/60 p-8 transition-all duration-300 hover:border-brand-mint/30 hover:shadow-lg hover:shadow-brand-mint/5"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-brand-mint-muted text-brand-mint">
              {s.icon}
            </div>
            <h3 className="mb-4 font-heading text-xl font-semibold text-brand-white">
              {s.title}
            </h3>
            <ul className="space-y-2.5">
              {s.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-brand-gray-light">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-mint"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
