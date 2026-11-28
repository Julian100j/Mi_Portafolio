import {
  ArrowDownRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ClipboardList,
  Cloud,
  FileSpreadsheet,
  LayoutTemplate,
  Sparkles,
  UserRound,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';

const services = [
  {
    icon: BriefcaseBusiness,
    title: 'Sitios web para empresas',
    description: 'Presenta tu negocio, muestra tus productos o servicios y facilita que tus clientes te contacten.',
  },
  {
    icon: UserRound,
    title: 'Portafolios y páginas personales',
    description: 'Reúne tu perfil, proyectos y experiencia en un sitio que puedas compartir con clientes o reclutadores.',
  },
  {
    icon: LayoutTemplate,
    title: 'Páginas de lanzamiento',
    description: 'Da a conocer un producto, servicio o evento con una página enfocada en recibir consultas o inscripciones.',
  },
  {
    icon: ClipboardList,
    title: 'Sistemas web para pequeños negocios',
    description: 'Organiza tareas como registrar asistencia, gestionar personas y consultar reportes desde una aplicación web.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Paneles e informes en Power BI',
    description: 'Visualiza tus registros con gráficos, filtros e indicadores para seguir resultados y comparar periodos.',
  },
  {
    icon: Cloud,
    title: 'Publicación y mantenimiento web',
    description: 'Publica tu sitio, conecta tu dominio y solicita ajustes puntuales de contenido, diseño o funcionamiento.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Automatizaciones sencillas con Excel y Python',
    description: 'Ahorra tiempo en tareas repetitivas como ordenar datos, consolidar archivos o preparar reportes básicos.',
  },
  {
    icon: Sparkles,
    title: 'Análisis de datos con apoyo de IA',
    description: 'Explora tus datos con apoyo de inteligencia artificial para detectar patrones, resumir hallazgos y comunicarlos con gráficos.',
  },
];

export default function Services() {
  return (
    <section className="section section-pad" id="servicios" aria-labelledby="servicios-titulo">
      <div className="container">
        <SectionTitle headingId="servicios-titulo" eyebrow="Servicios" title="Desarrollo web y análisis de datos" description="Diseño y desarrollo páginas web para personas y empresas. También creo sistemas, reportes y automatizaciones sencillas para el día a día de tu negocio." />
        <div className="skills-grid">
          {services.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={(index % 3) * .06}>
              <article className="service-card">
                <Icon size={24} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <a className="button button-primary services-contact" href="#contacto">Hablemos de tu proyecto <ArrowDownRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
