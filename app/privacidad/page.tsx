import { LegalPage } from "@/components/LegalPage";

export const metadata = {
  title: "Política de Privacidad — Impulso Digital",
  description: "Cómo recopilamos, utilizamos, almacenamos y protegemos la información obtenida a través de nuestro sitio web y de nuestra plataforma de reportes.",
};

const EMAIL = "gestion@impulsodigitalweb.com.ar";

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de Privacidad" updated="Diciembre de 2026">
      <p>
        En Impulso Digital (<a href="https://impulsodigitalweb.com.ar">https://impulsodigitalweb.com.ar</a>),
        valoramos y respetamos la privacidad de nuestros clientes y usuarios. Esta Política de
        Privacidad describe cómo recopilamos, utilizamos, almacenamos y protegemos la información
        obtenida a través de nuestro sitio web y de nuestra plataforma interna de reportes y gestión
        de campañas.
      </p>

      <h2>1. Información que recopilamos</h2>
      <p>Dependiendo del uso que hagas de nuestros servicios, podemos recopilar:</p>
      <ul>
        <li>
          <strong>Datos de contacto y cuenta:</strong> Nombre, correo electrónico, nombre de la
          empresa y credenciales de acceso al panel de reportes.
        </li>
        <li>
          <strong>Datos de plataformas publicitarias y analítica (APIs):</strong> Previa
          autorización expresa, accedemos mediante APIs oficiales (como Google Ads API, Google
          Analytics Data API, Google Analytics Admin API, Google Tag Manager API y Meta Marketing
          API) a métricas de rendimiento publicitario y web, incluyendo impresiones, clics, costos,
          conversiones, estructura de campañas, anuncios y estadísticas de tráfico, así como a la
          configuración de medición de cada cuenta (acciones de conversión, eventos clave y
          etiquetas).
        </li>
      </ul>

      <h2>2. Cómo utilizamos la información</h2>
      <p>Utilizamos los datos recopilados exclusivamente para:</p>
      <ul>
        <li>Mostrar métricas y reportes de rendimiento en el panel privado de cada cliente.</li>
        <li>
          Analizar el desempeño de campañas publicitarias y sitios web, incluyendo análisis
          asistidos por herramientas de inteligencia artificial para generar recomendaciones de
          optimización.
        </li>
        <li>
          Administrar, crear y optimizar campañas publicitarias en nombre de los clientes que
          contrataron nuestros servicios de gestión.
        </li>
        <li>
          Crear, modificar y verificar la configuración de medición (acciones de conversión de
          Google Ads, eventos clave de Google Analytics y etiquetas, activadores y variables de
          Google Tag Manager) de las cuentas de los clientes que contrataron nuestros servicios de
          gestión.
        </li>
        <li>
          Aplicar los cambios anteriores únicamente a través del personal autorizado de Impulso
          Digital, que revisa y confirma cada modificación antes de ejecutarla, incluso cuando fue
          sugerida por una herramienta de inteligencia artificial. Los clientes acceden al panel
          solo en modo consulta.
        </li>
        <li>Brindar soporte técnico y comunicarnos respecto al servicio contratado.</li>
      </ul>

      <h2>3. Cumplimiento con las Políticas de Datos de Google</h2>
      <p>
        El uso y la transferencia de información recibida desde las APIs de Google por parte de
        nuestra aplicación cumple con la Política de Datos de Usuario de los Servicios de API de
        Google (Google API Services User Data Policy), incluidos los requisitos de Uso Limitado
        (Limited Use).
      </p>
      <ul>
        <li>
          No vendemos, alquilamos ni compartimos los datos obtenidos de Google Ads o Google
          Analytics con terceros con fines comerciales o publicitarios ajenos al cliente propietario
          de la cuenta.
        </li>
        <li>
          Los datos de Google no se utilizan para entrenar modelos públicos de inteligencia
          artificial de terceros.
        </li>
      </ul>

      <h2>4. Almacenamiento y seguridad</h2>
      <p>
        Los datos de rendimiento se almacenan en servidores privados protegidos mediante cifrado en
        tránsito (HTTPS/TLS), control de acceso por usuario y separación lógica por cliente. Solo el
        personal autorizado de Impulso Digital y el cliente titular de la cuenta pueden acceder a
        sus métricas correspondientes.
      </p>

      <h2>5. Retención y eliminación de datos</h2>
      <p>
        Conservamos los datos históricos mientras exista una relación comercial activa o mientras el
        cliente mantenga vinculado su acceso. En cualquier momento, el usuario o cliente puede:
      </p>
      <ul>
        <li>
          Revocar el acceso de nuestra aplicación desde la configuración de seguridad de su cuenta
          de Google o de su Portafolio Comercial de Meta.
        </li>
        <li>
          Solicitar la eliminación total de sus datos almacenados en nuestros servidores enviando un
          correo a <a href={`mailto:${EMAIL}`}>{EMAIL}</a> con el asunto &quot;Solicitud de
          eliminación de datos&quot;. Procesaremos la baja en un plazo máximo de 15 días hábiles.
        </li>
      </ul>

      <h2>6. Contacto</h2>
      <p>
        Si tienes consultas sobre esta Política de Privacidad o el tratamiento de tus datos, puedes
        escribirnos a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
