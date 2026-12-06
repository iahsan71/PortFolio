/**
 * Descriptive internal-link anchors for the six case studies, plus a balanced
 * "related case studies" map: every case study links to two others and receives
 * exactly two such links back (a ring: each slug links to the next two in order).
 * Lord's Hub is a client project and is described as one.
 */
export interface CaseStudyLink {
    slug: string;
    anchor: string;
}

export const CASE_STUDY_LINKS: CaseStudyLink[] = [
    { slug: "nextassist-ai", anchor: "NextAssist AI case study: AI chatbot platform" },
    { slug: "nexa", anchor: "Nexa case study: AI hiring and applicant tracking platform" },
    { slug: "tealpot", anchor: "Tealpot case study: on-demand local services marketplace" },
    { slug: "vootee", anchor: "Vootee case study: real-time polling and voting platform" },
    { slug: "lordshub", anchor: "Lord's Hub case study: gaming marketplace built for a client" },
    { slug: "developer-portfolio", anchor: "Developer portfolio case study: editorial Next.js portfolio" },
];

export function getRelatedCaseStudies(slug: string): CaseStudyLink[] {
    const i = CASE_STUDY_LINKS.findIndex((c) => c.slug === slug);
    if (i === -1) return [];
    const n = CASE_STUDY_LINKS.length;
    return [CASE_STUDY_LINKS[(i + 1) % n], CASE_STUDY_LINKS[(i + 2) % n]];
}
