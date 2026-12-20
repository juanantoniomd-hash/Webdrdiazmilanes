import { createFileRoute, Link } from "@tanstack/react-router";

import { siteUrl } from "@/content/site";
import { LegalLayout, LegalSection, OwnerTable, OwnerValue } from "@/components/site/LegalLayout";

const title = "Aviso legal | Dr. Juan Antonio Díaz Milanés";
const description =
  "Aviso legal del sitio web del Dr. Juan Antonio Díaz Milanés: titular, datos profesionales, condiciones de uso y responsabilidad.";

export const Route = createFileRoute("/aviso-legal")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/aviso-legal` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/aviso-legal` }],
  }),
  component: AvisoLegal,
});

function AvisoLegal() {
  return (
    <LegalLayout
      title="Aviso legal"
      intro="Información general sobre el titular de este sitio web y las condiciones que regulan su uso."
    >
      <LegalSection title="1. Titular del sitio web">
        <p>
          En cumplimiento de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de
          comercio electrónico, se facilitan los datos identificativos del titular:
        </p>
        <OwnerTable />
        <p>
          <strong className="text-primary">Título académico:</strong> Licenciado en Medicina y Cirugía, expedido en
          España (Universidad de Sevilla). Especialista en Cirugía General y del Aparato Digestivo.
        </p>
        <p>
          El ejercicio de la profesión médica está sujeto a las normas de la Organización Médica Colegial de España,
          entre ellas su Código de Deontología Médica, disponible en{" "}
          <a href="https://www.cgcom.es" target="_blank" rel="noopener noreferrer">
            www.cgcom.es
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Objeto">
        <p>
          Este sitio web ofrece información sobre la actividad profesional del titular como especialista en Cirugía
          General y del Aparato Digestivo. El acceso es libre y gratuito e implica la aceptación de este aviso legal.
        </p>
      </LegalSection>

      <LegalSection title="3. Carácter informativo de los contenidos médicos">
        <p>
          Los contenidos sobre enfermedades, pruebas y tratamientos son de carácter general y divulgativo. No
          constituyen diagnóstico, consejo médico ni indicación de tratamiento, y no sustituyen en ningún caso la
          consulta con un profesional sanitario.
        </p>
        <p>
          Este sitio web no presta atención médica ni atiende urgencias. Ante una urgencia, acuda a un servicio de
          urgencias o llame al 112.
        </p>
      </LegalSection>

      <LegalSection title="4. Citas">
        <p>
          A través de este sitio web no se solicitan ni se gestionan citas. Las citas se piden directamente al centro
          sanitario en los teléfonos indicados, y es el centro quien confirma la disponibilidad, el horario y las
          condiciones económicas o de aseguradora.
        </p>
      </LegalSection>

      <LegalSection title="5. Propiedad intelectual">
        <p>
          Los textos, fotografías, diseño y demás contenidos de este sitio web pertenecen al titular o se utilizan con
          autorización. No se permite su reproducción, distribución o transformación con fines comerciales sin
          consentimiento previo y por escrito del titular.
        </p>
      </LegalSection>

      <LegalSection title="6. Enlaces a otros sitios">
        <p>
          Este sitio web contiene enlaces a páginas de terceros, como centros hospitalarios, medios de comunicación y
          redes sociales. El titular no controla esos sitios ni responde de sus contenidos o de sus políticas de
          privacidad.
        </p>
      </LegalSection>

      <LegalSection title="7. Responsabilidad">
        <p>
          El titular procura que la información publicada sea correcta y esté actualizada, pero no garantiza la
          ausencia de errores ni responde de las decisiones tomadas a partir de ella sin una valoración médica
          individual. Tampoco responde de interrupciones del servicio por causas ajenas a su control.
        </p>
      </LegalSection>

      <LegalSection title="8. Protección de datos">
        <p>
          El tratamiento de datos personales se explica en la{" "}
          <Link to="/politica-de-privacidad">política de privacidad</Link>.
        </p>
      </LegalSection>

      <LegalSection title="9. Legislación aplicable">
        <p>
          Este aviso legal se rige por la legislación española. Para cualquier consulta relacionada con él puede
          escribir a <OwnerValue field="email" />.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
