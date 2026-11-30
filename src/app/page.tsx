import MainView from "../views/MainView";

const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Ahsan Afzal",
    "alternateName": ["Ahsan Afzal Portfolio", "ahsanafzal.com"],
    "url": "https://www.ahsanafzal.com/"
};

export default function Home() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
            />
            <MainView />
        </>
    );
}
