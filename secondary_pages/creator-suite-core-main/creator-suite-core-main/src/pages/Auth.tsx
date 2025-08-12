import { SEO } from "@/components/SEO";
import SiteHeader from "@/components/SiteHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import authBg from "@/assets/auth-bg.jpg";

export default function Auth() {
  return (
    <>
      <SEO title="Sign in – CreateGen Studio" description="Access your CreateGen Studio account or create a new one. Dark, modern, and fast." path="/auth" />
      <SiteHeader />
      <main className="relative min-h-[calc(100vh-4rem)]">
        <img src={authBg} alt="Abstract gradient background" className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <section className="container mx-auto flex items-center justify-center px-4 py-16 md:py-24">
          <Card className="glass w-full max-w-xl">
            <CardHeader>
              <CardTitle className="text-center text-2xl">Welcome back</CardTitle>
              <p className="text-center text-sm text-muted-foreground">Log in or create your account to continue.</p>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="signin" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="signin">Sign in</TabsTrigger>
                  <TabsTrigger value="signup">Sign up</TabsTrigger>
                </TabsList>
                <TabsContent value="signin" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@creategen.studio" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="••••••••" />
                  </div>
                  <Button className="w-full" variant="gradient">Continue</Button>
                  <div className="flex items-center gap-2">
                    <div className="h-px flex-1 bg-border" />
                    <span className="text-xs text-muted-foreground">or</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    <Button variant="outline">Google</Button>
                  </div>
                </TabsContent>
                  <TabsContent value="signup" className="mt-6 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full name</Label>
                      <Input id="name" placeholder="First Last" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email2">Email</Label>
                      <Input id="email2" type="email" placeholder="you@creategen.studio" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password2">Password</Label>
                      <Input id="password2" type="password" placeholder="At least 8 characters" />
                    </div>
                    <Button className="w-full" variant="gradient">Create account</Button>
                    <div className="flex items-center gap-2">
                      <div className="h-px flex-1 bg-border" />
                      <span className="text-xs text-muted-foreground">or</span>
                      <div className="h-px flex-1 bg-border" />
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      <Button variant="outline">Google</Button>
                    </div>
                  </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>
      </main>
    </>
  );
}
