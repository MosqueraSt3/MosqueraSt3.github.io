/**
 * Portfolio projects shown in the "Portfolio" section (EN at /, ES at /es/).
 *
 * To add a project, append an object to `projects` (newest first is fine; the list is
 * sorted by `year` and then by order of appearance). Every text field has an English
 * and a Spanish version. See CLAUDE.md → "Adding a portfolio project", or run the
 * `/add-project` skill in Claude Code.
 *
 * While the list is empty, the section and its nav link are hidden. The first project makes them appear.
 */

export type ProjectStatus = 'live' | 'in-progress' | 'archived';

export interface Project {
  /** Unique, kebab-case. Used as the card's anchor id: /#project-<slug> */
  slug: string;
  title: { en: string; es: string };
  /** One or two sentences: the problem and what the project does. */
  summary: { en: string; es: string };
  /** Optional measurable result, e.g. "Cut report time from 2 h to 5 min". */
  impact?: { en: string; es: string };
  /** Main technologies, 3–6 items. */
  tags: string[];
  /** Year the project was built or last updated. */
  year: number;
  status: ProjectStatus;
  links?: {
    repo?: string;
    demo?: string;
    /** Article, video or case study. */
    post?: string;
  };
  /** Optional image in /public, e.g. "/projects/my-project.png" (16:9 works best). */
  image?: string;
  /** Show the card wider and first. Use for one or two projects at most. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'lumen',
    title: {
      en: 'Lumen: market intelligence for a beauty studio',
      es: 'Lumen: inteligencia de mercado para un estudio de belleza',
    },
    summary: {
      en: 'Data platform that turns bookings, competitors and public data into campaign and retention decisions for a lash studio, with privacy by design.',
      es: 'Plataforma de datos que convierte reservas, competencia y datos públicos en decisiones de campañas y retención para un estudio de pestañas, con privacidad desde el diseño.',
    },
    tags: ['Python', 'dbt', 'DuckDB', 'Airflow', 'Streamlit'],
    year: 2026,
    status: 'in-progress',
    links: {
      repo: 'https://github.com/MosqueraSt3/lumen-beauty-intelligence',
      demo: 'https://lumen-beauty-intelligence.streamlit.app',
    },
    image: '/projects/lumen.jpg',
    featured: true,
  },
  {
    slug: 'studio-booking-app',
    title: {
      en: 'Booking and management app for a beauty studio',
      es: 'App de reservas y gestión para un estudio de belleza',
    },
    summary: {
      en: 'Full-stack app a lash and brow studio uses every day: agenda, clients with retouch cycles, fortnightly finances and a consent-aware satisfaction survey. It is the data source of Lumen.',
      es: 'App full-stack que un estudio de pestañas y cejas usa a diario: agenda, clientas con ciclo de retoque, finanzas quincenales y una encuesta de satisfacción con autorización de datos. Es la fuente de datos de Lumen.',
    },
    tags: ['TypeScript', 'NestJS', 'Next.js', 'Prisma', 'PostgreSQL'],
    year: 2026,
    status: 'live',
    links: {
      repo: 'https://github.com/MosqueraSt3/studio-booking-app',
    },
    image: '/projects/studio-booking-app.jpg',
  },
  // Add projects here. Example (copy, uncomment and edit):
  // {
  //   slug: 'sales-dashboard',
  //   title: { en: 'Retail sales dashboard', es: 'Dashboard de ventas retail' },
  //   summary: {
  //     en: 'Power BI dashboard fed by a Databricks pipeline that consolidates daily sales.',
  //     es: 'Dashboard en Power BI alimentado por un pipeline en Databricks que consolida las ventas diarias.',
  //   },
  //   impact: { en: 'Report ready at 7 a.m. instead of noon.', es: 'Reporte listo a las 7 a. m. en vez del mediodía.' },
  //   tags: ['Power BI', 'Databricks', 'Python', 'SQL'],
  //   year: 2026,
  //   status: 'live',
  //   links: { repo: 'https://github.com/MosqueraSt3/sales-dashboard', demo: 'https://example.com' },
  //   image: '/projects/sales-dashboard.png',
  //   featured: true,
  // },
];

export function sortedProjects(list: Project[] = projects): Project[] {
  return list
    .map((p, i) => ({ p, i }))
    .sort((a, b) => Number(!!b.p.featured) - Number(!!a.p.featured) || b.p.year - a.p.year || a.i - b.i)
    .map(({ p }) => p);
}
