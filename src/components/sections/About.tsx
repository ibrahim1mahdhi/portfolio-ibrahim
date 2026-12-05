import { Boxes, Cloud, Database, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const pillars = [
  {
    icon: Boxes,
    title: "ERP & business applications",
    text: "Odoo modules built with Python, XML, OWL and QWeb, shaped around real business processes.",
  },
  {
    icon: Database,
    title: "Backend engineering",
    text: "REST APIs, authentication, real-time features and PostgreSQL data models with Python and Node.js.",
  },
  {
    icon: Cloud,
    title: "DevOps & cloud",
    text: "Containerized services, CI/CD automation and Linux environments, with Oracle Cloud foundations.",
  },
  {
    icon: ShieldCheck,
    title: "Networks & security",
    text: "A communications and networks engineering background: routing, switching, diagnostics and security.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionTitle eyebrow="About" title="Engineering software for real business problems" />

        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted">
            <p>
              I&apos;m a software engineer with an engineering degree in{" "}
              <span className="text-foreground">Communications and Networks</span> from ENIG. Today I work as an{" "}
              <span className="text-foreground">Odoo developer</span>, designing and customizing ERP modules that
              translate business requirements into reliable, maintainable software.
            </p>
            <p>
              My day-to-day stack is <span className="text-foreground">Python and PostgreSQL</span>, with XML, OWL and
              QWeb on the Odoo side. I also build backend services with Node.js, Express and TypeScript — REST APIs, JWT
              authentication, Prisma and real-time communication with Socket.IO.
            </p>
            <p>
              Beyond application code, I&apos;m investing in <span className="text-foreground">DevOps and cloud</span>{" "}
              practices — Docker, CI/CD and Linux — and I keep a strong interest in{" "}
              <span className="text-foreground">cybersecurity</span>, rooted in my network engineering training, and in{" "}
              <span className="text-foreground">data science</span>, from classical machine learning to LLM-based
              systems.
            </p>
          </Reveal>

          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {pillars.map((pillar, i) => (
              <Reveal as="li" key={pillar.title} delay={i * 0.06} className="bg-surface p-6">
                <pillar.icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-medium">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
