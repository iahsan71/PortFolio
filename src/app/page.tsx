import MainView from "../views/MainView";
import { getLatestBlogPosts } from "../lib/rss";
import { faqData } from "../data/faqData";

const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Ahsan Afzal",
    "url": "https://www.ahsanafzal.com/"
};

const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
        }
    }))
};

export default async function Home() {
    const latestPosts = await getLatestBlogPosts(3);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <MainView latestPosts={latestPosts} />
        </>
    );
}
