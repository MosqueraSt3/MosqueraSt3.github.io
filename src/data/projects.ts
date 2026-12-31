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
  /** Optional walkthrough video in /public, played in the card with `image` as its cover. */
  video?: string;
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
      en: 'Data platform for a lash studio: bookings, competitors, Google, Instagram and website visits, refreshed nightly by Airflow, turned into campaign and retention decisions. Privacy by design.',
      es: 'Plataforma de datos para un estudio de pestañas: reservas, competencia, Google, Instagram y visitas a la web, actualizados cada noche con Airflow, para decidir campañas y retención. Privacidad desde el diseño.',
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
      en: 'Full-stack app a lash and brow studio runs on: agenda, clients with retouch cycles, finances and balance, consent-aware surveys. In production with encrypted backups and an audit log; it feeds Lumen and the website.',
      es: 'App full-stack con la que opera un estudio de pestañas y cejas: agenda, clientas con ciclo de retoque, finanzas y balance, encuestas con autorización. En producción con copias cifradas y auditoría; alimenta a Lumen y la web.',
    },
    tags: ['TypeScript', 'NestJS', 'Next.js', 'Prisma', 'PostgreSQL'],
    year: 2026,
    status: 'live',
    links: {
      repo: 'https://github.com/MosqueraSt3/studio-booking-app',
    },
    image: '/projects/studio-booking-app.jpg',
    video: '/projects/studio-booking-app.mp4',
  },
  {
    slug: 'studio-website',
    title: {
      en: 'Website for a beauty studio',
      es: 'Página web para un estudio de belleza',
    },
    summary: {
      en: 'Fast website for a lash and brow studio in Ibagué. Services and prices come from the booking app at build time, and visits are measured without cookies.',
      es: 'Página web rápida para un estudio de pestañas y cejas en Ibagué. Los servicios y precios salen de la app de reservas al publicarse, y las visitas se miden sin cookies.',
    },
    tags: ['Astro', 'Tailwind CSS', 'Cloudflare Pages', 'GitHub Actions', 'Umami'],
    year: 2026,
    status: 'live',
    links: {
      demo: 'https://nataliavasquez.com',
    },
    image: '/projects/studio-website.jpg',
  },
  {
    slug: 'studio-video-pipeline',
    title: {
      en: 'Automatic video editing for a beauty studio',
      es: 'Edición automática de videos para un estudio de belleza',
    },
    summary: {
      en: 'The artist only records. The pipeline transcribes with Whisper, keeps the last good take, adds word-by-word brand captions, animated scenes and music, and exports vertical videos for Instagram and TikTok. It also makes fully AI-narrated videos with Remotion.',
      es: 'La artista solo graba. El sistema transcribe con Whisper, se queda con la última toma buena, pone subtítulos palabra por palabra con la marca, escenas animadas y música, y exporta videos verticales para Instagram y TikTok. También hace videos 100 % con IA usando Remotion.',
    },
    tags: ['Python', 'Whisper', 'ffmpeg', 'Remotion', 'Playwright'],
    year: 2026,
    status: 'live',
    links: {
      repo: 'https://github.com/MosqueraSt3/studio-video-pipeline',
    },
    image: '/projects/studio-video-pipeline.jpg',
    video: '/projects/studio-video-pipeline.mp4',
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
