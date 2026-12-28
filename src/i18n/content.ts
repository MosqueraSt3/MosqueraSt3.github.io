export type Lang = 'en' | 'es';

export const links = {
  cvData: '/cv/Steven-Mosquera-CV-Data-Engineer.pdf',
  cvDev: '/cv/Steven-Mosquera-CV-Software-Developer.pdf',
  linkedin: 'https://www.linkedin.com/in/mosquerast3',
  github: 'https://github.com/MosqueraSt3',
  email: 'mosquerast3.dev@gmail.com',
};

export const stack = {
  current: ['Power BI', 'Databricks', 'Apache Airflow', 'SAP HANA', 'AWS S3'],
  data: ['Python', 'SQL', 'Snowflake', 'dbt', 'DuckDB', 'Tableau', 'Streamlit', 'PostgreSQL', 'MySQL', 'MongoDB'],
  software: ['TypeScript', 'JavaScript', 'Node.js', 'NestJS', 'Express', 'React', 'Next.js', 'Vue', 'Angular', 'Prisma', 'WebSockets'],
  cloudAi: ['AWS', 'Azure AD / SSO', 'Docker', 'Git', 'MCP', 'RAG', 'LLM agents'],
};

const content = {
  en: {
    meta: {
      title: 'Steven Mosquera — Data Engineer · Full-stack Developer',
      description:
        'Data Engineer and full-stack developer with 5+ years of experience: Snowflake, Databricks, Airflow and AWS pipelines, BI and applied AI. Based in Colombia, open to remote work or relocation.',
    },
    nav: { about: 'About', impact: 'Impact', experience: 'Experience', portfolio: 'Portfolio', stack: 'Stack', education: 'Education', contact: 'Contact' },
    hero: {
      kicker: 'Data Engineer · Full-stack developer · Colombia',
      title: ['Software that ships.', 'Data that answers.'],
      lead:
        "I'm Steven Mosquera, a Data Engineer with 5+ years of experience. I build and run data pipelines and BI for multinational clients across Latin America, and I still ship full-stack code, working hand in hand with AI to deliver faster.",
      ctaPrimary: 'Get in touch',
      cvLabel: 'Download CV:',
      status: 'Now: BI Consultant at Capgemini',
      facts: ['Remote or relocation', 'English B1+ · C1 in progress', 'UTC−5'],
    },
    about: {
      label: 'About',
      title: 'From full-stack to data, with AI in the loop',
      body: [
        'I started as a full-stack JavaScript developer: React, Vue and Angular on the front, Node.js and Express on the back, SQL and NoSQL underneath. That foundation still shapes how I work: I care about maintainable code, clear interfaces and shipping on time.',
        'At Capgemini I moved into Application Management Services for large clients, where production data pipelines, daily batch processes and incident response became my day-to-day. There I found my favorite problem: making operations faster with automation and AI, and proving it with numbers.',
        "Today I'm a BI Consultant on the analytics platform of a large retail client, supporting the data and reporting stack that business teams and senior leadership rely on. I still write application code every week: AI is my pair programmer, and it lets me move between pipelines, APIs and front ends without losing speed.",
      ],
    },
    impact: {
      label: 'Impact',
      title: 'Generative AI in operations, measured',
      metrics: [
        { value: '454+', unit: 'h', label: 'saved in 2026 across a 20-person AMS team' },
        { value: '~50', unit: '%', label: 'efficiency gain on AI-assisted tickets' },
        { value: '103→19.5', unit: 'h', label: 'average time per ticket in 2026' },
        { value: '14', unit: 'countries', label: 'served by the daily Snowflake pipelines I run' },
      ],
      method: 'How it was measured: real hours logged on AI-assisted tickets in 2026, compared with the estimated hours for the same work without AI.',
      items: [
        { title: '70% fewer incidents', body: 'Cut incidents by 70% through a series of continuous improvements in the applications we support.' },
        { title: '10,000+ duplicated lines removed', body: 'Paid down technical debt with AI assistance, removing duplicated code and saving significant time and cost.' },
        { title: 'MCP server for documentation', body: 'Connected to Confluence to automate the documentation work of the whole team.' },
        { title: 'Agentic RAG (in progress)', body: 'Speeds up onboarding and automates incident handling across more than 100 applications.' },
        { title: 'Faster Snowflake ETLs', body: 'Optimized Python ETL processes with parallel execution for daily batch loads.' },
        { title: 'Enterprise SSO', body: 'Integrated Single Sign-On with Azure Active Directory for corporate applications.' },
      ],
      note: 'Top performer at Capgemini two years in a row.',
    },
    experience: {
      label: 'Experience',
      title: 'Where I have worked',
      present: 'Present',
      earlierTitle: 'Freelance & contract',
      earlier: 'Web and full-stack projects for clients in Canada, the United States, Mexico and Colombia: Boardgent, CentrumTransgenia, IBACREA, Ucamme and BePet. Started with a SENA practicum at SEAPTO building internal tools.',
      jobs: [
        {
          company: 'Capgemini',
          roles: [
            {
              role: 'BI Consultant · Analytics Platform',
              period: ['Nov 2026', null],
              points: [
                'Support the corporate analytics platform of a large retail client: Power BI reporting, Databricks ETL, Airflow (Astronomer) orchestration, SAP HANA and an S3 data lake.',
                'Serve business areas such as commercial, supply and finance, plus reporting apps used by senior leadership.',
              ],
            },
            {
              role: 'Data Engineer / Software Developer (Hybrid)',
              period: ['Apr 2024', 'Nov 2026'],
              points: [
                'AMS for a multinational client operating in 14 countries: Snowflake pipelines, daily batch processes and Tableau reporting at Latin American scale.',
                'Led Generative AI adoption in AMS: 454+ hours saved and average ticket time down from 103 h to 19.5 h.',
                'Built an MCP server over Confluence and an agentic RAG for onboarding and incident automation.',
                'Integrated SSO with Azure Active Directory for enterprise applications.',
              ],
            },
          ],
        },
        {
          company: 'Sense Digital',
          role: 'Software Developer',
          period: ['Dec 2023', 'Apr 2024'],
          points: [
            'Built a real-time Q&A application end to end: database design, infrastructure, server, client and deployment.',
            'Implemented its real-time features with WebSockets on a production platform.',
          ],
        },
        {
          company: 'Magneto',
          role: 'Software Developer',
          period: ['Mar 2023', 'Oct 2023'],
          points: ['Shipped new features and maintained a high-traffic job board platform used by thousands of people.'],
        },
      ],
    },
    portfolio: {
      label: 'Portfolio',
      title: 'Things I have built',
      intro: 'Side projects and experiments in data, BI, AI and web development.',
      status: { live: 'Live', 'in-progress': 'In progress', archived: 'Archived' },
      links: { repo: 'Code', demo: 'Live demo', post: 'Read more' },
      videoLabel: 'Walkthrough of the app with fictional data',
      empty: {
        title: 'Projects on the way',
        body: "I'm building a set of public projects around data pipelines, dashboards and applied AI. They will show up here as they ship.",
        cta: 'Follow on GitHub',
        upcoming: ['Data pipeline', 'BI dashboard', 'AI agent'],
      },
    },
    stack: {
      label: 'Stack',
      title: 'Tools I work with',
      groups: { current: 'Current role', data: 'Data & BI', software: 'Software', cloudAi: 'Cloud & AI' },
    },
    education: {
      label: 'Education',
      title: 'Education & certifications',
      education: [
        { title: 'Specialization in AI Applied to Data Analytics', org: 'Corporación Universitaria de Asturias', tag: 'In progress' },
        { title: 'Systems Engineering', org: 'Corporación Unificada Nacional de Educación Superior (CUN)', tag: null },
        { title: 'Information Systems Analysis & Development Technologist', org: 'SENA', tag: null },
      ],
      certs: [
        { title: 'AWS Certified Data Engineer – Associate', org: 'Amazon Web Services' },
        { title: 'Professional Scrum Master I (PSM I)', org: 'Scrum.org' },
        { title: 'Cloud Architecture', org: 'MinTIC' },
        { title: 'Diploma in Engineering Project Design', org: 'CUN' },
      ],
    },
    contact: {
      label: 'Contact',
      title: "Let's build something useful",
      body: 'Looking for Data Engineer roles, remote or with relocation, and open to full-stack work. English B1+ (C1 in progress), based in Colombia (UTC−5).',
      copy: 'Copy email',
      copied: 'Copied!',
      cv: { data: 'CV · Data Engineer', dev: 'CV · Software Developer', note: 'PDF, in English' },
    },
    footer: 'Built with Astro · Deployed on GitHub Pages',
    switchLabel: 'Español',
  },
  es: {
    meta: {
      title: 'Steven Mosquera — Data Engineer · Desarrollador Full-stack',
      description:
        'Data Engineer y desarrollador full-stack con más de 5 años de experiencia: pipelines en Snowflake, Databricks, Airflow y AWS, BI e IA aplicada. En Colombia, abierto a trabajo remoto o reubicación.',
    },
    nav: { about: 'Perfil', impact: 'Impacto', experience: 'Experiencia', portfolio: 'Portafolio', stack: 'Stack', education: 'Formación', contact: 'Contacto' },
    hero: {
      kicker: 'Data Engineer · Desarrollador full-stack · Colombia',
      title: ['Software que funciona.', 'Datos que responden.'],
      lead:
        'Soy Steven Mosquera, Data Engineer con más de 5 años de experiencia. Construyo y opero pipelines de datos y BI para clientes multinacionales en Latinoamérica, y sigo desarrollando full-stack de la mano de la IA para entregar más rápido.',
      ctaPrimary: 'Contáctame',
      cvLabel: 'Descargar CV:',
      status: 'Ahora: Consultor BI en Capgemini',
      facts: ['Remoto o reubicación', 'Inglés B1+ · cursando C1', 'UTC−5'],
    },
    about: {
      label: 'Perfil',
      title: 'Del full-stack a los datos, con IA en el proceso',
      body: [
        'Empecé como desarrollador full-stack en JavaScript: React, Vue y Angular en el frontend, Node.js y Express en el backend, bases de datos SQL y NoSQL. Esa base sigue definiendo cómo trabajo: código mantenible, interfaces claras y entregas a tiempo.',
        'En Capgemini pasé a servicios de gestión de aplicaciones (AMS) para clientes grandes, donde los pipelines de datos en producción, los procesos batch diarios y la atención de incidentes se volvieron mi día a día. Ahí encontré mi problema favorito: hacer la operación más rápida con automatización e IA, y demostrarlo con números.',
        'Hoy soy Consultor BI en la plataforma analítica de un cliente grande de retail, dando soporte al stack de datos y reportes del que dependen las áreas de negocio y la alta dirección. Sigo escribiendo código de aplicación cada semana: la IA es mi compañera de programación y me permite pasar de pipelines a APIs y frontends sin perder velocidad.',
      ],
    },
    impact: {
      label: 'Impacto',
      title: 'IA generativa en la operación, medida',
      metrics: [
        { value: '454+', unit: 'h', label: 'ahorradas en 2026 en un equipo AMS de 20 personas' },
        { value: '~50', unit: '%', label: 'de mejora en eficiencia en tickets asistidos por IA' },
        { value: '103→19.5', unit: 'h', label: 'tiempo promedio por ticket en 2026' },
        { value: '14', unit: 'países', label: 'atendidos por los pipelines diarios en Snowflake que opero' },
      ],
      method: 'Cómo se midió: horas reales registradas en tickets atendidos con IA durante 2026, comparadas con las horas estimadas para el mismo trabajo sin IA.',
      items: [
        { title: '70% menos incidentes', body: 'Reduje los incidentes en un 70% con una serie de mejoras continuas en las aplicaciones que soportamos.' },
        { title: 'Más de 10,000 líneas duplicadas eliminadas', body: 'Pagué deuda técnica con apoyo de IA, eliminando código duplicado y logrando un ahorro importante de tiempo y costos.' },
        { title: 'Servidor MCP para documentación', body: 'Conectado a Confluence para automatizar la documentación de todo el equipo.' },
        { title: 'RAG agéntico (en desarrollo)', body: 'Acelera el onboarding y automatiza la atención de incidentes en más de 100 aplicaciones.' },
        { title: 'ETLs más rápidos en Snowflake', body: 'Optimicé procesos ETL en Python con ejecución en paralelo para cargas batch diarias.' },
        { title: 'SSO empresarial', body: 'Integré Single Sign-On con Azure Active Directory para aplicaciones corporativas.' },
      ],
      note: 'Top performer en Capgemini dos años consecutivos.',
    },
    experience: {
      label: 'Experiencia',
      title: 'Dónde he trabajado',
      present: 'Actual',
      earlierTitle: 'Freelance y por contrato',
      earlier: 'Proyectos web y full-stack para clientes en Canadá, Estados Unidos, México y Colombia: Boardgent, CentrumTransgenia, IBACREA, Ucamme y BePet. Empecé con la práctica del SENA en SEAPTO, construyendo herramientas internas.',
      jobs: [
        {
          company: 'Capgemini',
          roles: [
            {
              role: 'Consultor BI · Plataforma Analítica',
              period: ['Nov 2026', null],
              points: [
                'Soporte a la plataforma analítica corporativa de un cliente grande de retail: reportes en Power BI, ETL en Databricks, orquestación con Airflow (Astronomer), SAP HANA y un data lake en S3.',
                'Atiendo áreas de negocio como comercial, abastecimiento y finanzas, y aplicaciones de reportes que usa la alta dirección.',
              ],
            },
            {
              role: 'Data Engineer / Desarrollador de Software (Híbrido)',
              period: ['Abr 2024', 'Nov 2026'],
              points: [
                'AMS para un cliente multinacional presente en 14 países: pipelines en Snowflake, procesos batch diarios y reportes en Tableau a escala latinoamericana.',
                'Lideré la adopción de IA generativa en AMS: más de 454 horas ahorradas y el tiempo promedio por ticket bajó de 103 h a 19.5 h.',
                'Construí un servidor MCP sobre Confluence y un RAG agéntico para onboarding y automatización de incidentes.',
                'Integré SSO con Azure Active Directory en aplicaciones empresariales.',
              ],
            },
          ],
        },
        {
          company: 'Sense Digital',
          role: 'Desarrollador de Software',
          period: ['Dic 2023', 'Abr 2024'],
          points: [
            'Construí de punta a punta una aplicación de preguntas y respuestas en tiempo real: diseño de base de datos, infraestructura, servidor, cliente y despliegue.',
            'Implementé sus funcionalidades en tiempo real con WebSockets en una plataforma en producción.',
          ],
        },
        {
          company: 'Magneto',
          role: 'Desarrollador de Software',
          period: ['Mar 2023', 'Oct 2023'],
          points: ['Desarrollé nuevas funcionalidades y di mantenimiento a una bolsa de empleo de alto tráfico usada por miles de personas.'],
        },
      ],
    },
    portfolio: {
      label: 'Portafolio',
      title: 'Cosas que he construido',
      intro: 'Proyectos personales y experimentos en datos, BI, IA y desarrollo web.',
      status: { live: 'Publicado', 'in-progress': 'En desarrollo', archived: 'Archivado' },
      links: { repo: 'Código', demo: 'Ver demo', post: 'Leer más' },
      videoLabel: 'Recorrido por la app con datos ficticios',
      empty: {
        title: 'Proyectos en camino',
        body: 'Estoy construyendo proyectos públicos sobre pipelines de datos, dashboards e IA aplicada. Irán apareciendo aquí a medida que los publique.',
        cta: 'Seguir en GitHub',
        upcoming: ['Pipeline de datos', 'Dashboard BI', 'Agente de IA'],
      },
    },
    stack: {
      label: 'Stack',
      title: 'Herramientas con las que trabajo',
      groups: { current: 'Rol actual', data: 'Datos y BI', software: 'Software', cloudAi: 'Cloud e IA' },
    },
    education: {
      label: 'Formación',
      title: 'Formación y certificaciones',
      education: [
        { title: 'Especialización en IA Aplicada a la Analítica de Datos', org: 'Corporación Universitaria de Asturias', tag: 'En curso' },
        { title: 'Ingeniería de Sistemas', org: 'Corporación Unificada Nacional de Educación Superior (CUN)', tag: null },
        { title: 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información', org: 'SENA', tag: null },
      ],
      certs: [
        { title: 'AWS Certified Data Engineer – Associate', org: 'Amazon Web Services' },
        { title: 'Professional Scrum Master I (PSM I)', org: 'Scrum.org' },
        { title: 'Arquitectura Cloud', org: 'MinTIC' },
        { title: 'Diplomado en Diseño de Proyectos en Ingeniería', org: 'CUN' },
      ],
    },
    contact: {
      label: 'Contacto',
      title: 'Construyamos algo útil',
      body: 'Busco roles de Data Engineer, remotos o con reubicación, y estoy abierto a trabajo full-stack. Inglés B1+ (cursando C1), en Colombia (UTC−5).',
      copy: 'Copiar correo',
      copied: '¡Copiado!',
      cv: { data: 'CV · Data Engineer', dev: 'CV · Software Developer', note: 'PDF, en inglés' },
    },
    footer: 'Hecho con Astro · Publicado en GitHub Pages',
    switchLabel: 'English',
  },
} as const;

export function t(lang: Lang) {
  return content[lang];
}
