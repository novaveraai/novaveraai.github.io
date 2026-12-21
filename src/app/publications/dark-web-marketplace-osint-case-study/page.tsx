import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import { site } from "@/lib/site";

const ARTICLE = {
  title:
    "Identifying Duplicate Dark-Web Marketplace Infrastructure: An OSINT Case Study",
  description:
    "A passive OSINT case study of two apparently separate dark-web marketplaces displaying nearly identical layouts, catalogues, vendors and ratings.",
  date: "2026-12-21",
  dateDisplay: "December 21, 2026",
  readTime: "7 min read",
  tags: [
    "OSINT",
    "OpenSourceIntelligence",
    "Cybersecurity",
    "DarkWebResearch",
    "ThreatIntelligence",
    "WebInfrastructure",
    "WebsiteCloning",
    "ImpersonationDetection",
    "PassiveReconnaissance",
    "TorNetwork",
    "OnionServices",
    "FraudPrevention",
    "ResearchEthics",
    "SecurityResearch",
    "CaseStudy",
    "NovaVeraAI",
    "AIResearch",
    "IndependentResearch",
    "CybersecurityAwareness",
    "MarketplaceAnalysis",
    "FrontendAnalysis",
    "TechnicalAttribution",
    "ResponsibleResearch",
  ],
  author: site.founder.name,
  authorTitle: site.founder.designation,
};

