import { createFileRoute } from "@tanstack/react-router";

import { Contact, SiteFooter } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import {
  Activity_,
  Approach,
  Career,
  Conditions,
  Endoanal,
  Intro,
  Profile,
  Research,
  Specialties,
} from "@/components/site/Sections";
import { SiteHeader } from "@/components/site/SiteHeader";
import { siteUrl } from "@/content/site";

const title = "Dr. Juan Antonio Díaz Milanés | Cirujano digestivo y coloproctólogo en León";
const description =
  "Cirugía General y del Aparato Digestivo en León, con especial dedicación a la coloproctología y a la cirugía laparoscópica. Consulta en HM Regla.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/` }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-background focus:p-3"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <Intro />
        <Specialties />
        <Conditions />
        <Approach />
        <Profile />
        <Career />
        <Endoanal />
        <Activity_ />
        <Research />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
