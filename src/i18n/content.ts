export type Lang = 'en' | 'es';

export const links = {
  linkedin: 'https://www.linkedin.com/in/mosquerast3',
  github: 'https://github.com/MosqueraSt3',
  email: 'mosquerast3.dev@gmail.com',
};

export const stack = {
  current: ['Power BI', 'Databricks', 'Apache Airflow', 'SAP HANA', 'AWS S3'],
  data: ['Python', 'SQL', 'Snowflake', 'Tableau', 'PostgreSQL', 'MySQL', 'MongoDB'],
  software: ['TypeScript', 'JavaScript', 'Node.js', 'Express', 'React', 'Vue', 'Angular', 'WebSockets'],
  cloudAi: ['AWS', 'Azure AD / SSO', 'Docker', 'Git', 'MCP', 'RAG', 'LLM agents'],
};

const content = {
  en: {
    meta: {
      title: 'Steven Mosquera — Software Developer · Data & BI',
      description:
        'Systems Engineer and software developer with 5+ years of experience. Data engineering, business intelligence and applied AI at enterprise scale. Based in Colombia.',
    },
    nav: { about: 'About', impact: 'Impact', experience: 'Experience', portfolio: 'Portfolio', stack: 'Stack', education: 'Education', contact: 'Contact' },
    hero: {
      kicker: 'Systems Engineer · Ibagué, Colombia',
      title: ['Software that ships.', 'Data that answers.'],
      lead:
        "I'm Steven Mosquera, a software developer with 5+ years of experience building web apps and backend services, now working on data engineering, business intelligence and applied AI for multinational clients across Latin America.",
      ctaPrimary: 'Get in touch',
      ctaSecondary: 'View experience',
      status: 'Now: BI Consultant at Capgemini',
    },
    about: {
      label: '01 / About',
      title: 'From full-stack to data, with AI in the loop',
      body: [
        'I started as a full-stack JavaScript developer: React, Vue and Angular on the front, Node.js and Express on the back, SQL and NoSQL underneath. That foundation still shapes how I work: I care about maintainable code, clear interfaces and shipping on time.',
        'At Capgemini I moved into Application Management Services for large clients, where production data pipelines, daily batch processes and incident response became my day-to-day. There I found my favorite problem: making operations faster with automation and AI, and proving it with numbers.',
        "Today I'm a BI Consultant on the analytics platform of a large retail client, supporting the data and reporting stack that business teams and senior leadership rely on.",
      ],
    },
    impact: {
      label: '02 / Impact',
      title: 'Generative AI in operations, measured',
      metrics: [
        { value: '454+', unit: 'h', label: 'work hours saved with AI-assisted AMS processes' },
        { value: '~50', unit: '%', label: 'gain in operational efficiency' },
        { value: '103→19.5', unit: 'h', label: 'average time per ticket' },
        { value: '100+', unit: 'apps', label: 'covered by the agentic RAG in progress' },
      ],
      items: [
        { title: 'MCP server for documentation', body: 'Connected to Confluence to automate the documentation work of the whole team.' },
        { title: 'Agentic RAG', body: 'Speeds up onboarding and automates incident handling across more than 100 applications.' },
        { title: 'Faster Snowflake ETLs', body: 'Optimized Python ETL processes with parallel execution for daily batch loads.' },
        { title: 'Enterprise SSO', body: 'Integrated Single Sign-On with Azure Active Directory for corporate applications.' },
      ],
      note: 'Top performer at Capgemini two years in a row.',
    },
    experience: {
      label: '03 / Experience',
      title: 'Where I have worked',
      present: 'Present',
      earlierTitle: 'Earlier',
      earlier: 'Boardgent, CentrumTransgenia, IBACREA, Ucamme, BePet and SEAPTO (2020 – 2022): web development across startups and agencies.',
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
            'Designed and built custom applications end to end, from architecture to deployment.',
            'Developed real-time features with WebSockets for critical platforms.',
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
      label: '04 / Portfolio',
      title: 'Things I have built',
      intro: 'Side projects and experiments in data, BI, AI and web development.',
      status: { live: 'Live', 'in-progress': 'In progress', archived: 'Archived' },
      links: { repo: 'Code', demo: 'Live demo', post: 'Read more' },
      empty: {
        title: 'Projects on the way',
        body: "I'm building a set of public projects around data pipelines, dashboards and applied AI. They will show up here as they ship.",
        cta: 'Follow on GitHub',
        upcoming: ['Data pipeline', 'BI dashboard', 'AI agent'],
      },
    },
    stack: {
      label: '05 / Stack',
      title: 'Tools I work with',
      groups: { current: 'Current role', data: 'Data & BI', software: 'Software', cloudAi: 'Cloud & AI' },
    },
    education: {
      label: '06 / Education',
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
      label: '07 / Contact',
      title: "Let's build something useful",
      body: 'Open to opportunities and collaborations in data engineering, business intelligence, backend development and applied AI.',
      copy: 'Copy email',
      copied: 'Copied!',
    },
    footer: 'Built with Astro · Deployed on GitHub Pages',
    switchLabel: 'Español',
  },
  es: {
    meta: {
      title: 'Steven Mosquera — Desarrollador de Software · Datos y BI',
      description:
        'Ingeniero de Sistemas y desarrollador de software con más de 5 años de experiencia. Ingeniería de datos, inteligencia de negocios e IA aplicada a escala empresarial. Colombia.',
    },
    nav: { about: 'Perfil', impact: 'Impacto', experience: 'Experiencia', portfolio: 'Portafolio', stack: 'Stack', education: 'Formación', contact: 'Contacto' },
    hero: {
      kicker: 'Ingeniero de Sistemas · Ibagué, Colombia',
      title: ['Software que funciona.', 'Datos que responden.'],
      lead:
        'Soy Steven Mosquera, desarrollador de software con más de 5 años de experiencia construyendo aplicaciones web y servicios backend. Hoy trabajo en ingeniería de datos, inteligencia de negocios e IA aplicada para clientes multinacionales en Latinoamérica.',
      ctaPrimary: 'Contáctame',
      ctaSecondary: 'Ver experiencia',
      status: 'Ahora: Consultor BI en Capgemini',
    },
    about: {
      label: '01 / Perfil',
      title: 'Del full-stack a los datos, con IA en el proceso',
      body: [
        'Empecé como desarrollador full-stack en JavaScript: React, Vue y Angular en el frontend, Node.js y Express en el backend, bases de datos SQL y NoSQL. Esa base sigue definiendo cómo trabajo: código mantenible, interfaces claras y entregas a tiempo.',
        'En Capgemini pasé a servicios de gestión de aplicaciones (AMS) para clientes grandes, donde los pipelines de datos en producción, los procesos batch diarios y la atención de incidentes se volvieron mi día a día. Ahí encontré mi problema favorito: hacer la operación más rápida con automatización e IA, y demostrarlo con números.',
        'Hoy soy Consultor BI en la plataforma analítica de un cliente grande de retail, dando soporte al stack de datos y reportes del que dependen las áreas de negocio y la alta dirección.',
      ],
    },
    impact: {
      label: '02 / Impacto',
      title: 'IA generativa en la operación, medida',
      metrics: [
        { value: '454+', unit: 'h', label: 'horas de trabajo ahorradas con procesos AMS asistidos por IA' },
        { value: '~50', unit: '%', label: 'de mejora en eficiencia operativa' },
        { value: '103→19.5', unit: 'h', label: 'tiempo promedio por ticket' },
        { value: '100+', unit: 'apps', label: 'cubiertas por el RAG agéntico en desarrollo' },
      ],
      items: [
        { title: 'Servidor MCP para documentación', body: 'Conectado a Confluence para automatizar la documentación de todo el equipo.' },
        { title: 'RAG agéntico', body: 'Acelera el onboarding y automatiza la atención de incidentes en más de 100 aplicaciones.' },
        { title: 'ETLs más rápidos en Snowflake', body: 'Optimicé procesos ETL en Python con ejecución en paralelo para cargas batch diarias.' },
        { title: 'SSO empresarial', body: 'Integré Single Sign-On con Azure Active Directory para aplicaciones corporativas.' },
      ],
      note: 'Top performer en Capgemini dos años consecutivos.',
    },
    experience: {
      label: '03 / Experiencia',
      title: 'Dónde he trabajado',
      present: 'Actual',
      earlierTitle: 'Antes',
      earlier: 'Boardgent, CentrumTransgenia, IBACREA, Ucamme, BePet y SEAPTO (2020 – 2022): desarrollo web en startups y agencias.',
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
            'Diseñé y desarrollé aplicaciones a la medida de punta a punta, desde la arquitectura hasta el despliegue.',
            'Desarrollé funcionalidades en tiempo real con WebSockets para plataformas críticas.',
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
      label: '04 / Portafolio',
      title: 'Cosas que he construido',
      intro: 'Proyectos personales y experimentos en datos, BI, IA y desarrollo web.',
      status: { live: 'Publicado', 'in-progress': 'En desarrollo', archived: 'Archivado' },
      links: { repo: 'Código', demo: 'Ver demo', post: 'Leer más' },
      empty: {
        title: 'Proyectos en camino',
        body: 'Estoy construyendo proyectos públicos sobre pipelines de datos, dashboards e IA aplicada. Irán apareciendo aquí a medida que los publique.',
        cta: 'Seguir en GitHub',
        upcoming: ['Pipeline de datos', 'Dashboard BI', 'Agente de IA'],
      },
    },
    stack: {
      label: '05 / Stack',
      title: 'Herramientas con las que trabajo',
      groups: { current: 'Rol actual', data: 'Datos y BI', software: 'Software', cloudAi: 'Cloud e IA' },
    },
    education: {
      label: '06 / Formación',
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
      label: '07 / Contacto',
      title: 'Construyamos algo útil',
      body: 'Abierto a oportunidades y colaboraciones en ingeniería de datos, inteligencia de negocios, desarrollo backend e IA aplicada.',
      copy: 'Copiar correo',
      copied: '¡Copiado!',
    },
    footer: 'Hecho con Astro · Publicado en GitHub Pages',
    switchLabel: 'English',
  },
} as const;

export function t(lang: Lang) {
  return content[lang];
}
