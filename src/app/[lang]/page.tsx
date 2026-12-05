import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { assertLocale, getDictionary } from "@/i18n";
import { isCvAvailable } from "@/lib/cv";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);

  return (
    <>
      <Hero lang={lang} dict={dict.hero} cvAvailable={isCvAvailable()} />
      <About dict={dict.about} />
      <Experience lang={lang} dict={dict.experience} />
      <Skills lang={lang} dict={dict.skills} />
      <Projects lang={lang} dict={dict} />
      <Education lang={lang} dict={dict.education} />
      <Certifications dict={dict.certifications} />
      <Contact lang={lang} dict={dict.contact} />
    </>
  );
}
