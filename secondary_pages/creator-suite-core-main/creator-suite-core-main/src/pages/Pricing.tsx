import { SEO } from "@/components/SEO";
import SiteHeader from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const features = [
  "Studio Hub",
  "Generator (AI)",
  "AI Assistant",
  "Canvas",
  "History",
  "Trends",
  "YT Analysis",
  "Strategy Planner",
  "Calendar",
  "Pro Templates",
  "Team Collaboration",
  "Priority Support",
  "Ultimate Templates",
];

const plans = [
  {
    name: "Free — Starter Kit",
    price: "$0",
    period: "/month",
    tagline: "25 monthly generations • Core AI tools • Canvas & History",
    included: ["Generator (AI)", "AI Assistant", "Canvas", "History", "Studio Hub", "Basic project management"],
    cta: "Start free",
    popular: false,
  },
  {
    name: "Creator Pro — Growth Engine",
    price: "$29",
    period: "/month",
    tagline: "250 monthly generations • All Pro templates • Trends & YT Analysis",
    included: [
      "Studio Hub",
      "Generator (AI)",
      "AI Assistant",
      "Canvas",
      "History",
      "Trends",
      "YT Analysis",
      "Strategy Planner",
      "Calendar",
      "Pro Templates",
      "Priority Support",
    ],
    cta: "Choose Pro",
    popular: true,
  },
  {
    name: "Agency Pro — Command Center",
    price: "$79",
    period: "/month",
    tagline: "1,000 monthly generations • Team features • Ultimate templates",
    included: [
      "Studio Hub",
      "Generator (AI)",
      "AI Assistant",
      "Canvas",
      "History",
      "Trends",
      "YT Analysis",
      "Strategy Planner",
      "Calendar",
      "Pro Templates",
      "Team Collaboration",
      "Priority Support",
      "Ultimate Templates",
    ],
    cta: "Choose Agency",
    popular: false,
  },
];

export default function Pricing() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'CreateGen Studio',
    applicationCategory: 'BusinessApplication',
    offers: plans.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: p.price.replace(/[^0-9.]/g, ''),
      priceCurrency: 'USD',
      description: p.tagline,
    })),
  };

  return (
    <>
      <SEO title="Pricing – CreateGen Studio" description="Simple, transparent pricing. Free, Creator Pro, and Agency Pro plans designed to scale your content operation." path="/pricing" />
      <SiteHeader />
      <main className="container mx-auto px-4 py-16 md:py-24">
        <header className="text-center">
          <h1 className="text-4xl font-semibold md:text-5xl">Pricing that scales with you</h1>
          <p className="mt-3 text-muted-foreground">Build momentum on Free. Go Pro when you’re ready to accelerate.</p>
        </header>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`relative rounded-xl border ${plan.popular ? 'border-primary' : 'border-border/60'} p-6 shadow-[var(--shadow-elevate)]`}>
              {plan.popular && (
                <div className="absolute -top-3 right-4 rounded-full border border-primary/40 bg-background px-3 py-1 text-xs">
                  Most Popular
                </div>
              )}
              <h2 className="text-lg font-semibold">{plan.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <Button variant={plan.popular ? 'gradient' : 'secondary'} className="mt-6 w-full">
                {plan.cta}
              </Button>
              <ul className="mt-6 space-y-3 text-sm">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <div className={`mt-0.5 inline-flex size-5 items-center justify-center rounded-full ${plan.included.includes(f) ? 'btn-gradient' : 'bg-secondary'}`}>
                      {plan.included.includes(f) && <Check className="size-3" />}
                    </div>
                    <span className={plan.included.includes(f) ? '' : 'text-muted-foreground'}>{f}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-xl border border-border/60 p-8 text-center">
          <h3 className="text-xl font-semibold">Questions about plans?</h3>
          <p className="mt-2 text-muted-foreground">See our FAQ or contact support — we’re here to help you choose.</p>
          <div className="mt-5 flex justify-center gap-4">
            <Button variant="outline">Read FAQ</Button>
            <Button variant="gradient">Start free</Button>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </main>
    </>
  );
}
