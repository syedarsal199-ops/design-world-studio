import type { Metadata } from 'next';
import Page from '@/components/Page';
import { HTML } from '@/content/blog-real-estate-website-ada-compliance-2026';

const TITLE = 'Is Your Real Estate Website ADA Compliant? What the 2026 Lawsuit Data Actually Shows';
const META_TITLE = 'Real Estate Website ADA Compliance in 2026';
const DESCRIPTION =
  '8,667 ADA website lawsuits were filed in 2025. Real 2026 data on who actually gets sued, why IDX sites carry their own risk, and what remediation really costs.';
const URL = 'https://www.designworldstudio.com/blog-real-estate-website-ada-compliance-2026';
const IMAGE = 'https://www.designworldstudio.com/favicon.svg';

export const metadata: Metadata = {
  title: META_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/blog-real-estate-website-ada-compliance-2026' },
  keywords: [
    'real estate website ADA compliance',
    'ADA compliant real estate website',
    'WCAG 2.2 real estate website',
    'website accessibility lawsuit real estate',
    'IDX website accessibility',
    'ADA website lawsuit 2026',
    'real estate website accessibility audit',
    'accessibility overlay widget lawsuit',
    'website accessibility remediation cost',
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
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
  mainEntityOfPage: URL,
  author: { '@type': 'Organization', name: 'Design World Studio' },
  publisher: {
    '@type': 'Organization',
    name: 'Design World Studio',
    logo: { '@type': 'ImageObject', url: 'https://www.designworldstudio.com/favicon.svg' },
  },
  about: [
    { '@type': 'Thing', name: 'Website Accessibility' },
    { '@type': 'Thing', name: 'ADA Compliance' },
    { '@type': 'Thing', name: 'Real Estate Technology' },
  ],
  citation: [
    'Seyfarth Shaw ADA Title III Lawsuit Tracking',
    'UsableNet 2025 Digital Accessibility Lawsuit Report',
    'National Association of Realtors',
  ],
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Does the ADA actually apply to real estate websites?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'It’s legally unsettled at the federal level — the ADA itself never mentions websites, and courts are split on when a business site counts as a "place of public accommodation." In practice, that ambiguity hasn’t stopped thousands of lawsuits and demand letters from being filed every year, real estate brokerages included, so treating it as settled risk is the safer assumption regardless of the legal theory.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is real estate actually a target for these lawsuits?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'Less than other industries — real estate agencies and properties made up under 1% of 2025 digital accessibility filings, versus nearly 70% for e-commerce. But smaller businesses with weaker defenses have become a growing share of who actually gets sued and settles, and a brokerage site touches almost every high-risk feature (IDX search, photo galleries, PDF disclosures, lead forms) at once.',
      },
    },
    {
      '@type': 'Question',
      name: 'Will an accessibility overlay widget protect my site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'No. A rising number of 2025 lawsuits specifically named sites that already had an overlay widget installed, alleging the underlying code-level barriers were never fixed. Courts and plaintiffs’ firms now expect real remediation, not a bolt-on script.',
      },
    },
    {
      '@type': 'Question',
      name: "What does it cost to fix a real estate website's accessibility?",
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'Realistic 2026 ranges run from $2,000–$8,000 for a small brochure site, $5,000–$15,000 for a standard marketing site, and $15,000–$50,000+ for a full IDX-powered site with dynamic search and forms — plus ongoing monitoring, commonly $300–$1,800 a month depending on the level of support.',
      },
    },
    {
      '@type': 'Question',
      name: 'What happens if I get a demand letter?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'Most of these claims settle, typically in the $5,000–$20,000 range before legal defense costs, which can add meaningfully more even on a quick settlement. Getting a real audit and starting remediation immediately — rather than ignoring it or relying on an overlay — is consistently the cheaper and faster path, and it reduces the odds of a repeat claim.',
      },
    },
    {
      '@type': 'Question',
      name: 'What WCAG standard should I be building to?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'WCAG 2.2 AA is the standard referenced in most current settlement agreements and demand letters. It adds a handful of practical requirements over 2.1 — visible focus indicators, larger tap targets, alternatives to drag-only interactions, and not forcing users to re-enter information — that matter specifically for listing search and lead forms.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can this be fixed during a planned redesign instead of as its own project?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          'Yes, and it’s usually the more efficient path — accessibility is far cheaper to build in from the start than to retrofit afterward. If a redesign is already on your roadmap, folding a real audit into the build plan avoids paying for the fix twice.',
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
      <Page route="blog-real-estate-website-ada-compliance-2026" html={HTML} />
    </>
  );
}
