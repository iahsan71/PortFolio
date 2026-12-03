export interface BlogPostPreview {
    title: string;
    url: string;
    description: string;
    category: string;
    date: string;
}

const FALLBACK_POSTS: BlogPostPreview[] = [
    {
        title: "Next.js Site Not Indexed: 6 Technical Fixes & Diagnostics",
        url: "https://blogs.ahsanafzal.com/blog/nextjs-site-not-indexed-by-google",
        description: "Discover why Google fails to index Next.js pages. Fix canonical redirects, sitemap lastmod errors, thin hubs, and metadata replacement bugs.",
        category: "Next.js",
        date: "Nov 22, 2026"
    },
    {
        title: "Speeding up MongoDB queries with compound indexes",
        url: "https://blogs.ahsanafzal.com/blog/speeding-up-mongodb-queries-with-compound-indexes",
        description: "How do you fix slow MongoDB queries? Use compound indexes and the ESR rule (Equality, Sort, Range) to eliminate in-memory sorts and full collection scans.",
        category: "Performance",
        date: "Nov 22, 2026"
    },
    {
        title: "What is an MCP server and how to build one in TypeScript",
        url: "https://blogs.ahsanafzal.com/blog/what-is-an-mcp-server-and-how-to-build-one-in-typescript",
        description: "Learn what a Model Context Protocol (MCP) server is and how to build one in TypeScript with the official SDK, stdio transport, and Zod schema validation.",
        category: "AI Agents",
        date: "Nov 22, 2026"
    }
];

function decodeEntities(text: string): string {
    return text
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, "\"")
        .replace(/&#39;|&#x27;|&apos;/g, "'")
        .trim();
}

function formatPubDate(rawDate: string): string {
    if (!rawDate) return "";
    const parsed = new Date(rawDate);
    if (Number.isNaN(parsed.getTime())) return rawDate;
    return parsed.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
    });
}

export async function getLatestBlogPosts(limit = 3): Promise<BlogPostPreview[]> {
    try {
        const res = await fetch("https://blogs.ahsanafzal.com/rss.xml", {
            signal: AbortSignal.timeout(6000)
        });
        if (!res.ok) return FALLBACK_POSTS.slice(0, limit);

        const xml = await res.text();
        const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g));
        const parsed: BlogPostPreview[] = [];

        for (const match of items) {
            if (parsed.length >= limit) break;
            const block = match[1];
            const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
            const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
            const descMatch = block.match(/<description>([\s\S]*?)<\/description>/);
            const catMatch = block.match(/<category>([\s\S]*?)<\/category>/);
            const dateMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);

            const title = titleMatch ? decodeEntities(titleMatch[1]) : "";
            const url = linkMatch ? decodeEntities(linkMatch[1]) : "";
            const description = descMatch ? decodeEntities(descMatch[1]) : "";
            const category = catMatch ? decodeEntities(catMatch[1]) : "Engineering";
            const date = dateMatch ? formatPubDate(decodeEntities(dateMatch[1])) : "";

            if (title && url && description) {
                parsed.push({ title, url, description, category, date });
            }
        }

        return parsed.length > 0 ? parsed : FALLBACK_POSTS.slice(0, limit);
    } catch {
        return FALLBACK_POSTS.slice(0, limit);
    }
}
