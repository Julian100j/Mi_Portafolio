import { projects } from './projects';

export const profile = {
  name: 'Julian Andres Ceballos Eraso',
  initials: 'JACE',
  role: 'Estudiante de Ingeniería de Sistemas',
  email: 'julianceballoseraso@gmail.com',
  whatsappNumber: '573239521111',
  location: 'Pasto, Colombia',
  githubUsername: 'Julian100j',
  linkedinUsername: 'julian-andres-ceballos-eraso',
  cvPath: '/cv-julian-andres-ceballos-eraso.pdf',
  bio: 'Soy estudiante de Ingeniería de Sistemas con interés en crear productos digitales claros, confiables y centrados en las personas. Disfruto conectar el desarrollo de software con los datos y la inteligencia artificial para resolver problemas reales.',
  objective: 'Busco una oportunidad para aportar en equipos de tecnología, aprender de retos reales y seguir fortaleciendo mi criterio como ingeniero de sistemas.',
  stats: [
    { value: String(projects.length), label: 'Proyectos destacados' },
    { value: '20+', label: 'Tecnologías' },
    { value: '4', label: 'Áreas de interés' },
  ],
};
