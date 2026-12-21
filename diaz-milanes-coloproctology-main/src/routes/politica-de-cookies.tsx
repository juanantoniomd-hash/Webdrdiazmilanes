import { createFileRoute, Link } from "@tanstack/react-router";

import { siteUrl } from "@/content/site";
import { LegalLayout, LegalSection, OwnerValue } from "@/components/site/LegalLayout";

const title = "Política de cookies | Dr. Juan Antonio Díaz Milanés";
const description =
  "Información sobre el uso de cookies y tecnologías similares en el sitio web del Dr. Juan Antonio Díaz Milanés.";

export const Route = createFileRoute("/politica-de-cookies")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/politica-de-cookies` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/politica-de-cookies` }],
  }),
  component: PoliticaCookies,
});

function PoliticaCookies() {
  return (
    <LegalLayout
      title="Política de cookies"
      intro="Esta política explica qué cookies y tecnologías similares puede utilizar este sitio web, para qué sirven y cómo puede gestionarlas."
    >
      <LegalSection title="1. Responsable del sitio web">
        <p>
          El responsable de este sitio web es <OwnerValue field="fullName" />. Puede consultar el resto de datos de
          identificación y contacto en el <Link to="/aviso-legal">aviso legal</Link>.
        </p>
      </LegalSection>

      <LegalSection title="2. ¿Qué son las cookies?">
        <p>
          Las cookies son pequeños archivos o identificadores que un sitio web puede guardar en el navegador o
          dispositivo del visitante. Permiten, por ejemplo, mantener una sesión, recordar preferencias o medir el uso
          de una página. También existen tecnologías similares con funciones equivalentes.
        </p>
      </LegalSection>

      <LegalSection title="3. Cookies utilizadas en este sitio">
        <p>
          De acuerdo con la configuración actual descrita para este sitio web, el proveedor de alojamiento puede
          instalar una cookie técnica estrictamente necesaria para mantener la coherencia de la versión del sitio que
          recibe el navegador. Su duración máxima indicada es de siete días. Esta cookie no se utiliza para crear
          perfiles, realizar publicidad ni hacer seguimiento de la navegación.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-y border-border">
                <th className="py-3 pr-4 font-semibold text-primary">Tipo</th>
                <th className="py-3 pr-4 font-semibold text-primary">Finalidad</th>
                <th className="py-3 font-semibold text-primary">Duración indicada</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border align-top">
                <td className="py-3 pr-4">Técnica / necesaria</td>
                <td className="py-3 pr-4">Mantener la entrega coherente de la versión del sitio web.</td>
                <td className="py-3">Máximo 7 días</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          No se utilizan cookies propias de analítica, publicidad, redes sociales ni seguimiento según la configuración
          descrita. La analítica de visitas de la plataforma de alojamiento indicada en la política de privacidad no
          utiliza cookies.
        </p>
        <p>
          El nombre técnico, el dominio y los atributos concretos de la cookie pueden depender del proveedor y de la
          configuración efectiva del alojamiento. Deben comprobarse en el dominio y servidor definitivos antes de
          publicar esta política como versión final.
        </p>
      </LegalSection>

      <LegalSection title="4. Cookies de terceros y enlaces externos">
        <p>
          Este sitio puede cargar tipografías desde Google Fonts y contiene enlaces a servicios externos, como Instagram,
          LinkedIn y centros sanitarios. La mera presencia de un enlace externo no instala por sí misma cookies de ese
          tercero; al acceder a su página, se aplicarán sus propias políticas de cookies y privacidad.
        </p>
      </LegalSection>

      <LegalSection title="5. Cómo puede gestionar o bloquear las cookies">
        <p>
          Puede permitir, bloquear o eliminar las cookies desde las opciones de privacidad y seguridad de su navegador.
          Si bloquea las cookies técnicas estrictamente necesarias, algunas funciones o la correcta carga del sitio
          podrían verse afectadas.
        </p>
        <ul>
          <li>
            <a href="https://support.google.com/chrome/answer/95647?hl=es" target="_blank" rel="noopener noreferrer">
              Gestionar cookies en Google Chrome
            </a>
          </li>
          <li>
            <a href="https://support.mozilla.org/es/kb/proteccion-mejorada-contra-rastreo-firefox-escritorio" target="_blank" rel="noopener noreferrer">
              Gestionar cookies en Mozilla Firefox
            </a>
          </li>
          <li>
            <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">
              Gestionar cookies en Safari
            </a>
          </li>
          <li>
            <a href="https://support.microsoft.com/es-es/microsoft-edge" target="_blank" rel="noopener noreferrer">
              Gestionar cookies en Microsoft Edge
            </a>
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Actualizaciones de esta política">
        <p>
          Esta política podrá modificarse si cambia la tecnología utilizada, el proveedor de alojamiento o la normativa
          aplicable. La fecha de actualización que figura al inicio de esta página identifica la versión vigente.
          Para más información sobre el tratamiento de datos personales, consulte la{" "}
          <Link to="/politica-de-privacidad">política de privacidad</Link>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
