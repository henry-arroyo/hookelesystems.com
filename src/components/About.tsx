import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="Who We Are">
      <div className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-brand-gray-light md:text-lg">
        <p>
          Ho&rsquo;okele Systems brings enterprise-grade technology leadership to organizations
          that need it&mdash;without the enterprise overhead. Over 15 years, we&rsquo;ve managed
          cloud infrastructure, security, and systems architecture for hundreds of organizations
          worldwide, from Fortune 500 companies to scaling startups to complex nonprofits.
        </p>
        <p>
          Most organizations face the same core problem: they need senior technical leadership,
          but can&rsquo;t justify (or don&rsquo;t want) a full-time executive hire. They&rsquo;re
          stuck between expensive consulting firms that over-engineer everything and junior
          contractors who can&rsquo;t see the strategic picture.
        </p>
        <p>
          We solve that. We assess what you have, identify what&rsquo;s actually broken (not
          just what looks messy), and build pragmatic solutions that work within your
          constraints&mdash;budget, team capacity, operational realities. No vendor sales
          pitches. No solutions looking for problems. No assuming you should architect like
          Google when you&rsquo;re running a 20-person operation.
        </p>
        <p>
          Our clients get access to a fractional CTO or infrastructure lead: someone who can
          evaluate cloud costs, assess security posture, modernize legacy systems, architect
          platform migrations, or provide strategic guidance through technology transitions. We
          show up, cut through the noise, and deliver solutions you can actually implement.
        </p>
        <p>
          We&rsquo;re based in Hawaii, working with organizations across sectors&mdash;technology,
          hospitality, government, professional services, healthcare, and more. We understand
          the constraints of operating in tight markets: limited local vendor options, budget
          scrutiny, and the need to make technology investments deliver measurable returns.
        </p>
        <p className="font-medium text-brand-white">
          Ho&rsquo;okele Systems exists because competent organizations shouldn&rsquo;t fail
          due to infrastructure problems that are entirely solvable. Let&rsquo;s solve them.
        </p>
      </div>
    </Section>
  );
}
