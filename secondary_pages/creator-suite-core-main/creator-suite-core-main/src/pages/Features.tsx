import { SEO } from "@/components/SEO";
import SiteHeader from "@/components/SiteHeader";
import insightImg from "@/assets/features-insight.jpg";
import creationImg from "@/assets/features-creation.jpg";
import orgImg from "@/assets/features-organization.jpg";
import { Button } from "@/components/ui/button";

const FeatureSection = ({
  eyebrow,
  title,
  description,
  points,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  image: string;
}) => (
  <section className="container mx-auto px-4 py-16 md:py-24">
    <div className="grid gap-10 md:grid-cols-2 md:items-center">
      <article>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{title}</h2>
        <p className="mt-4 text-lg text-muted-foreground">{description}</p>
        <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
          {points.map((p, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-0.5 inline-block size-5 rounded-full btn-gradient" aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </article>
      <div className="group relative overflow-hidden rounded-xl border border-border/60 shadow-[var(--shadow-elevate)]">
        <img
          src={image}
          alt={`${title} - dark UI preview with gradient accents`}
          loading="lazy"
          className="w-full object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  </section>
);

export default function Features() {
  return (
    <>
      <SEO
        title="CreateGen Studio Features – Insight, Creation, Planning"
        description="Explore CreateGen Studio's powerful features: Trends, YT Analysis, Strategy Planner, Generator, Canvas, AI Assistant, Studio Hub, Calendar, and more."
        path="/features"
      />
      <SiteHeader />
      <main>
        <section className="container mx-auto px-4 pt-16 pb-10 md:pt-24">
          <h1 className="text-balance bg-clip-text text-4xl font-semibold md:text-5xl">
            Built for the modern creator-entrepreneur
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            A minimalist powerhouse. Your confident co-pilot across insight, creation, and planning.
          </p>
          <div className="mt-8 flex gap-4">
            <Button variant="gradient">Start free</Button>
            <Button variant="outline">View Pricing</Button>
          </div>
        </section>

        <FeatureSection
          eyebrow="Pillar 1"
          title="Insight & Strategy"
          description="Turn noise into signal. Discover opportunities, deconstruct winners, and architect a data-backed content strategy."
          points={[
            "Trends – The Opportunity Engine for spotting breakout topics before they peak.",
            "YT Analysis – Reverse-engineer top channels, formats, hooks, and retention curves.",
            "Strategy Planner – Translate insights into a clear, professional content roadmap.",
          ]}
          image={insightImg}
        />

        <FeatureSection
          eyebrow="Pillar 2"
          title="Creation & Design"
          description="Never face a blank page again. Generate, iterate, and design with a flow that feels like magic."
          points={[
            "Generator – World-class prompts for scripts, ideas, hooks, and titles.",
            "AI Assistant – Your conversational co-pilot anywhere in the app.",
            "Canvas – Mind-map and storyboard to shape narrative and structure.",
            "Thumbnails (coming soon) – A dedicated studio for scroll-stopping visuals.",
          ]}
          image={creationImg}
        />

        <FeatureSection
          eyebrow="Pillar 3"
          title="Organization & Planning"
          description="Operate like a top-tier media company. Keep your workflow coordinated and your calendar aligned."
          points={[
            "Studio Hub – Command center for projects, assets, and versions.",
            "Calendar – Plan, schedule, and publish with confidence.",
            "History – Full generation history for traceability and reuse.",
          ]}
          image={orgImg}
        />

        <section className="container mx-auto px-4 pb-24">
          <div className="rounded-xl border border-border/60 p-8 text-center md:p-12">
            <h3 className="text-2xl font-semibold">Create smarter. Grow faster.</h3>
            <p className="mt-3 text-muted-foreground">Join creators building world-class content systems with CreateGen Studio.</p>
            <div className="mt-6 flex justify-center gap-4">
              <Button variant="gradient">Get started free</Button>
              <Button variant="outline">See pricing</Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
