import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  TrendingUp, BarChart3, Eye, Boxes, Calendar, Activity, Brain, Sparkles,
  ArrowRight, Github, Twitter, Linkedin, Database, Cpu, LineChart, MessageSquare,
} from "lucide-react";
import {
  Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/animated-counter";
import { salesTrend, testimonials } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PriceIQ — AI-Powered Dynamic Pricing for E-Commerce" },
      { name: "description", content: "Optimize product pricing with machine learning. Demand, inventory, competitor and seasonal signals — with SHAP explainability." },
      { property: "og:title", content: "PriceIQ — AI-Powered Dynamic Pricing" },
      { property: "og:description", content: "ML-driven pricing recommendations with confidence intervals and explainable AI." },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: TrendingUp, title: "Demand Analysis", desc: "Quantify real-time demand from sales velocity, search trends and conversion signals." },
  { icon: Eye, title: "Competitor Monitoring", desc: "Track marketplace prices across Amazon, eBay, Walmart and Shopify peers." },
  { icon: Boxes, title: "Inventory-Aware Pricing", desc: "Adapt to stockouts and overstock with margin-protecting recommendations." },
  { icon: Calendar, title: "Seasonal Trend Analysis", desc: "Capture holiday spikes, weekly cycles and category-level seasonality." },
  { icon: Activity, title: "Price Elasticity", desc: "Estimate demand response to price changes per SKU with bootstrap confidence." },
  { icon: Brain, title: "SHAP Explainability", desc: "See exactly why every recommendation was made, feature by feature." },
  { icon: BarChart3, title: "Confidence Intervals", desc: "Every price comes with a min/max range based on model uncertainty." },
  { icon: Sparkles, title: "ML Recommendations", desc: "XGBoost ensemble trained on historical, seasonal and market data." },
];

const pipeline = [
  { icon: Database, title: "Dataset", desc: "Sales history, competitor feeds, inventory & seasonality." },
  { icon: Cpu, title: "Feature Engineering", desc: "Elasticity, velocity, stock ratio, trend indices." },
  { icon: Brain, title: "XGBoost Model", desc: "Gradient-boosted trees tuned for price prediction." },
  { icon: LineChart, title: "Recommendation", desc: "Price, confidence band, demand & margin impact." },
  { icon: Sparkles, title: "Explainable AI", desc: "SHAP attributes the decision for every prediction." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                Live ML pricing engine • XGBoost v2.4
              </div>
              <h1 className="mt-6 text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
                AI-Powered <span className="text-gradient">Dynamic Pricing</span> for Smarter E-Commerce
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl">
                PriceIQ analyzes demand, inventory, competitors and seasonality to recommend the optimal price for every SKU — with confidence intervals and SHAP explanations sellers can trust.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-gradient-primary text-white hover:opacity-90 shadow-glow">
                  <Link to="/dashboard">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/dashboard">View Dashboard</Link>
                </Button>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                {[
                  { label: "Avg margin lift", val: 22, suffix: "%" },
                  { label: "SKUs supported", val: 12000, suffix: "+" },
                  { label: "Model R²", val: 0.94, decimals: 2 },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-semibold text-gradient">
                      <AnimatedCounter value={s.val} decimals={s.decimals ?? 0} suffix={s.suffix ?? ""} />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating preview */}
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
              <Card className="glass p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Recommended price</p>
                    <p className="text-3xl font-semibold text-gradient">$54.50</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Confidence</p>
                    <p className="text-sm font-medium">$52.10 – $56.80</p>
                  </div>
                </div>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={salesTrend}>
                      <defs>
                        <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.5} />
                          <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" hide />
                      <YAxis hide />
                      <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                      <Area type="monotone" dataKey="sales" stroke="var(--primary)" fill="url(#g1)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -top-6 -right-4 hidden md:block">
                <Card className="glass p-3 w-48 shadow-glow">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Demand +18%</p>
                      <p className="text-muted-foreground">vs last week</p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -bottom-6 -left-4 hidden md:block">
                <Card className="glass p-3 w-52 shadow-card">
                  <p className="text-xs text-muted-foreground mb-1">SHAP top driver</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">Competitor gap</span>
                    <span className="text-success">+0.27</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-primary" />
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">Capabilities</p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight">A complete pricing intelligence stack</h2>
            <p className="mt-4 text-muted-foreground">Eight pillars working together to find the price that maximizes margin without sacrificing volume.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                <Card className="p-5 h-full hover:shadow-glow transition-all hover:-translate-y-1 group">
                  <div className="h-10 w-10 rounded-lg bg-gradient-soft flex items-center justify-center group-hover:bg-gradient-primary transition-colors">
                    <f.icon className="h-5 w-5 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="mt-4 font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">How it works</p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight">From raw data to a defensible price</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-5 gap-4 relative">
            {pipeline.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Card className="p-5 h-full relative">
                  <div className="absolute -top-3 -left-3 h-7 w-7 rounded-full bg-gradient-primary text-white text-xs font-semibold flex items-center justify-center shadow-glow">
                    {i + 1}
                  </div>
                  <p.icon className="h-6 w-6 text-primary" />
                  <h3 className="mt-3 font-semibold text-sm">{p.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{p.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">Sellers using PriceIQ</p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight">Pricing decisions, on autopilot</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Card className="p-6 h-full">
                  <p className="text-sm leading-relaxed">"{t.text}"</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-primary text-white flex items-center justify-center text-sm font-semibold">{t.avatar}</div>
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Card className="p-12 bg-gradient-primary text-white text-center shadow-glow border-0">
            <h2 className="text-4xl font-semibold tracking-tight">Stop guessing. Start pricing with intent.</h2>
            <p className="mt-4 text-white/80 max-w-xl mx-auto">Explore the live dashboard — every chart is wired with realistic mock data so you can see the full experience.</p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
              <Link to="/dashboard">Open Dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-gradient-primary flex items-center justify-center"><Sparkles className="h-3.5 w-3.5 text-white" /></div>
              <span className="font-semibold">PriceIQ</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Dynamic pricing recommendation system for modern e-commerce.</p>
          </div>
          <div>
            <p className="text-sm font-medium">Product</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
              <li><Link to="/pricing" className="hover:text-foreground">Pricing AI</Link></li>
              <li><Link to="/performance" className="hover:text-foreground">Models</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">Team</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>ML Engineering</li>
              <li>Data Science</li>
              <li>Product Design</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">Connect</p>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" size="icon"><Github className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon"><Twitter className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon"><Linkedin className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon"><MessageSquare className="h-4 w-4" /></Button>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 mt-10 pt-6 border-t border-border text-xs text-muted-foreground flex justify-between">
          <span>© 2026 PriceIQ. All rights reserved.</span>
          <span>Backend in progress • Frontend demo</span>
        </div>
      </footer>
    </div>
  );
}
