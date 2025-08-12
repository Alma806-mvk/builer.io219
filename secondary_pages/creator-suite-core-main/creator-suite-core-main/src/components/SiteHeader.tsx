import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";

const navItems = [
  { to: "/features", label: "Features" },
  { to: "/pricing", label: "Pricing" },
  { to: "/faq", label: "FAQ" },
];

export const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-6 rounded-md btn-gradient" aria-hidden />
          <span className="font-semibold tracking-tight">CreateGen Studio</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `text-sm transition-colors ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <Link to="/terms">Terms</Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <Link to="/privacy">Privacy</Link>
          </Button>
          <NavLink to="/auth" className="text-sm text-muted-foreground hover:text-foreground">
            Sign in
          </NavLink>
          <Button asChild variant="gradient" size="sm">
            <Link to="/auth">Get started</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default SiteHeader;
