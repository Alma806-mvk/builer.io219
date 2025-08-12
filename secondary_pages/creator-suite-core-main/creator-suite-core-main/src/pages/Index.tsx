// Update this page (the content is just a fallback if you fail to update the page)

import SiteHeader from "@/components/SiteHeader";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO title="CreateGen Studio – The Confident Co‑Pilot for Creators" description="All‑in‑one studio for insights, creation, and planning. Minimalist, dark‑mode‑first design that helps creator‑entrepreneurs move faster." path="/" />
      <SiteHeader />
      <main className="container mx-auto flex flex-col items-center justify-center px-4 py-24 text-center md:py-32">
        <h1 className="text-4xl font-semibold md:text-6xl">Welcome to Your Blank App</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Start building your amazing project here!</p>
        <div className="mt-8 flex gap-4">
          <Button variant="gradient">Get Started</Button>
          <Button variant="outline">Explore Features</Button>
        </div>
      </main>
    </div>
  );
};

export default Index;
