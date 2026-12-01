import { site } from "@/data/site";
import { Portfolio } from "@/components/portfolio";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: "https://" + site.domain,
    description: site.description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c"),
        }}
      />
      <Portfolio />
    </>
  );
}
