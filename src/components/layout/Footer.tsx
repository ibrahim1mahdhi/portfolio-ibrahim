import Link from "next/link";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { activeSocials, personal, sectionIds } from "@/data/personal";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-border">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="font-semibold">{personal.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{personal.title[lang]}</p>
        </div>

        <nav aria-label={dict.footer.navLabel}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {sectionIds.map((id) => (
              <li key={id}>
                <Link href={href(lang, `#${id}`)} className="text-muted transition-colors hover:text-foreground">
                  {dict.nav[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-start gap-2">
          {activeSocials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-primary/60 hover:text-foreground"
            >
              <SocialIcon platform={social.platform} />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <p className="container-page py-6 font-mono text-xs text-subtle">
          © <CurrentYear /> {personal.name}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
