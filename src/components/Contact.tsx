import { useState } from "react";
import Section from "./Section";
import ContactModal from "./ContactModal";

export default function Contact() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Section id="contact" title="Get In Touch" className="bg-brand-darker">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-10 text-lg text-brand-gray-light">
          Ready to solve your infrastructure challenges? Let&rsquo;s talk.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {/* Phone */}
          <a
            href="tel:+18084198760"
            className="group flex flex-col items-center gap-3 rounded-xl border border-brand-dark bg-brand-darkest/60 p-6 transition-all hover:border-brand-mint/30"
          >
            <svg
              className="h-6 w-6 text-brand-mint"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
              />
            </svg>
            <span className="text-sm font-medium text-brand-gray-light group-hover:text-brand-mint">
              (808) 419-8760
            </span>
          </a>

          {/* Email */}
          <a
            href="mailto:henry@hookelesystems.com"
            className="group flex flex-col items-center gap-3 rounded-xl border border-brand-dark bg-brand-darkest/60 p-6 transition-all hover:border-brand-mint/30"
          >
            <svg
              className="h-6 w-6 text-brand-mint"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
              />
            </svg>
            <span className="text-sm font-medium text-brand-gray-light group-hover:text-brand-mint">
              henry@hookelesystems.com
            </span>
          </a>

          {/* Website */}
          <a
            href="https://hookelesystems.com"
            className="group flex flex-col items-center gap-3 rounded-xl border border-brand-dark bg-brand-darkest/60 p-6 transition-all hover:border-brand-mint/30 sm:col-span-2 md:col-span-1"
          >
            <svg
              className="h-6 w-6 text-brand-mint"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
              />
            </svg>
            <span className="text-sm font-medium text-brand-gray-light group-hover:text-brand-mint">
              hookelesystems.com
            </span>
          </a>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="mt-10 inline-block rounded-md bg-brand-mint px-8 py-3.5 text-base font-semibold text-brand-darkest shadow-lg shadow-brand-mint/20 transition-all hover:bg-brand-mint-bright hover:shadow-brand-mint/30"
        >
          Schedule a Consultation
        </button>
      </div>

      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </Section>
  );
}
