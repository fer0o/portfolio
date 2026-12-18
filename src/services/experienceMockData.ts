import { ExperienceItem } from '@/models/experience'

export const experienceMockData: ExperienceItem[] = [
  {
    id: 'work-bekind',
    view: 'work',
    title: { es: 'Bekind', en: 'Bekind' },
    subtitle: {
      es: 'Desarrollo de software full stack',
      en: 'Full-stack software development'
    },
    period: { es: 'Agosto de 2025 – presente', en: 'August 2025 – Present' },
    summary: {
      es: 'Desarrollo y mantenimiento de Casas y Terrenos, desde el portal público hasta las herramientas para asesores inmobiliarios y equipos internos.',
      en: 'Development and maintenance of Casas y Terrenos, from the public portal to tools for real estate agents and internal teams.'
    },
    details: {
      es: 'Colaboré en el rediseño de la portada en Next.js e implementé el nuevo buscador y el simulador hipotecario. También preparé una prueba A/B para evaluar la nueva versión.\n\nCorregí problemas de visualización en las galerías y carruseles de propiedades, añadí controles de navegación y adapté su presentación a móviles. Di soporte a usuarios para resolver incidencias en la plataforma.\n\nDesarrollé herramientas para asesores inmobiliarios y equipos internos, desde interfaces web y móviles hasta APIs y servicios. En Intendere trabajé en seguimiento de tutores, reportes de clase y recordatorios.',
      en: 'I contributed to the homepage redesign in Next.js and implemented the new search interface and mortgage calculator. I also prepared an A/B test to evaluate the new version.\n\nI fixed display issues in property galleries and carousels, added navigation controls, and adapted their layout for mobile devices. I supported users in resolving platform issues.\n\nI developed tools for real estate agents and internal teams, from web and mobile interfaces to APIs and services. At Intendere, I worked on tutor progress tracking, class reports, and reminders.'
    },
    stack: ['React', 'Next.js', 'Django', 'Node.js', 'Flutter'],
    contributions: [
      {
        id: 'project-casas-y-terrenos',
        title: { es: 'Casas y Terrenos', en: 'Casas y Terrenos' },
        subtitle: { es: 'Portal inmobiliario', en: 'Real estate portal' },
        period: { es: '2025 – 2026', en: '2025–2026' },
        summary: {
          es: 'Colaboré en el rediseño de la portada, implementé un nuevo buscador y simulador hipotecario y mejoré las galerías y carruseles de propiedades.',
          en: 'I contributed to the homepage redesign, implemented a new search interface and mortgage calculator, and improved property galleries and carousels.'
        },
        details: {
          es: 'La prueba A/B asignaba la variante en el servidor y guardaba la selección en una cookie para mantener la misma experiencia en visitas posteriores.\n\nCorregí problemas de visualización de galerías y carruseles, añadí controles de navegación y adapté su presentación a móviles.\n\nTambién implementé tarjetas de vista previa en MapLibre, amplié la cobertura de búsquedas geográficas y mejoré el contacto móvil por formulario, WhatsApp y teléfono.',
          en: 'The A/B test assigned the variant server-side and stored the selection in a cookie so returning visitors saw the same experience.\n\nI fixed display issues in galleries and carousels, added navigation controls, and adapted their layout for mobile devices.\n\nI also built MapLibre preview cards, expanded geographic search coverage, and improved mobile contact through forms, WhatsApp, and phone calls.'
        },
        stack: ['Next.js', 'React', 'MapLibre', 'Meilisearch'],
        siteUrl: 'https://www.casasyterrenos.com'
      },
      {
        id: 'project-panel-pro',
        title: { es: 'Panel PRO', en: 'Panel PRO' },
        subtitle: {
          es: 'CRM para asesores inmobiliarios',
          en: 'CRM for real estate agents'
        },
        period: { es: '2026', en: '2026' },
        summary: {
          es: 'Construí el resumen del embudo comercial para consultar oportunidades por etapa y período.',
          en: 'I built the sales pipeline overview so agents could explore opportunities by stage and date range.'
        },
        details: {
          es: 'Implementé la API en Django y el gráfico en React. Cada etapa abre el listado de oportunidades con los mismos filtros de etapa y fecha del resumen.\n\nTambién migré la autenticación de AWS Amplify 4 a 6 e implementé la gestión del banner público de inmobiliarias desde su cuenta.',
          en: 'I implemented the Django API and React chart. Selecting a stage opens the opportunities list with the same stage and date filters as the overview.\n\nI also migrated authentication from AWS Amplify 4 to 6 and built account controls for managing the agency banner shown on the public portal.'
        },
        stack: ['React', 'Django', 'AWS Amplify', 'Amazon Cognito']
      },
      {
        id: 'project-pro-mobile',
        title: { es: 'Pro Mobile', en: 'Pro Mobile' },
        subtitle: { es: 'App para asesores', en: 'Mobile app for real estate agents' },
        period: { es: '2025 – 2026', en: '2025–2026' },
        summary: {
          es: 'Desarrollé el módulo de inventario en Flutter y habilité el cambio de etapa de un prospecto desde su ficha.',
          en: 'I built the inventory module in Flutter and enabled agents to update a lead’s pipeline stage from its details screen.'
        },
        details: {
          es: 'El módulo de propiedades incluye listado paginado, filtros, galería y acciones para activar o desactivar anuncios.\n\nTambién estabilicé la paginación de prospectos e integré la validación de teléfonos de la API para usar números normalizados en llamadas y WhatsApp.',
          en: 'The property module includes a paginated list, filters, a photo gallery, and actions to activate or deactivate listings.\n\nI also stabilized lead pagination and integrated API phone validation so calls and WhatsApp could use normalized numbers.'
        },
        stack: ['Flutter', 'Dart', 'Dio', 'Django']
      },
      {
        id: 'project-admin-panel',
        title: { es: 'Admin Panel', en: 'Admin Panel' },
        subtitle: { es: 'Operación inmobiliaria', en: 'Real estate operations' },
        period: { es: '2026', en: '2026' },
        summary: {
          es: 'Completé el alta de desarrollos con prototipos e implementé herramientas de gestión y auditoría para el equipo interno.',
          en: 'I completed the development and floor-plan creation flow and built task management and audit tools for the operations team.'
        },
        details: {
          es: 'En React implementé la validación por pasos, la selección de ubicación y la carga multimedia. En Django guardé cada desarrollo y sus prototipos en una transacción para evitar altas parciales.\n\nTambién añadí la vista de tareas asignadas, el borrado en lote con permisos por rol y el historial de eliminaciones.',
          en: 'In React, I implemented step-by-step validation, location selection, and media uploads. In Django, I saved each development and its floor plans in a single transaction to prevent partial records.\n\nI also added an assigned-tasks view, role-based bulk deletion, and deletion history.'
        },
        stack: ['React', 'Django', 'PostgreSQL']
      },
      {
        id: 'project-intendere',
        title: { es: 'Intendere', en: 'Intendere' },
        subtitle: { es: 'Plataforma de tutorías', en: 'Tutoring platform' },
        period: { es: '2025 – 2026', en: '2025–2026' },
        summary: {
          es: 'Implementé el seguimiento de tutores, los reportes de estudiantes y los recordatorios para actividades pendientes.',
          en: 'I built tutor progress tracking, student reporting, and reminders for pending activities.'
        },
        details: {
          es: 'El panel de tutores muestra el avance de formularios, entrevistas y solicitudes de grupo. El equipo operativo puede enviar recordatorios individuales o masivos por SMS y correo.\n\nTambién implementé cargas directas con URLs prefirmadas para los adjuntos de reportes de clase.',
          en: 'The tutor dashboard shows progress across forms, interviews, and group requests. Operations staff can send individual or bulk reminders by SMS and email.\n\nI also implemented direct uploads with presigned URLs for class report attachments.'
        },
        stack: ['React', 'Django', 'Django Ninja']
      },
      {
        id: 'project-platform-services',
        title: {
          es: 'Servicios de Casas y Terrenos',
          en: 'Casas y Terrenos services'
        },
        subtitle: { es: 'Pagos, PDFs y correo', en: 'Payments, PDFs, and email' },
        period: { es: '2026', en: '2026' },
        summary: {
          es: 'Implementé el seguimiento de renovaciones en Stripe, rediseñé las fichas PDF y migré plantillas de correo a Listmonk.',
          en: 'I implemented Stripe renewal tracking, redesigned property PDFs, and migrated email templates to Listmonk.'
        },
        details: {
          es: 'Implementé webhooks idempotentes para registrar pagos fallidos y recuperados de Stripe sin duplicar contratos al reintentar eventos.\n\nEn Node.js rediseñé la generación de fichas PDF con descarga paralela y compresión de imágenes. Migré 22 plantillas transaccionales a Listmonk y añadí vistas previas de propiedades a los avisos de vencimiento.',
          en: 'I implemented idempotent webhooks to track failed and recovered Stripe payments and prevent duplicate contracts when events were retried.\n\nIn Node.js, I redesigned property PDF generation with parallel image fetching and compression. I migrated 22 transactional templates to Listmonk and added property previews to expiration emails.'
        },
        stack: ['Django', 'Stripe', 'Node.js', 'Amazon S3', 'Listmonk']
      }
    ]
  },
  {
    id: 'work-stratech',
    view: 'work',
    title: { es: 'Stratech International', en: 'Stratech International' },
    subtitle: { es: 'Desarrollador frontend', en: 'Frontend developer' },
    period: { es: 'Octubre de 2023 – mayo de 2025', en: 'October 2023 – May 2025' },
    summary: {
      es: 'Desarrollé paneles de visualización de datos y herramientas para gestionar órdenes de compra para distintos clientes.',
      en: 'I built data visualization dashboards and purchase order management tools for multiple clients.'
    },
    details: {
      es: 'Trabajé en proyectos para clientes como Farmacias del Ahorro, IKEA, BBVA, Cinépolis y Coppel Allux.\n\nDesarrollé paneles de visualización de datos y herramientas para gestionar órdenes de compra con React, Next.js y Tailwind CSS. Integré APIs REST para mostrar datos actualizados.\n\nCreé applets en JavaScript y CSS para administrar contenido de señalización digital en distintas plataformas.',
      en: 'I worked on projects for clients including Farmacias del Ahorro, IKEA, BBVA, Cinépolis, and Coppel Allux.\n\nI built data visualization dashboards and purchase order management tools using React, Next.js, and Tailwind CSS. I integrated REST APIs to display up-to-date data.\n\nI created JavaScript and CSS applets to manage digital signage content across multiple platforms.'
    },
    stack: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'REST APIs']
  },
  {
    id: 'work-skycatch',
    view: 'work',
    title: { es: 'Skycatch', en: 'Skycatch' },
    subtitle: { es: 'Desarrollador frontend', en: 'Frontend developer' },
    period: { es: 'Octubre de 2021 – junio de 2022', en: 'October 2021 – June 2022' },
    summary: {
      es: 'Rediseñé secciones del sitio web de Skycatch e integré un CMS para publicar el blog desde el propio sitio.',
      en: 'I redesigned sections of the Skycatch website and integrated a CMS to publish the blog directly on the site.'
    },
    details: {
      es: 'Rediseñé secciones del sitio web con Next.js y Tailwind CSS e integré Cosmic JS como CMS para publicar el blog directamente desde el portal.\n\nImplementé funcionalidades internas para gestionar y publicar eventos colaborativos, facilitando la coordinación entre equipos.',
      en: 'I redesigned website sections using Next.js and Tailwind CSS and integrated Cosmic JS as a CMS to publish blog posts directly on the site.\n\nI implemented internal features to manage and publish collaborative events, facilitating coordination across teams.'
    },
    stack: ['Next.js', 'Tailwind CSS', 'Cosmic JS']
  },
  {
    id: 'work-duxstar',
    view: 'work',
    title: { es: 'Duxstar Solutions', en: 'Duxstar Solutions' },
    subtitle: { es: 'Técnico de soporte', en: 'Technical support' },
    period: { es: 'Enero de 2020 – junio de 2020', en: 'January 2020 – June 2020' },
    summary: {
      es: 'Brindé soporte técnico a clientes y realicé pruebas de calidad en soluciones de software a medida.',
      en: 'Provided technical support to clients and performed quality assurance testing on custom software solutions.'
    },
    details: {
      es: 'Atendí directamente a clientes para resolver incidencias relacionadas con SQL en soluciones de software a medida.\n\nRealicé pruebas de integridad de datos en bases de datos relacionales y pruebas funcionales de compatibilidad y rendimiento en aplicaciones móviles.',
      en: 'Provided direct technical support to clients, troubleshooting SQL-related issues in custom software solutions.\n\nPerformed relational database integrity testing and functional compatibility and performance testing on mobile applications.'
    },
    stack: ['SQL']
  },
  {
    id: 'project-hacker-garage',
    view: 'projects',
    title: { es: 'Hacker Garage', en: 'Hacker Garage' },
    subtitle: { es: 'Colaboración frontend', en: 'Frontend collaboration' },
    summary: {
      es: 'Colaboré en el diseño y desarrollo de la sección inicial del sitio web oficial de Hacker Garage con Svelte y Tailwind CSS.',
      en: 'I contributed to the design and development of the opening section of Hacker Garage’s official website using Svelte and Tailwind CSS.'
    },
    details: {
      es: 'Participé en la construcción de los componentes de interfaz de la sección inicial de la página principal, utilizando Svelte y Tailwind CSS.',
      en: 'I helped build the user interface components for the opening section of the homepage using Svelte and Tailwind CSS.'
    },
    stack: ['Svelte', 'Tailwind CSS'],
    siteUrl: 'https://hackergarage.mx/'
  },
  {
    id: 'project-portfolio',
    view: 'projects',
    title: { es: 'Portafolio personal', en: 'Personal portfolio' },
    subtitle: { es: 'Proyecto personal', en: 'Personal project' },
    period: { es: '2025 – actualidad', en: '2025–present' },
    summary: {
      es: 'Sitio bilingüe para presentar mi experiencia, mis proyectos y mi CV.',
      en: 'A bilingual website showcasing my work experience, projects, and résumé.'
    },
    details: {
      es: 'Construí el sitio con Next.js y TypeScript. Incluye tema claro y oscuro, tarjetas de proyectos con detalles, y un formulario de contacto que envía correo mediante SMTP.',
      en: 'I built the site with Next.js and TypeScript. It includes light and dark themes, project cards with detailed views, and a contact form that sends email over SMTP.'
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Nodemailer'],
    imageUrl: '/next.svg',
    repoUrl: 'https://github.com/fer0o/portfolio'
  }
]