export const metadata: Metadata = {
  title: ARTICLE.title,
  description: ARTICLE.description,
  keywords: [
    "OSINT case study",
    "dark web marketplace analysis",
    "duplicate marketplace infrastructure",
    "open source intelligence",
    "website cloning detection",
    "dark web OSINT",
    "Tor onion services research",
    "passive OSINT investigation",
    "cybersecurity research",
    "threat intelligence",
    "impersonation detection",
    "marketplace template analysis",
    "Nova Vera AI Robotics Lab",
    "Lion S. Asjad Ali Jafri",
    "independent cybersecurity research",
  ],
  authors: [{ name: ARTICLE.author }],
  openGraph: {
    type: "article",
    title: ARTICLE.title,
    description: ARTICLE.description,
    url: `${site.url}/publications/dark-web-marketplace-osint-case-study`,
    siteName: site.name,
    publishedTime: ARTICLE.date,
    authors: [ARTICLE.author],
    tags: ARTICLE.tags,
    images: [
      {
        url: `${site.url}/profile/founder-portrait.webp`,
        width: 1200,
        height: 1200,
        alt: `${ARTICLE.author} — ${ARTICLE.authorTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ARTICLE.title,
    description: ARTICLE.description,
    images: [`${site.url}/profile/founder-portrait.webp`],
  },
  alternates: {
    canonical: `${site.url}/publications/dark-web-marketplace-osint-case-study`,
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: ARTICLE.title,
  description: ARTICLE.description,
  image: `${site.url}/profile/founder-portrait.webp`,
  datePublished: ARTICLE.date,
  author: {
    "@type": "Person",
    name: ARTICLE.author,
    jobTitle: ARTICLE.authorTitle,
    image: `${site.url}/profile/founder-portrait.webp`,
    url: site.url,
  },
  publisher: {
    "@type": "ResearchOrganization",
    name: site.name,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/profile/founder-portrait.webp`,
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${site.url}/publications/dark-web-marketplace-osint-case-study`,
  },
  keywords: ARTICLE.tags.join(", "),
};

const RESEARCH_META = {
  category:
    "Cybersecurity | Open-Source Intelligence (OSINT) | Web Infrastructure Analysis",
  type: "Passive Observational Case Study",
  level: "Preliminary",
};

const bulletItems = (items: string[]) =>
  items.map((item) => (
    <li key={item} className="flex items-start gap-3">
      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
      <span>{item}</span>
    </li>
  ));

export default function DarkWebMarketplaceOsintCaseStudyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <section className="container-nv pt-16">
        <Link
          href="/publications"
          className="inline-flex items-center gap-1.5 text-xs text-text-muted transition-colors hover:text-brand-primary"
        >
          <ArrowLeft size={14} /> All publications
        </Link>
      </section>

      <section className="container-nv pt-8 pb-12">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="accent-bar" />
            <span className="mono text-[11px] uppercase tracking-[0.22em] text-text-muted">
              OSINT Case Study
            </span>
          </div>
          <h1 className="text-3xl font-semibold leading-[1.15] tracking-tight md:text-5xl">
            Identifying Duplicate Dark-Web Marketplace Infrastructure
          </h1>
          <p className="mt-4 text-lg text-text-secondary">
            An OSINT Case Study
          </p>

          <div className="mt-6 flex items-center gap-4">
            <img
              src="/profile/founder-portrait.webp"
              alt={`${ARTICLE.author} — ${ARTICLE.authorTitle}, ${site.name}`}
              width={96}
              height={96}
              className="h-20 w-20 shrink-0 rounded-full border border-white/10 object-cover md:h-24 md:w-24"
            />
            <div>
              <p className="font-heading text-xl text-white md:text-2xl">
                {ARTICLE.author}
              </p>
              <p className="mono mt-1 text-[11px] uppercase tracking-[0.22em] text-text-muted">
                {ARTICLE.authorTitle} · {site.name}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-line-soft py-4 text-xs text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <User size={14} />
              {ARTICLE.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} />
              {ARTICLE.dateDisplay}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} />
              {ARTICLE.readTime}
            </span>
          </div>
        </div>
      </section>

      <section className="container-nv pb-16">
        <div className="mx-auto max-w-3xl">
          <article className="space-y-6 text-base leading-relaxed text-text-secondary">
            <GlassCard className="p-6">
              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    Published by
                  </dt>
                  <dd className="mt-1 text-white">{site.name}</dd>
                </div>
                <div>
                  <dt className="mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    Research Type
                  </dt>
                  <dd className="mt-1 text-white">{RESEARCH_META.type}</dd>
                </div>
                <div>
                  <dt className="mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    Research Category
                  </dt>
                  <dd className="mt-1 text-white">{RESEARCH_META.category}</dd>
                </div>
                <div>
                  <dt className="mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    Research Level
                  </dt>
                  <dd className="mt-1 text-white">{RESEARCH_META.level}</dd>
                </div>
              </dl>
            </GlassCard>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              Abstract
            </h2>
            <p>
              During a preliminary exploration of publicly accessible Tor
              onion-service search results, two apparently separate dark-web
              marketplaces were observed displaying remarkably similar website
              structures, product catalogues, vendor information and ratings.
            </p>
            <p>
              Although the marketplaces operated under different names and
              different onion addresses, their visible content appeared almost
              identical.
            </p>
            <p>
              This observation raised an important cybersecurity research
              question:
            </p>
            <p className="font-medium text-white">
              Are these independently operated marketplaces, cloned websites,
              or different deployments of a shared marketplace template and
              data source?
            </p>
            <p>
              This case study documents the observed similarities, interface
              differences, potential explanations and limitations of the
              investigation.
            </p>
            <p>
              The identities and onion addresses of the observed websites have
              deliberately been anonymized.
            </p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              1. Introduction
            </h2>
            <p>
              The Tor network supports privacy-preserving communication and
              provides access to onion services.
            </p>
            <p>
              However, the ecosystem also contains suspicious services,
              fraudulent marketplaces, impersonation websites and potentially
              malicious platforms.
            </p>
            <p>
              One interesting challenge in dark-web OSINT is identifying
              relationships between apparently independent websites.
            </p>
            <p>
              During a preliminary exploration of onion-service search results,
              two suspicious marketplace websites attracted attention because
              of their unusually high degree of similarity.
            </p>
            <p>
              For ethical and security reasons, this research remained limited
              to passive observation of publicly visible pages.
            </p>
            <p>
              No accounts were created, vendors contacted, transactions
              attempted or files downloaded.
            </p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              2. Research Subjects
            </h2>
            <p>
              For this case study, the two observed websites are identified as:
            </p>
            <ul className="!mt-4 space-y-3 !pl-0">
              {bulletItems([
                "Marketplace A: An onion marketplace with a relatively basic interface.",
                "Marketplace B: An onion marketplace with additional branding and interface elements.",
              ])}
            </ul>
            <p>
              Their actual names, onion addresses and identifying information
              are intentionally withheld.
            </p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              3. Initial Observations
            </h2>
            <p>
              Both websites displayed remarkably similar characteristics. The
              following similarities were observed:
            </p>
            <div className="!mt-6 overflow-x-auto rounded-lg border border-line-soft">
              <table className="w-full text-sm">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-white">
                      Component
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-white">
                      Marketplace A
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-white">
                      Marketplace B
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-soft">
                  {[
                    "General layout",
                    "Product catalogue",
                    "Vendor listings",
                    "Vendor ratings",
                    "Product descriptions",
                    "Navigation structure",
                    "Page organization",
                  ].map((component) => (
                    <tr key={component}>
                      <td className="px-4 py-2.5">{component}</td>
                      <td className="px-4 py-2.5">Similar</td>
                      <td className="px-4 py-2.5">Similar</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The observed product catalogue contained multiple pages, with
              nine pages reported to have substantially matching listings.
            </p>
            <p>
              Vendor names, ratings and product descriptions also appeared to
              match.
            </p>
            <p>
              These similarities suggest a possible relationship between the
              two websites, although their underlying technical relationship
              remains unverified.
            </p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              4. Interface and Design Comparison
            </h2>
            <p>
              One noticeable difference involved the presentation and
              branding.
            </p>
            <p>
              Marketplace A appeared comparatively basic, while Marketplace B
              included additional interface elements.
            </p>
            <p>The differences included:</p>
            <ul className="!mt-4 space-y-3 !pl-0">
              {bulletItems([
                "A more prominent marketplace logo.",
                "Additional branding elements.",
                "A shopping-cart-style interface.",
                "An additional warning or information notice.",
                "A more polished visual presentation.",
              ])}
            </ul>
            <p>
              The underlying page structures and visible content nevertheless
              appeared substantially similar.
            </p>

            <h3 className="!mt-10 text-xl font-semibold text-white">
              Frontend Architecture Observations
            </h3>
            <p>
              From a web-development perspective, the websites appeared to use
              a traditional HTML and CSS presentation approach.
            </p>
            <p>
              Their visible pages did not immediately resemble a modern
              React-based single-page application.
            </p>
            <p>However, this is only a visual observation.</p>
            <p>
              The actual frontend framework, backend language, database
              technology and server architecture cannot be established from
              appearance alone.
            </p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              5. Potential Technical Explanations
            </h2>
            <p>
              There are several possible explanations for these similarities.
            </p>

            <h3 className="!mt-10 text-xl font-semibold text-white">
              Hypothesis A: Website Cloning
            </h3>
            <p>
              One marketplace may have copied the visible design and content
              of another.
            </p>
            <p>
              This could explain the matching product descriptions, vendor
              listings and page structures.
            </p>

            <h3 className="!mt-10 text-xl font-semibold text-white">
              Hypothesis B: Shared Marketplace Template
            </h3>
            <p>
              Both websites may use the same marketplace software or a shared
              frontend template.
            </p>
            <p>
              A common template could explain their similar navigation, page
              organization and interface components.
            </p>

            <h3 className="!mt-10 text-xl font-semibold text-white">
              Hypothesis C: Shared Data Source
            </h3>
            <p>
              The websites may obtain their visible product and vendor
              information from the same underlying dataset.
            </p>
            <p>
              This could explain why their catalogues and ratings appear
              identical.
            </p>

            <h3 className="!mt-10 text-xl font-semibold text-white">
              Hypothesis D: Impersonation or Fraudulent Mirrors
            </h3>
            <p>
              One or both websites could be impersonation services designed to
              imitate another marketplace.
            </p>
            <p>
              Such websites may attempt to exploit users who cannot distinguish
              between legitimate services and fraudulent copies.
            </p>
            <p>None of these hypotheses has been technically confirmed.</p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              6. Suspicious Marketplace Content
            </h2>
            <p>
              During passive observation, the websites displayed advertisements
              for several categories of potentially illegal or dangerous
              products and services.
            </p>
            <p>These included:</p>
            <ul className="!mt-4 space-y-3 !pl-0">
              {bulletItems([
                "Identity documents and passport-related listings.",
                "Financial information and payment-card-related listings.",
                "Deepfake-related material.",
                "Controlled substances and potentially dangerous medicines.",
                "Fraud-related and hacking-related advertisements.",
              ])}
            </ul>
            <p>
              These observations indicate that the websites may be associated
              with illicit marketplace activity.
            </p>
            <p>
              However, the authenticity of the advertisements, products and
              vendor identities could not be independently established.
            </p>
            <p>
              No sensitive product information or personal records are
              reproduced in this publication.
            </p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              7. OSINT Indicators
            </h2>
            <p>
              The following indicators were considered relevant to the
              preliminary assessment:
            </p>
            <ol className="!mt-4 list-decimal space-y-2 !pl-6">
              <li>Similarity of website layouts.</li>
              <li>Matching product descriptions.</li>
              <li>Matching vendor names.</li>
              <li>Matching vendor ratings.</li>
              <li>Similarity across multiple catalogue pages.</li>
              <li>
                Differences in branding and additional interface components.
              </li>
              <li>Similarity of navigation and page organization.</li>
            </ol>
            <p>
              Collectively, these observations provide grounds for further
              passive research.
            </p>
            <p>
              However, visual similarity alone cannot establish common
              ownership, shared hosting, shared databases or coordinated
              criminal activity.
            </p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              8. Limitations of the Research
            </h2>
            <p>This case study has several important limitations.</p>
            <ul className="!mt-4 space-y-3 !pl-0">
              {bulletItems([
                "No backend infrastructure was examined.",
                "No server ownership was established.",
                "No database access was attempted.",
                "No source-code comparison was performed.",
                "No cryptographic relationship between the websites was established.",
                "No vendor identities were verified.",
                "No financial transactions were conducted.",
              ])}
            </ul>
            <p>
              Consequently, this research should be treated as a preliminary
              observational case study rather than a confirmed technical
              attribution investigation.
            </p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              9. Cybersecurity and Research Ethics
            </h2>
            <p>
              Dark-web OSINT requires careful consideration of privacy, safety
              and research ethics.
            </p>
            <p>This investigation deliberately avoided:</p>
            <ul className="!mt-4 space-y-3 !pl-0">
              {bulletItems([
                "Purchasing illegal products.",
                "Contacting marketplace vendors.",
                "Downloading suspicious files.",
                "Collecting stolen identity information.",
                "Testing payment mechanisms.",
                "Accessing private accounts or restricted systems.",
              ])}
            </ul>
            <p>
              The purpose of this research is to understand suspicious website
              structures, identify potential impersonation indicators and
              encourage responsible cybersecurity awareness.
            </p>

            <h2 className="!mt-12 text-2xl font-semibold text-white">
              10. Conclusion
            </h2>
            <p>
              The observation of two apparently separate onion marketplaces
              displaying substantially identical content presents an
              interesting case for cybersecurity and OSINT research.
            </p>
            <p>
              Their matching product catalogues, vendor information, ratings
              and page structures raise questions about website cloning,
              shared marketplace templates and possible impersonation.
            </p>
            <p>
              Although the precise relationship between the websites remains
              unknown, the observations demonstrate why comparative website
              analysis can be useful in preliminary OSINT investigations.
            </p>
            <p>
              Further conclusions would require independently verified
              technical evidence.
            </p>
            <p className="!mt-8 font-heading text-lg text-white">
              Research principle: Observe, document, verify and never assume.
            </p>

            <div className="!mt-12 border-t border-line-soft pt-8">
              <h2 className="text-2xl font-semibold text-white">
                About Nova Vera AI &amp; Robotics Lab
              </h2>
              <p className="mt-4">
                Nova Vera AI &amp; Robotics Lab is an independent AI research
                and technology initiative exploring Artificial Intelligence,
                Robotics, Software Engineering, Cybersecurity and emerging
                computational technologies.
              </p>
              <p>
                Our objective is to promote technical learning, responsible
                research and practical innovation.
              </p>
              <p className="!mt-6 font-heading text-lg text-white">
                Engineering Intelligence. Exploring Tomorrow.
              </p>
            </div>

            <p className="!mt-12 text-sm italic text-text-muted">
              — {ARTICLE.author}, {ARTICLE.authorTitle}
            </p>
          </article>

          {/* Tags */}
          <div className="mt-12 border-t border-line-soft pt-8">
            <p className="mono mb-3 text-[10px] uppercase tracking-[0.18em] text-text-muted">
              Hashtags
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ARTICLE.tags.map((tag) => (
                <span
                  key={tag}
                  className="mono rounded border border-line-soft px-2 py-0.5 text-[10px] uppercase tracking-wider text-text-muted"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Author card */}
          <GlassCard className="mt-12 p-6">
            <div className="flex items-start gap-4">
              <img
                src="/profile/founder-portrait.webp"
                alt={`${ARTICLE.author} — ${ARTICLE.authorTitle}`}
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 shrink-0 rounded-full border border-white/10 object-cover"
              />
              <div>
                <p className="font-heading text-base text-white">
                  {ARTICLE.author}
                </p>
                <p className="mono mt-1 text-[10px] uppercase tracking-[0.18em] text-text-muted">
                  {ARTICLE.authorTitle}
                </p>
                <p className="mt-3 text-sm text-text-secondary">
                  Founder of {site.name}. Building independent AI &amp;
                  robotics research from the ground up.
                </p>
              </div>
            </div>
          </GlassCard>

          {/* Bottom nav */}
          <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/publications"
              className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-brand-primary"
            >
              <ArrowLeft size={14} /> All publications
            </Link>
            <Link href="/certifications" className="btn btn-ghost text-xs">
              View certifications
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}