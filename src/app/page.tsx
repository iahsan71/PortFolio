import MainView from "../views/MainView";
import { getLatestBlogPosts } from "../lib/rss";

const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Ahsan Afzal",
    "alternateName": ["Ahsan Afzal Portfolio", "ahsanafzal.com"],
    "url": "https://www.ahsanafzal.com/"
};

export default async function Home() {
    const latestPosts = await getLatestBlogPosts(3);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
            />
            <MainView latestPosts={latestPosts} />
        </>
    );
}
