import { createFileRoute, Link } from "@tanstack/react-router";

import { siteUrl } from "@/content/site";
import { LegalLayout, LegalSection, OwnerTable, OwnerValue } from "@/components/site/LegalLayout";

const title = "Política de privacidad | Dr. Juan Antonio Díaz Milanés";
const description =
  "Política de privacidad del sitio web del Dr. Juan Antonio Díaz Milanés: responsable, datos que se tratan, estadísticas de visitas y derechos.";

export const Route = createFileRoute("/politica-de-privacidad")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/politica-de-privacidad` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/politica-de-privacidad` }],
  }),
  component: PoliticaPrivacidad,
});

function PoliticaPrivacidad() {
  return (
    <LegalLayout
      title="Política de privacidad"
      intro="Qué datos personales se tratan al visitar este sitio web, con qué finalidad y cómo puede ejercer sus derechos."
    >
      <LegalSection title="1. Responsable del tratamiento">
        <OwnerTable />
      </LegalSection>

      <LegalSection title="2. Qué datos se tratan y para qué">
        <p>
          Este sitio web no tiene formularios, no permite crear cuentas y no recoge datos de salud. No envíe informes
          ni datos clínicos a través de canales no seguros.
        </p>
        <ul>
          <li>
            <strong className="text-primary">Si nos escribe por correo electrónico</strong> a{" "}
            <OwnerValue field="email" />, se tratarán su nombre, su dirección de correo y el contenido del mensaje con
            la única finalidad de responderle. La base legal es su consentimiento al enviar el mensaje.
          </li>
          <li>
            <strong className="text-primary">Si pide cita por teléfono</strong>, lo hace directamente con el centro
            sanitario. Es el centro quien recoge y trata sus datos, conforme a su propia política de privacidad.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Estadísticas de visitas">
        <p>
          Este sitio web utiliza la analítica de visitas de Lovable, la plataforma en la que está alojado. Esta
          analítica no usa cookies, no guarda nada en su dispositivo, no conserva direcciones IP y no identifica a los
          visitantes. Lovable recoge estos datos para nosotros. La{" "}
          <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">
            política de privacidad de Lovable
          </a>{" "}
          explica cómo los trata.
        </p>
        <p>Los datos que registra en este sitio son:</p>
        <ul>
          <li>las páginas visitadas y la página desde la que llegó;</li>
          <li>el país, el navegador, el sistema operativo y el tipo de dispositivo;</li>
          <li>el tiempo de permanencia, la velocidad de carga de las páginas y los errores;</li>
          <li>los botones y enlaces en los que se hace clic.</li>
        </ul>
        <p>
          Registramos los clics de todos los visitantes, salvo que su navegador envíe una señal de Control Global de
          Privacidad (Global Privacy Control). Contamos estadísticas básicas de visita de todos los visitantes: páginas
          visitadas, tiempo en la página, velocidad de carga y errores. Esto no usa cookies y no le identifica.
        </p>
        <p>Los datos detallados se conservan 90 días y los resúmenes diarios, un año.</p>
      </LegalSection>

      <LegalSection title="4. Cookies">
        <p>
          Nuestro proveedor de alojamiento instala una única cookie estrictamente necesaria. Sirve para que todas las
          páginas que usted carga procedan de la misma versión del sitio. Puede consultar más información en la{" "}
          <Link to="/politica-de-cookies">política de cookies</Link>. No contiene información sobre usted y caduca
          en un máximo de 7 días.
        </p>
        <p>Este sitio web no utiliza cookies publicitarias ni de seguimiento.</p>
      </LegalSection>

      <LegalSection title="5. Servicios de terceros">
        <ul>
          <li>
            <strong className="text-primary">Tipografías de Google Fonts.</strong> Las letras de este sitio se
            descargan desde servidores de Google. Para ello su navegador se conecta a Google, que recibe su dirección
            IP y datos técnicos del navegador. No se instalan cookies por este motivo.
          </li>
          <li>
            <strong className="text-primary">Enlaces externos.</strong> Los enlaces a Instagram, LinkedIn, HM
            Hospitales y Quirónsalud le llevan a sitios ajenos, con sus propias políticas de privacidad. No se
            comparte ningún dato con ellos hasta que usted pulsa el enlace.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Conservación y destinatarios">
        <p>
          Los mensajes recibidos por correo electrónico se conservan el tiempo necesario para atender su consulta. No
          se ceden datos a terceros, salvo obligación legal, ni se elaboran perfiles.
        </p>
      </LegalSection>

      <LegalSection title="7. Sus derechos">
        <p>
          Puede solicitar el acceso a sus datos, su rectificación o supresión, la limitación u oposición a su
          tratamiento y su portabilidad, así como retirar su consentimiento, escribiendo a{" "}
          <OwnerValue field="email" />.
        </p>
        <p>
          Si considera que sus datos no se han tratado correctamente, puede presentar una reclamación ante la Agencia
          Española de Protección de Datos (
          <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
            www.aepd.es
          </a>
          ).
        </p>
      </LegalSection>

      <LegalSection title="8. Cambios en esta política">
        <p>
          Esta política puede actualizarse si cambian los servicios del sitio web o la normativa. Puede consultar
          también el <Link to="/aviso-legal">aviso legal</Link>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
