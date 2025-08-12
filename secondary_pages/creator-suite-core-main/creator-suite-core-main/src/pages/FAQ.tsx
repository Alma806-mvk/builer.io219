import { SEO } from "@/components/SEO";
import SiteHeader from "@/components/SiteHeader";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do the AI generation credits work?",
    a: "Each time you generate content with the Generator or AI Assistant, one credit is used per output. Credits reset monthly based on your plan. We’ll notify you as you approach your limit.",
  },
  {
    q: "Can I cancel my subscription at any time?",
    a: "Yes. You can cancel anytime from your account settings. Your plan remains active until the end of the current billing period.",
  },
  {
    q: "What is the difference between the Creator Pro and Agency Pro plans?",
    a: "Creator Pro is built for solo creators and small teams needing advanced tools like Trends, YT Analysis, and Strategy Planner. Agency Pro adds 1,000 monthly generations, team collaboration, and access to all Ultimate templates.",
  },
  {
    q: "Is my data and content secure?",
    a: "Absolutely. We use industry-standard encryption in transit and at rest. You maintain full ownership of your content and data.",
  },
  {
    q: "Does CreateGen Studio work on mobile devices?",
    a: "Yes. The app is responsive and works great on modern mobile browsers for quick reviewing, planning, and light editing.",
  },
  {
    q: "What happens if I go over my monthly credit limit?",
    a: "Generation will pause until your credits reset at the start of your next billing cycle. You can upgrade plans at any time to increase limits.",
  },
];

export default function FAQ() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <>
      <SEO title="FAQ – CreateGen Studio" description="Answers to common questions about credits, cancellations, plan differences, security, mobile support, and overage handling." path="/faq" />
      <SiteHeader />
      <main className="container mx-auto px-4 py-16 md:py-24">
        <header className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-semibold md:text-5xl">Frequently asked questions</h1>
          <p className="mt-3 text-muted-foreground">Everything you need to know to get started with confidence.</p>
        </header>

        <section className="mx-auto mt-10 max-w-2xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </main>
    </>
  );
}
