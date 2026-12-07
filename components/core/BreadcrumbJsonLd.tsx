import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export function BreadcrumbJsonLd({ name, path }: { name: string; path: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: site.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `${site.url}${path}`,
      },
    ],
  };

  return <JsonLd data={data} />;
}
