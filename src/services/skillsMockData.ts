import { SkillsSectionContent } from '@/models/skills'

export const skillsMockData: SkillsSectionContent = {
  title: { es: 'Habilidades', en: 'Skills' },
  domainsTitle: { es: 'Integraciones y herramientas', en: 'Integrations and tools' },
  core: [
    {
      id: 'react',
      name: { es: 'React y Next.js', en: 'React and Next.js' },
      icons: ['react', 'nextjs'],
      certificateId: 'react-js',
      usage: {
        es: 'Portal de Casas y Terrenos, Panel PRO y Admin Panel.',
        en: 'Casas y Terrenos portal, Panel PRO, and Admin Panel.'
      }
    },
    {
      id: 'django',
      name: { es: 'Python y Django', en: 'Python and Django' },
      icons: ['python', 'django'],
      usage: {
        es: 'APIs inmobiliarias, reportes e Intendere.',
        en: 'Real estate APIs, reporting, and Intendere.'
      }
    },
    {
      id: 'flutter',
      name: { es: 'Flutter y Dart', en: 'Flutter and Dart' },
      icons: ['flutter', 'dart'],
      usage: {
        es: 'Inventario y CRM móvil en Pro Mobile.',
        en: 'Mobile inventory and CRM in Pro Mobile.'
      }
    },
    {
      id: 'node',
      name: { es: 'Node.js', en: 'Node.js' },
      icons: ['nodejs'],
      usage: {
        es: 'Generación de fichas PDF y correos transaccionales.',
        en: 'Property PDF generation and transactional email.'
      }
    },
    {
      id: 'typescript',
      name: { es: 'TypeScript', en: 'TypeScript' },
      icons: ['typescript'],
      usage: {
        es: 'Componentes de interfaz y el portafolio bilingüe.',
        en: 'UI components and this bilingual portfolio.'
      }
    },
    {
      id: 'postgres',
      name: { es: 'PostgreSQL', en: 'PostgreSQL' },
      icons: ['postgresql'],
      usage: {
        es: 'Consultas por lotes y transacciones de inventario.',
        en: 'Batch queries and inventory transactions.'
      }
    }
  ],
  domains: [
    {
      id: 'payments',
      title: { es: 'Pagos', en: 'Payments' },
      items: [
        { label: { es: 'Stripe', en: 'Stripe' }, icons: ['stripe'] },
        { label: { es: 'Webhooks idempotentes', en: 'Idempotent webhooks' }, icons: ['webhook'] }
      ]
    },
    {
      id: 'search',
      title: { es: 'Búsqueda', en: 'Search' },
      items: [
        { label: { es: 'Meilisearch', en: 'Meilisearch' }, icons: ['meilisearch'] },
        { label: { es: 'MapLibre', en: 'MapLibre' }, icons: ['maplibre'] }
      ]
    },
    {
      id: 'aws',
      title: { es: 'Nube y acceso', en: 'Cloud and authentication' },
      items: [
        { label: { es: 'Amazon S3', en: 'Amazon S3' }, icons: ['aws-s3'] },
        { label: { es: 'AWS Amplify y Cognito', en: 'AWS Amplify and Cognito' }, icons: ['aws-amplify', 'aws-cognito'] }
      ]
    },
    {
      id: 'testing',
      title: { es: 'Pruebas y entrega', en: 'Testing and delivery' },
      items: [
        { label: { es: 'Vitest y pytest', en: 'Vitest and pytest' }, icons: ['vitest', 'pytest'] },
        { label: { es: 'Git y GitHub', en: 'Git and GitHub' }, icons: ['git', 'github'] }
      ]
    }
  ]
}
