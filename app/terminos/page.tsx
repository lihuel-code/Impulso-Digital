import { LegalPage } from "@/components/LegalPage";

export const metadata = {
  title: "Términos y Condiciones — Impulso Digital",
  description: "Condiciones de acceso y uso del sitio web y de la plataforma de reportes y gestión de Impulso Digital.",
};

const EMAIL = "gestion@impulsodigitalweb.com.ar";

export default function TerminosPage() {
  return (
    <LegalPage title="Términos y Condiciones" updated="Diciembre de 2026">
      <p>
        El acceso y uso del sitio web{" "}
        <a href="https://impulsodigitalweb.com.ar">https://impulsodigitalweb.com.ar</a> y de la
        plataforma de reportes y gestión de Impulso Digital están sujetos a los siguientes Términos
        y Condiciones.
      </p>

      <h2>1. Objeto del servicio</h2>
      <p>
        Impulso Digital ofrece servicios de marketing digital, gestión de campañas publicitarias,
        desarrollo web y automatización, junto con una plataforma web de visualización de métricas y
        reportes destinada exclusivamente a sus clientes y equipo interno. A través de esa misma
        plataforma, el equipo de Impulso Digital puede además administrar las campañas
        publicitarias y la configuración de medición (conversiones, eventos y etiquetas) de los
        clientes que contrataron el servicio de gestión.
      </p>

      <h2>2. Acceso y uso de la plataforma</h2>
      <ul>
        <li>
          El acceso al panel de reportes es personal, intransferible y está limitado a las cuentas
          autorizadas por Impulso Digital.
        </li>
        <li>
          Los usuarios de clientes acceden al panel en modo consulta. Las funciones que modifican
          campañas, conversiones o etiquetas están reservadas al equipo de Impulso Digital, y cada
          cambio se revisa y confirma antes de aplicarse y queda registrado.
        </li>
        <li>
          El usuario es responsable de mantener la confidencialidad de sus credenciales de inicio de
          sesión y de notificar de inmediato cualquier uso no autorizado.
        </li>
        <li>
          Queda prohibido intentar acceder a datos de otros clientes, realizar ingeniería inversa
          sobre la plataforma o utilizar el sistema para fines ilícitos.
        </li>
      </ul>

      <h2>3. Integración con servicios de terceros</h2>
      <p>
        La plataforma se conecta mediante APIs oficiales a servicios de terceros (incluyendo Google
        Ads, Google Analytics, Google Tag Manager y Meta Ads). Impulso Digital no es responsable por interrupciones,
        cambios de políticas, límites de cuota o demoras en la disponibilidad de datos originadas
        directamente en dichas plataformas externas.
      </p>

      <h2>4. Propiedad intelectual</h2>
      <p>
        El diseño, código fuente, interfaz, marca y contenidos propios de impulsodigitalweb.com.ar y
        su panel de reportes pertenecen a Impulso Digital. Los datos comerciales y publicitarios
        mostrados en los reportes siguen siendo propiedad exclusiva de cada cliente.
      </p>

      <h2>5. Limitación de responsabilidad</h2>
      <p>
        Los reportes, métricas y sugerencias de optimización mostrados en la plataforma tienen
        carácter informativo y operativo. Impulso Digital no garantiza resultados comerciales
        específicos derivados de factores externos del mercado o cambios en los algoritmos de las
        plataformas publicitarias.
      </p>

      <h2>6. Modificaciones y contacto</h2>
      <p>
        Impulso Digital podrá actualizar estos Términos y Condiciones cuando incorpore nuevas
        funcionalidades o por cambios regulatorios. Las modificaciones entrarán en vigencia a partir
        de su publicación en esta página. Para consultas, contáctanos en{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
