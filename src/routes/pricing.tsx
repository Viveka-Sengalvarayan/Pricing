import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Wand2, TrendingUp, TrendingDown, ArrowRight, Sparkles } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AnimatedCounter } from "@/components/animated-counter";
import { Badge } from "@/components/ui/badge";
import { shapFeatures } from "@/lib/mock-data";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [{ title: "Pricing AI — PriceIQ" }, { name: "description", content: "Generate ML-driven price recommendations." }] }),
  component: Pricing,
});

function Pricing() {
  const [form, setForm] = useState({
    name: "Wireless Earbuds Pro", current: 49.99, demand: 75, stock: 240, competitor: 52.0, season: "Winter", category: "Electronics",
  });
  const [result, setResult] = useState<null | { rec: number; low: number; high: number; elasticity: number; demand: number; trend: string }>(null);
  const [loading, setLoading] = useState(false);

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      const competitorPull = (form.competitor - form.current) * 0.45;
      const demandBoost = ((form.demand - 50) / 100) * form.current * 0.18;
      const stockPenalty = form.stock > 400 ? -form.current * 0.04 : form.stock < 100 ? form.current * 0.06 : 0;
      const seasonBoost = form.season === "Winter" || form.season === "Summer" ? form.current * 0.03 : 0;
      const rec = Math.max(1, form.current + competitorPull + demandBoost + stockPenalty + seasonBoost);
      setResult({
        rec: Math.round(rec * 100) / 100,
        low: Math.round(rec * 0.96 * 100) / 100,
        high: Math.round(rec * 1.05 * 100) / 100,
        elasticity: -Math.round((1.2 + Math.random() * 0.6) * 100) / 100,
        demand: Math.round((form.demand + (rec > form.current ? -6 : 8)) * 10) / 10,
        trend: rec > form.current ? "Bullish" : "Bearish",
      });
      setLoading(false);
    }, 700);
  };

  return (
    <DashboardShell title="Pricing AI">
      <div className="grid lg:grid-cols-5 gap-6">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center gap-2 mb-1">
            <Wand2 className="h-4 w-4 text-primary" />
            <h2 className="font-semibold">Generate recommendation</h2>
          </div>
          <p className="text-xs text-muted-foreground mb-6">Provide product context. The model returns a price with confidence interval.</p>
          <div className="space-y-4">
            <div>
              <Label>Product Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Current Price ($)</Label>
                <Input type="number" value={form.current} onChange={(e) => setForm({ ...form, current: +e.target.value })} />
              </div>
              <div>
                <Label>Competitor Price ($)</Label>
                <Input type="number" value={form.competitor} onChange={(e) => setForm({ ...form, competitor: +e.target.value })} />
              </div>
            </div>
            <div>
              <Label>Demand Level: {form.demand}/100</Label>
              <Slider value={[form.demand]} onValueChange={([v]) => setForm({ ...form, demand: v })} max={100} step={1} className="mt-2" />
            </div>
            <div>
              <Label>Inventory Stock: {form.stock} units</Label>
              <Slider value={[form.stock]} onValueChange={([v]) => setForm({ ...form, stock: v })} max={1000} step={10} className="mt-2" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Season</Label>
                <Select value={form.season} onValueChange={(v) => setForm({ ...form, season: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Winter", "Spring", "Summer", "Fall"].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Electronics", "Fitness", "Home", "Fashion", "Beauty"].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button onClick={generate} disabled={loading} className="w-full bg-gradient-primary text-white hover:opacity-90 shadow-glow">
              {loading ? "Computing..." : <>Generate Recommendation <ArrowRight className="ml-2 h-4 w-4" /></>}
            </Button>
          </div>
        </Card>

        <div className="lg:col-span-3 space-y-4">
          {result ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="p-6 bg-gradient-soft border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /><span className="text-xs font-medium text-primary">AI RECOMMENDATION</span></div>
                    <p className="mt-2 text-sm text-muted-foreground">{form.name}</p>
                  </div>
                  <Badge className={result.trend === "Bullish" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"}>
                    {result.trend === "Bullish" ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                    {result.trend}
                  </Badge>
                </div>
                <div className="mt-4 grid md:grid-cols-2 gap-4 items-end">
                  <div>
                    <p className="text-xs text-muted-foreground">Recommended Price</p>
                    <p className="text-5xl font-semibold text-gradient mt-1">
                      <AnimatedCounter value={result.rec} prefix="$" decimals={2} />
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Confidence: ${result.low.toFixed(2)} – ${result.high.toFixed(2)}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Card className="p-3">
                      <p className="text-xs text-muted-foreground">Elasticity</p>
                      <p className="text-xl font-semibold mt-1">{result.elasticity}</p>
                    </Card>
                    <Card className="p-3">
                      <p className="text-xs text-muted-foreground">Expected Demand</p>
                      <p className="text-xl font-semibold mt-1">{result.demand}</p>
                    </Card>
                  </div>
                </div>
              </Card>
            </motion.div>
          ) : (
            <Card className="p-12 text-center border-dashed">
              <Wand2 className="h-10 w-10 mx-auto text-muted-foreground" />
              <p className="mt-3 font-medium">Awaiting inputs</p>
              <p className="text-sm text-muted-foreground">Fill the form and generate a recommendation to see results.</p>
            </Card>
          )}

          <Card className="p-5">
            <h3 className="font-semibold">SHAP Feature Contributions</h3>
            <p className="text-xs text-muted-foreground">Why the model arrived at this price</p>
            <div className="h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={shapFeatures} layout="vertical" margin={{ left: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis dataKey="feature" type="category" stroke="var(--muted-foreground)" fontSize={12} width={110} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="impact" radius={[0, 6, 6, 0]}>
                    {shapFeatures.map((f, i) => (
                      <Cell key={i} fill={f.impact >= 0 ? "var(--primary)" : "var(--warning)"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
