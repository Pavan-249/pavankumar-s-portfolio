// Shared SEO constants and structured-data builders.
// Every page references the same Person entity (by @id) so search engines and
// AI answer engines resolve one consistent identity for "Pavankumar Suresh".

export const SITE_NAME = 'Pavankumar Suresh';
export const RESUME_PDF = '/pavankumar-suresh-data-engineer-resume.pdf';
export const OG_IMAGE = '/og-image.png';
export const OG_IMAGE_ALT = 'Pavankumar Suresh, Data Engineer, Databricks Certified, Seattle';

// Verified profiles only (both are linked from the site itself).
export const SAME_AS = [
  'https://www.linkedin.com/in/pavankumar-suresh/',
  'https://github.com/Pavan-249',
];

const abs = (path: string, site: URL) => new URL(path, site).href;

export const personId = (site: URL) => abs('/#person', site);
export const websiteId = (site: URL) => abs('/#website', site);

/** Full Person entity. Facts are taken from the current resume; nothing inferred. */
export function person(site: URL) {
  return {
    '@type': 'Person',
    '@id': personId(site),
    name: 'Pavankumar Suresh',
    url: abs('/', site),
    image: abs('/pavan.webp', site),
    jobTitle: 'Data Engineer',
    description:
      'Databricks Certified Data Engineer Professional in Seattle with experience in data pipelines, APIs, and CI/CD using Databricks, Python, AWS, and Azure.',
    email: 'mailto:pavands@uw.edu',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Seattle',
      addressRegion: 'WA',
      addressCountry: 'US',
    },
    worksFor: {
      '@type': 'CollegeOrUniversity',
      name: 'University of Washington',
      url: 'https://www.washington.edu/',
    },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'University of Washington', url: 'https://www.washington.edu/' },
      { '@type': 'CollegeOrUniversity', name: 'Vellore Institute of Technology' },
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Databricks Certified Data Engineer Professional',
        credentialCategory: 'certification',
        recognizedBy: { '@type': 'Organization', name: 'Databricks' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'AWS Certified Cloud Practitioner',
        credentialCategory: 'certification',
        recognizedBy: { '@type': 'Organization', name: 'Amazon Web Services' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Microsoft Azure Fundamentals',
        credentialCategory: 'certification',
        recognizedBy: { '@type': 'Organization', name: 'Microsoft' },
      },
    ],
    knowsAbout: [
      'Data Engineering',
      'Apache Spark',
      'PySpark',
      'Databricks',
      'Delta Lake',
      'Apache Iceberg',
      'Apache Hudi',
      'Apache Kafka',
      'Apache Airflow',
      'dbt',
      'DuckDB',
      'AWS',
      'Microsoft Azure',
      'Google Cloud Platform',
      'Data Lakehouse',
      'Graph Analytics',
    ],
    sameAs: SAME_AS,
  };
}

/** Lightweight reference used for article authors and resume pages. */
export const personRef = (site: URL) => ({
  '@type': 'Person',
  '@id': personId(site),
  name: 'Pavankumar Suresh',
  url: abs('/', site),
});

export function website(site: URL) {
  return {
    '@type': 'WebSite',
    '@id': websiteId(site),
    url: abs('/', site),
    name: SITE_NAME,
    inLanguage: 'en',
    publisher: { '@id': personId(site) },
  };
}

export function breadcrumbs(site: URL, items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path, site),
    })),
  };
}

/** Article <title>: keep the brand suffix only while the result stays short enough to display in full. */
export function articleTitle(base: string) {
  const full = `${base} | ${SITE_NAME}`;
  return full.length <= 65 ? full : base;
}

/** Dates in frontmatter are calendar dates (UTC midnight); format them in UTC so every build agrees. */
export function formatDate(date: Date, opts: Intl.DateTimeFormatOptions) {
  return date.toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
}
