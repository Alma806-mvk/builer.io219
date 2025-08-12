import { SEO } from "@/components/SEO";
import SiteHeader from "@/components/SiteHeader";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy – CreateGen Studio" description="Learn how CreateGen Studio collects, uses, and protects your data in our AI-powered content platform." path="/privacy" />
      <SiteHeader />
      <main className="container mx-auto px-4 py-16 md:py-24">
        <header className="mb-10">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/privacy">Legal</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Privacy Policy</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="mt-6 flex items-center gap-3">
            <div className="size-8 rounded-md btn-gradient" aria-hidden />
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Privacy Policy</h1>
          </div>
          <p className="mt-2 max-w-2xl text-muted-foreground">Transparency on how CreateGen Studio collects, uses, and protects your data across our AI-powered platform and integrations.</p>
          <p className="mt-3 text-xs text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1fr_280px]">
          <div>
            <Card className="glass">
              <CardContent className="prose prose-invert max-w-none pt-6">
                <h2 id="overview">1. Overview</h2>
                <p>This Privacy Policy explains how CreateGen Studio ("we", "us") collects, uses, and shares information when you use our website and services.</p>

                <h2 id="information-we-collect">2. Information We Collect</h2>
                <ul>
                  <li>Account information such as name, email, and settings.</li>
                  <li>Content and metadata you upload or generate in the Service.</li>
                  <li>Usage data including device, browser, and analytics information.</li>
                  <li>Third‑party data from integrations (e.g., YouTube API) per your authorization.</li>
                </ul>

                <h2 id="how-we-use-information">3. How We Use Information</h2>
                <ul>
                  <li>To provide, maintain, and improve the Service and features.</li>
                  <li>To personalize your experience and deliver relevant content.</li>
                  <li>For security, fraud prevention, and to comply with legal obligations.</li>
                  <li>To communicate with you about updates, support, and marketing (you may opt out).</li>
                </ul>

                <h2 id="sharing-of-information">4. Sharing of Information</h2>
                <p>We may share information with service providers under contract, with your consent for integrations, or when required by law. We do not sell personal information.</p>

                <h2 id="data-retention">5. Data Retention</h2>
                <p>We retain information as long as necessary to provide the Service and meet legal obligations. You may request deletion of your data, subject to certain exceptions.</p>

                <h2 id="security">6. Security</h2>
                <p>We use industry‑standard safeguards to protect information in transit and at rest. No method of transmission is 100% secure, but we continually improve our practices.</p>

                <h2 id="your-rights">7. Your Rights</h2>
                <p>Depending on your location, you may have rights to access, correct, or delete your data, and to object to or restrict certain processing.</p>

                <h2 id="international-transfers">8. International Transfers</h2>
                <p>Your information may be processed outside your country. We take steps to ensure appropriate safeguards are in place.</p>

                <h2 id="childrens-privacy">9. Children’s Privacy</h2>
                <p>Our Service is not directed to children under 13, and we do not knowingly collect personal information from them.</p>

                <h2 id="changes-to-this-policy">10. Changes to this Policy</h2>
                <p>We may update this Privacy Policy from time to time. Material changes will be communicated appropriately.</p>

                <h2 id="contact">11. Contact</h2>
                <p>For privacy inquiries, contact <a href="mailto:privacy@creategen.studio">privacy@creategen.studio</a>.</p>
              </CardContent>
            </Card>
          </div>

          <aside className="lg:pl-2">
            <Card>
              <CardContent className="pt-6">
                <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">On this page</p>
                <nav className="space-y-2 text-sm">
                  <a href="#overview" className="block text-muted-foreground hover:text-foreground">Overview</a>
                  <a href="#information-we-collect" className="block text-muted-foreground hover:text-foreground">Information We Collect</a>
                  <a href="#how-we-use-information" className="block text-muted-foreground hover:text-foreground">How We Use Information</a>
                  <a href="#sharing-of-information" className="block text-muted-foreground hover:text-foreground">Sharing of Information</a>
                  <a href="#data-retention" className="block text-muted-foreground hover:text-foreground">Data Retention</a>
                  <a href="#security" className="block text-muted-foreground hover:text-foreground">Security</a>
                  <a href="#your-rights" className="block text-muted-foreground hover:text-foreground">Your Rights</a>
                  <a href="#international-transfers" className="block text-muted-foreground hover:text-foreground">International Transfers</a>
                  <a href="#childrens-privacy" className="block text-muted-foreground hover:text-foreground">Children’s Privacy</a>
                  <a href="#changes-to-this-policy" className="block text-muted-foreground hover:text-foreground">Changes to this Policy</a>
                  <a href="#contact" className="block text-muted-foreground hover:text-foreground">Contact</a>
                </nav>
              </CardContent>
            </Card>
          </aside>
        </section>
      </main>
    </>
  );
}
