import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { activeSocials, personal } from "@/data/personal";

export function Contact() {
  const channels = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Location", value: personal.location },
  ];

  return (
    <section id="contact" className="border-t border-border bg-surface/40 py-24 sm:py-32">
      <div className="container-page">
        <SectionTitle
          eyebrow="Contact"
          title="Let's work together"
          description="Open to opportunities in Odoo development, backend engineering and DevOps. The fastest way to reach me is by email."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
              {channels.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  {(() => {
                    const inner = (
                      <>
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-primary">
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-subtle">{label}</span>
                          <span className="block truncate text-sm font-medium">{value}</span>
                        </span>
                      </>
                    );
                    return href ? (
                      <a href={href} className="flex items-center gap-4 p-5 transition-colors hover:bg-surface-2">
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-5">{inner}</div>
                    );
                  })()}
                </li>
              ))}
              {activeSocials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 transition-colors hover:bg-surface-2"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-primary">
                      <SocialIcon platform={social.platform} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-subtle">{social.label}</span>
                      <span className="block truncate text-sm font-medium">
                        {social.url.replace(/^https?:\/\/(www\.)?/, "")}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
