import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold tracking-tight">PriceIQ</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <Link to="/" hash="features" className="hover:text-foreground transition-colors">Features</Link>
          <Link to="/" hash="how" className="hover:text-foreground transition-colors">How it works</Link>
          <Link to="/" hash="testimonials" className="hover:text-foreground transition-colors">Testimonials</Link>
          <Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="bg-gradient-primary text-white hover:opacity-90 shadow-glow">
            <Link to="/dashboard">Open app</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
