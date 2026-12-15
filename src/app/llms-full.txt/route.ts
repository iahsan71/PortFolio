import { faqData } from "../../data/faqData";
import { personalInfo, projectsData } from "../../data/portfolioData";

export const dynamic = "force-static";

const BASE = "https://www.ahsanafzal.com";

export function GET() {
    const projects = projectsData
        .map((p) =>
            [
                `### ${p.title}`,
                `${BASE}/work/${p.slug}/`,
                `${p.ownership}. Role: ${p.role}. Built with: ${p.technologies.join(", ")}.`,
                p.fullDescription,
            ].join("\n"),
        )
        .join("\n\n");

    const body = `# Ahsan Afzal, full stack AI engineer: full text

> Short index: ${BASE}/llms.txt

${personalInfo.longBio}

## Case studies

${projects}

## Questions and answers

${faqData.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}

## Related sites

- Blog: https://blogs.ahsanafzal.com
- DEV//REALITY: https://devreality.ahsanafzal.com
- API Radar: https://apis.ahsanafzal.com
- FormFix: https://formfix.ahsanafzal.com
`;

    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
