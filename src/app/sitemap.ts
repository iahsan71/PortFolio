import { MetadataRoute } from "next";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { projectsData } from "../data/portfolioData";

export const dynamic = "force-static";

function getLastModified(files: string[], fallbackIso: string): Date {
    for (const relPath of files) {
        try {
            const gitDate = execSync(`git log -1 --format=%cI -- "${relPath}"`, {
                encoding: "utf8",
                stdio: ["ignore", "pipe", "ignore"]
            }).trim();
            if (gitDate) {
                const parsed = new Date(gitDate);
                if (!Number.isNaN(parsed.getTime())) return parsed;
            }
        } catch {
            // Fall through to filesystem mtime or explicit content date on shallow CI clones
        }
    }

    for (const relPath of files) {
        try {
            const absPath = path.join(process.cwd(), relPath);
            if (fs.existsSync(absPath)) {
                return fs.statSync(absPath).mtime;
            }
        } catch {
            // Ignore stat errors
        }
    }

    return new Date(fallbackIso);
}

const PROJECT_LAST_MODIFIED: Record<string, string> = {
    "nextassist-ai": "2026-12-04T10:30:00.000Z",
    "nexa": "2026-12-04T10:30:00.000Z",
    "tealpot": "2026-12-04T10:30:00.000Z",
    "vootee": "2026-12-04T10:30:00.000Z",
    "lordshub": "2026-12-04T09:00:00.000Z",
    "developer-portfolio": "2026-12-04T09:00:00.000Z",
};

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://www.ahsanafzal.com";

    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/`,
            lastModified: getLastModified(["src/app/page.tsx", "src/views/MainView.tsx"], "2026-12-04T09:00:00.000Z"),
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${baseUrl}/privacy/`,
            lastModified: "2026-12-05T00:00:00.000Z",
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${baseUrl}/about/`,
            lastModified: getLastModified(["src/app/about/page.tsx"], "2026-12-04T09:00:00.000Z"),
            changeFrequency: "monthly",
            priority: 0.85,
        },
        {
            url: `${baseUrl}/work/`,
            lastModified: getLastModified(["src/components/WorkView.tsx", "src/app/work/page.tsx"], "2026-12-04T09:00:00.000Z"),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/games/`,
            lastModified: getLastModified(["src/app/games/page.tsx"], "2026-11-21T11:19:42.000Z"),
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${baseUrl}/games/zip/`,
            lastModified: getLastModified(["src/app/games/zip/page.tsx"], "2026-11-21T11:19:42.000Z"),
            changeFrequency: "monthly",
            priority: 0.75,
        },
        {
            url: `${baseUrl}/games/signal/`,
            lastModified: getLastModified(["src/app/games/signal/page.tsx"], "2026-11-21T11:19:42.000Z"),
            changeFrequency: "monthly",
            priority: 0.75,
        },
        {
            url: `${baseUrl}/games/flood/`,
            lastModified: getLastModified(["src/app/games/flood/page.tsx"], "2026-11-21T11:19:42.000Z"),
            changeFrequency: "monthly",
            priority: 0.75,
        },
        {
            url: `${baseUrl}/games/merge/`,
            lastModified: getLastModified(["src/app/games/merge/page.tsx"], "2026-11-21T11:19:42.000Z"),
            changeFrequency: "monthly",
            priority: 0.75,
        },
        {
            url: `${baseUrl}/games/mines/`,
            lastModified: getLastModified(["src/app/games/mines/page.tsx"], "2026-11-21T11:19:42.000Z"),
            changeFrequency: "monthly",
            priority: 0.75,
        },
    ];

    const projectRoutes: MetadataRoute.Sitemap = projectsData.map((project) => ({
        url: `${baseUrl}/work/${project.slug}/`,
        lastModified: new Date(PROJECT_LAST_MODIFIED[project.slug] || "2026-11-30T17:26:40.000Z"),
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    return [...staticRoutes, ...projectRoutes];
}
