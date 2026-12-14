import { FAQ_ITEMS, PRICING_PLANS, SITE_URL } from "@/data/lumosData";

function serialize(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd() {
  const software = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "LumosPDV",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "PDV, estoque, agenda e CRM que calculam o preço pelo custo real e mostram o lucro de cada venda.",
    offers: PRICING_PLANS.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.monthlyPrice,
      priceCurrency: "BRL",
      description: plan.description,
    })),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(software) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(faq) }} />
    </>
  );
}
