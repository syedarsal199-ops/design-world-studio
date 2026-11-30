import type { Metadata } from 'next';
import Page from '@/components/Page';
import { HTML } from '@/content/blog-ai-tenant-screening-software-2026';

const TITLE = "AI Tenant Screening Software in 2026: Real Pricing, the SafeRent Settlement, and the New Rules You Can't Ignore";
const META_TITLE = 'AI Tenant Screening Software in 2026';
const DESCRIPTION =
  'A $2.2M settlement over an AI screening score changed what landlords have to document. Real 2026 pricing for RentSpree, TurboTenant and Avail, and the new Colorado AI Act rules for tenant screening.';
const URL = 'https://www.designworldstudio.com/blog-ai-tenant-screening-software-2026';
const IMAGE = 'https://www.designworldstudio.com/favicon.svg';

export const metadata: Metadata = {
  title: META_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/blog-ai-tenant-screening-software-2026' },
  keywords: [
    'AI tenant screening software',
    'tenant screening software 2026',
    'best tenant screening service for landlords',
    'AI tenant screening lawsuit',
    'SafeRent settlement',
    'Colorado AI Act tenant screening',
    'RentSpree vs TurboTenant',
    'rental application fraud detection',
    'AI tenant screening cost',
  ],
  openGraph: {
    title: META_TITLE,
    description: DESCRIPTION,
    url: URL,
    type: 'article',
    images: [{ url: IMAGE, width: 512, height: 512, alt: 'Design World Studio' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

const ARTICLE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: TITLE,
  description: DESCRIPTION,
  image: IMAGE,
  datePublished: '2026-11-30',
  dateModified: '2026-11-30',
  mainEntityOfPage: URL,
  author: { '@type': 'Organization', name: 'Design World Studio' },
  publisher: {
    '@type': 'Organization',
    name: 'Design World Studio',
    logo: { '@type': 'ImageObject', url: 'https://www.designworldstudio.com/favicon.svg' },
  },
  about: [
    { '@type': 'Thing', name: 'AI Tenant Screening' },
    { '@type': 'Thing', name: 'Property Management Software' },
    { '@type': 'Thing', name: 'Real Estate Technology' },
  ],
  citation: [
    'Louis v. SafeRent Solutions, LLC settlement (D. Mass., approved November 20, 2024)',
    "Colorado AI Act (SB24-205), as amended by SB25B-004",
    'RentEngine Q2 2026 Leasing Data Report',
    'The Close: Best Tenant Screening Services for Landlords 2026',
  ],
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does AI tenant screening software cost in 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'Most platforms price per applicant rather than as a flat fee: $24.99-$55 per applicant across RentSpree, TurboTenant, Avail, RentPrep and Baselane, usually layered on top of a $0-$20/month platform subscription. Add-on income verification typically costs an extra $10.',
      },
    },
    {
      '@type': 'Question',
      name: 'What was the SafeRent tenant screening lawsuit about?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'SafeRent Solutions settled a federal disparate-impact lawsuit for over $2.2 million in November 2024 after its scoring algorithm was alleged to disproportionately disadvantage Black and Hispanic applicants using housing vouchers by ignoring voucher coverage and over-weighting credit history. SafeRent can no longer use that score for voucher-holding applicants and must have any replacement model independently validated.',
      },
    },
    {
      '@type': 'Question',
      name: "Does Colorado's AI Act apply to landlords and property managers?",
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          "Yes. As of this writing, it takes effect June 30, 2026, and explicitly treats tenant-screening and fraud-scoring systems as \"high-risk AI\" when they are a substantial factor in a leasing decision. Landlords acting as deployers have to run impact assessments, review annually for discrimination, and disclose the AI's role and the data it used on any denial.",
      },
    },
    {
      '@type': 'Question',
      name: 'Is AI tenant screening actually biased, or was SafeRent a one-off?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          "SafeRent is the highest-profile settled case, but it isn't an isolated allegation - similar claims have targeted other screening algorithms going back several years, and the underlying mechanism (a model trained on historical credit and income data reproducing existing disparities) applies to any vendor's scoring product, not just one company's. That's the reasoning behind Colorado's law requiring an annual discrimination review rather than a one-time check.",
      },
    },
    {
      '@type': 'Question',
      name: 'How common is rental application fraud in 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          "RentEngine's Q2 2026 data found only 32% of submitted rental applications get approved, with fraud detection now treated as core functionality rather than an add-on. The same automation that speeds up legitimate applicants also raises the stakes for catching a forged pay stub or bank statement before it's approved.",
      },
    },
    {
      '@type': 'Question',
      name: "Can a landlord just rely on the screening software's recommendation?",
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          "Not safely, and in states like Colorado, not legally either. Both the SafeRent settlement and Colorado's AI Act point the same direction: the score is one input, a human has to be able to explain a denial in plain language, and an applicant needs a real path to correct the record and ask for a human review.",
      },
    },
    {
      '@type': 'Question',
      name: 'Which screening tool is cheapest for a small landlord?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          "Baselane's $24.99-per-applicant report is currently the lowest price among the major platforms, with RentPrep's $29 credit-only or background-only options close behind for landlords who don't need a full combined report.",
      },
    },
  ],
};

export default function RoutePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <Page route="blog-ai-tenant-screening-software-2026" html={HTML} />
    </>
  );
}
