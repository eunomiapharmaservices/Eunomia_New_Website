import { articlePath } from "../lib/article-path";
// Legacy WordPress and duplicate URLs, shared by next.config.ts (exact
// paths) and proxy.ts (the same paths with a trailing slash), so every old
// URL reaches its final page in a single redirect.
import articles from "./resource-articles.json";

export type LegacyRedirect = { source: string; destination: string; permanent: true };

export const APEX_HOST = "eunomiapharmaservices.com";
export const CANONICAL_ORIGIN = "https://www.eunomiapharmaservices.com";

const duplicateAiArticle = "ai-in-healthcare-compliance-navigating-opportunities-risks-regulatory-landscapes";

export const legacyRedirects: LegacyRedirect[] = [
  { source: "/resources/articles/eu-ai-act-governance-article-50-pharma", destination: articlePath("eu-ai-act-governance-article-50-pharma"), permanent: true },
  { source: "/resources/articles/phase-iii-pharma-compliance-commercialisation-readiness", destination: articlePath("phase-iii-pharma-compliance-commercialisation-readiness"), permanent: true },
  { source: "/resources/articles/uk-transparency-reporting-guidance-pharma-medtech", destination: articlePath("uk-transparency-reporting-guidance-pharma-medtech"), permanent: true },
  { source: "/about", destination: "/team", permanent: true },
  // Merged into audit-readiness-best-practices (30 Sep 2026).
  { source: "/resources/articles/ensure-audit-readiness-in-pharma-compliance", destination: "/resources/articles/audit-readiness-best-practices", permanent: true },
  { source: "/ensure-audit-readiness-in-pharma-compliance", destination: "/resources/articles/audit-readiness-best-practices", permanent: true },
      { source: "/resources/articles/healthcare-compliance-services", destination: "/services", permanent: true },
      { source: "/resources/articles/compliancetraining", destination: "/services/governance-assurance/pharma-compliance-training", permanent: true },
      { source: "/resources/articles/sop", destination: "/services/governance-assurance/sop-policy-development", permanent: true },
      { source: "/resources/articles/monitoring-and-auditing", destination: "/services/governance-assurance/pharma-compliance-audits", permanent: true },
      { source: "/resources/articles/audits", destination: "/services/governance-assurance/pharma-compliance-audits", permanent: true },
      { source: "/resources/articles/risk-assessment-framework-and-internal-controls", destination: "/services/governance-assurance/pharma-risk-assessment", permanent: true },
      { source: "/resources/articles/fmv", destination: "/resources/fair-market-value-methodology", permanent: true },
      { source: "/resources/articles/material", destination: "/services/shared-services", permanent: true },
      { source: "/resources/articles/transparency", destination: "/services/shared-services", permanent: true },
      { source: "/resources/articles/contact", destination: "/contact", permanent: true },
      // Duplicate of /resources/articles/ai-in-healthcare-compliance; send both old URLs to the original.
      { source: `/resources/articles/${duplicateAiArticle}`, destination: "/resources/articles/ai-in-healthcare-compliance", permanent: true },
      { source: `/${duplicateAiArticle}`, destination: "/resources/articles/ai-in-healthcare-compliance", permanent: true },
      { source: "/fmv", destination: "/services/governance-assurance/fmv-consulting", permanent: true },
      { source: "/transparency", destination: "/services/shared-services", permanent: true },
      { source: "/compliancetraining", destination: "/services/governance-assurance/pharma-compliance-training", permanent: true },
      { source: "/systems-automation", destination: "/services/automation-of-compliance-operations", permanent: true },
      { source: "/category/blog", destination: "/resources#articles", permanent: true },
      // Legacy content URLs identified in Search Console exports (29 Sep 2026).
      { source: "/risk-assessment-framework-and-internal-controls", destination: "/services/governance-assurance/pharma-risk-assessment", permanent: true },
      { source: "/third-party-vendor-management", destination: "/resources/articles/from-risk-to-resilience-why-third-party-risk-management-is-pharmas-biggest-competitive-advantage", permanent: true },
      { source: "/third‑party-vendor-management", destination: "/resources/articles/from-risk-to-resilience-why-third-party-risk-management-is-pharmas-biggest-competitive-advantage", permanent: true },
      { source: "/third%E2%80%91party-vendor-management", destination: "/resources/articles/from-risk-to-resilience-why-third-party-risk-management-is-pharmas-biggest-competitive-advantage", permanent: true },
      { source: "/monitoring-and-auditing", destination: "/services/governance-assurance/pharma-compliance-audits", permanent: true },
      { source: "/compliance", destination: "/services", permanent: true },
      { source: "/material", destination: "/services/promotional-materials-review", permanent: true },
      { source: "/blog", destination: "/resources", permanent: true },
      { source: "/ai-governance", destination: "/services/automation-of-compliance-operations", permanent: true },
      { source: "/audits", destination: "/services/governance-assurance/pharma-compliance-audits", permanent: true },
      { source: "/dataprotection", destination: "/services/governance-assurance#scope-of-support", permanent: true },
      { source: "/sop", destination: "/services/governance-assurance/sop-policy-development", permanent: true },
      // Old WordPress URLs still indexed by Bing / Google (found 28 Sep 2026)
      { source: "/healthcare-compliance-services", destination: "/services", permanent: true },
      { source: "/engagement-with-external-stakeholders", destination: "/services/governance-assurance", permanent: true },
      { source: "/bespoke-compliance-trainings", destination: "/services/governance-assurance/pharma-compliance-training", permanent: true },
      { source: "/compilencetraining", destination: "/services/governance-assurance/pharma-compliance-training", permanent: true },
      { source: "/index", destination: "/", permanent: true },
      // Legacy PHP homepage URL; canonical homepage handles locale selection.
      { source: "/index.php", destination: "/", permanent: true },
      // Still returning 404 in Search Console (16 Nov 2026).
      { source: "/fair-market-value-hcp-compliance", destination: "/resources/articles/fair-market-value-fmv-in-healthcare-compliance", permanent: true },
      { source: "/resources/articles/fair-market-value-hcp-compensation", destination: "/resources/articles/fair-market-value-fmv-in-healthcare-compliance", permanent: true },
      { source: "/tag/pharmaceutical-transparency-reporting", destination: "/resources/articles/transparency-reporting-in-pharmaceutical-industry", permanent: true },
      { source: "/tag/what-is-pharmaceutical-transparency-reporting", destination: "/resources/articles/transparency-reporting-in-pharmaceutical-industry", permanent: true },
      { source: "/tag/what-are-common-pharma-reporting-mistakes", destination: "/resources/articles/top-transparency-reporting-mistakes-pharmaceutical-companies-should-avoid", permanent: true },
      { source: "/tag/how-can-pharma-companies-avoid-reporting-penalties", destination: "/resources/articles/top-transparency-reporting-mistakes-pharmaceutical-companies-should-avoid", permanent: true },
      ...articles
        .map(({ slug }) => ({ source: `/${slug}`, destination: articlePath(slug), permanent: true as const }))
        .filter(({ source, destination }) => source !== destination),
    ];

// Other old WordPress tag archives have no direct replacement.
export const LEGACY_TAG_FALLBACK = { source: "/tag/:tag*", destination: "/resources", permanent: true as const };
