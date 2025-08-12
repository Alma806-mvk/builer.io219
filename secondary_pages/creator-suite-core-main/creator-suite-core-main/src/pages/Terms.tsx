import { SEO } from "@/components/SEO";
import SiteHeader from "@/components/SiteHeader";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
export default function Terms() {
  return (
    <>
      <SEO title="Terms of Service – CreateGen Studio" description="Read the terms governing your use of CreateGen Studio, an AI-powered content platform for creator-entrepreneurs." path="/terms" />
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
                  <Link to="/terms">Legal</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Terms of Service</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="mt-6 flex items-center gap-3">
            <div className="size-8 rounded-md btn-gradient" aria-hidden />
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Terms of Service</h1>
          </div>
          <p className="mt-2 max-w-2xl text-muted-foreground">The agreement governing your use of CreateGen Studio, designed to be clear, fair, and aligned with a modern AI-powered platform.</p>
          <p className="mt-3 text-xs text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1fr_280px]">
          <div>
            <Card className="glass">
              <CardContent className="prose prose-invert max-w-none pt-6">
                <h2 id="agreement-to-terms">1. Agreement to Terms</h2>
                <p>By accessing or using CreateGen Studio (the “Service”), you agree to be bound by these Terms of Service (the “Terms”). If you do not agree, do not use the Service.</p>

                <h2 id="description-of-service">2. Description of Service</h2>
                <p>CreateGen Studio provides AI-assisted tools for content research, ideation, strategy, production, and planning. Features may include, without limitation, Trends, YT Analysis, Strategy Planner, Generator, Canvas, Studio Hub, Calendar, and an AI Assistant.</p>

                <h2 id="eligibility">3. Eligibility</h2>
                <p>You must be at least 13 years old to use the Service. If you are using the Service on behalf of an organization, you represent that you have authority to bind that organization to these Terms.</p>

                <h2 id="accounts-and-security">4. Accounts and Security</h2>
                <p>You are responsible for maintaining the confidentiality of your credentials and for all activities under your account. Notify us immediately of any unauthorized use.</p>

                <h2 id="acceptable-use">5. Acceptable Use</h2>
                <p>You agree not to misuse the Service. Prohibited activities include: compromising security, reverse engineering, scraping without permission, or using the Service to violate any laws or third‑party rights.</p>

                <h2 id="user-generated-content">6. User‑Generated Content</h2>
                <p>You retain ownership of your content. By submitting content, you grant us a worldwide, non‑exclusive, royalty‑free license to host, process, and display it as necessary to operate the Service. You represent that you have all rights necessary for the content you submit.</p>

                <h2 id="ai-outputs">7. AI Outputs</h2>
                <p>AI‑generated outputs may be original, derivative, or similar to publicly available material. You are responsible for reviewing outputs for accuracy and compliance. We do not guarantee the uniqueness, accuracy, or legality of AI outputs.</p>

                <h2 id="third-party-services">8. Third‑Party Services</h2>
                <p>Some features integrate with third‑party services (e.g., the YouTube API). Your use of those services is subject to their respective terms and policies. We are not responsible for third‑party services.</p>

                <h2 id="intellectual-property">9. Intellectual Property</h2>
                <p>The Service, including our trademarks, branding, and software, is owned by us and protected by law. Except for your content, no rights are granted except as expressly set forth in these Terms.</p>

                <h2 id="privacy">10. Privacy</h2>
                <p>Your use of the Service is subject to our Privacy Policy. Please review it to understand how we collect, use, and protect your information.</p>

                <h2 id="payment-and-billing">11. Payment and Billing</h2>
                <p>Paid plans are billed in advance on a subscription basis. Fees are non‑refundable except as required by law. We may change prices with reasonable notice.</p>

                <h2 id="termination">12. Termination</h2>
                <p>We may suspend or terminate access to the Service at any time for conduct that violates these Terms or is otherwise harmful. You may terminate by canceling your subscription and discontinuing use.</p>

                <h2 id="disclaimers">13. Disclaimers</h2>
                <p>The Service is provided “as is” without warranties of any kind. We disclaim all warranties, express or implied, including merchantability, fitness for a particular purpose, and non‑infringement.</p>

                <h2 id="limitation-of-liability">14. Limitation of Liability</h2>
                <p>To the maximum extent permitted by law, we shall not be liable for indirect, incidental, special, consequential, or punitive damages, or any loss of profits or data, arising from your use of the Service.</p>

                <h2 id="indemnification">15. Indemnification</h2>
                <p>You agree to indemnify and hold harmless CreateGen Studio and its affiliates from any claims arising out of your use of the Service or your violation of these Terms.</p>

                <h2 id="changes-to-terms">16. Changes to Terms</h2>
                <p>We may update these Terms from time to time. Continued use of the Service after changes constitutes acceptance of the new Terms.</p>

                <h2 id="contact">17. Contact</h2>
                <p>For questions about these Terms, contact <a href="mailto:support@creategen.studio">support@creategen.studio</a>.</p>
              </CardContent>
            </Card>
          </div>

          <aside className="lg:pl-2">
            <Card>
              <CardContent className="pt-6">
                <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">On this page</p>
                <nav className="space-y-2 text-sm">
                  <a href="#agreement-to-terms" className="block text-muted-foreground hover:text-foreground">Agreement to Terms</a>
                  <a href="#description-of-service" className="block text-muted-foreground hover:text-foreground">Description of Service</a>
                  <a href="#eligibility" className="block text-muted-foreground hover:text-foreground">Eligibility</a>
                  <a href="#accounts-and-security" className="block text-muted-foreground hover:text-foreground">Accounts and Security</a>
                  <a href="#acceptable-use" className="block text-muted-foreground hover:text-foreground">Acceptable Use</a>
                  <a href="#user-generated-content" className="block text-muted-foreground hover:text-foreground">User‑Generated Content</a>
                  <a href="#ai-outputs" className="block text-muted-foreground hover:text-foreground">AI Outputs</a>
                  <a href="#third-party-services" className="block text-muted-foreground hover:text-foreground">Third‑Party Services</a>
                  <a href="#intellectual-property" className="block text-muted-foreground hover:text-foreground">Intellectual Property</a>
                  <a href="#privacy" className="block text-muted-foreground hover:text-foreground">Privacy</a>
                  <a href="#payment-and-billing" className="block text-muted-foreground hover:text-foreground">Payment and Billing</a>
                  <a href="#termination" className="block text-muted-foreground hover:text-foreground">Termination</a>
                  <a href="#disclaimers" className="block text-muted-foreground hover:text-foreground">Disclaimers</a>
                  <a href="#limitation-of-liability" className="block text-muted-foreground hover:text-foreground">Limitation of Liability</a>
                  <a href="#indemnification" className="block text-muted-foreground hover:text-foreground">Indemnification</a>
                  <a href="#changes-to-terms" className="block text-muted-foreground hover:text-foreground">Changes to Terms</a>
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
