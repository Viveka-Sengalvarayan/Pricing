import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  DollarSign, TrendingUp, Boxes, Activity, Eye, Target,
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/animated-counter";
import { Badge } from "@/components/ui/badge";
import { salesTrend, demandVsPrice, competitorPrices, seasonalTrend } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — PriceIQ" }, { name: "description", content: "Live KPIs, sales trends and pricing analytics." }] }),
  component: Dashboard,
});

const kpis = [
  { icon: DollarSign, label: "Total Revenue", value: 184320, prefix: "$", trend: "+12.4%", positive: true },
  { icon: Target, label: "Avg Recommended Price", value: 47.85, prefix: "$", decimals: 2, trend: "+3.1%", positive: true },
  { icon: Activity, label: "Demand Score", value: 78.3, suffix: "/100", decimals: 1, trend: "+5.2%", positive: true },
  { icon: Boxes, label: "Inventory Health", value: 92, suffix: "%", trend: "Stable", positive: true },
  { icon: Eye, label: "Competitor Gap", value: 4.2, prefix: "-$", decimals: 2, trend: "Under by 8%", positive: false },
  { icon: TrendingUp, label: "Predicted Margin", value: 28.6, suffix: "%", decimals: 1, trend: "+2.4 pts", positive: true },
];

const tooltipStyle = { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12, color: "var(--foreground)" };

function Dashboard() {
  return (
    <DashboardShell title="Overview">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-gradient-soft flex items-center justify-center">
                  <k.icon className="h-4 w-4 text-primary" />
                </div>
                <Badge variant={k.positive ? "secondary" : "outline"} className={k.positive ? "text-success" : "text-warning"}>{k.trend}</Badge>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{k.label}</p>
              <p className="text-xl font-semibold mt-1">
                <AnimatedCounter value={k.value} prefix={k.prefix ?? ""} suffix={k.suffix ?? ""} decimals={k.decimals ?? 0} />
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Sales Trend & Forecast</h3>
              <p className="text-xs text-muted-foreground">Actual vs ML-forecasted monthly sales</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesTrend}>
                <defs>
                  <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="sales" stroke="var(--primary)" fill="url(#gs)" strokeWidth={2} />
                <Area type="monotone" dataKey="forecast" stroke="var(--accent)" fill="url(#gf)" strokeWidth={2} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold">Demand vs Price</h3>
          <p className="text-xs text-muted-foreground">Elasticity curve</p>
          <div className="h-72 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={demandVsPrice}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="price" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="demand" stroke="var(--accent)" strokeWidth={2} dot={{ fill: "var(--accent)", r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <h3 className="font-semibold">Competitor Price Comparison</h3>
          <p className="text-xs text-muted-foreground">Live pricing across major marketplaces</p>
          <div className="h-64 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={competitorPrices}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="value" fill="var(--primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold">Seasonal Trend</h3>
          <p className="text-xs text-muted-foreground">Demand index by season</p>
          <div className="mt-4 space-y-4">
            {seasonalTrend.map((s) => (
              <div key={s.season}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{s.season}</span>
                  <span className="text-muted-foreground">{s.value}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${s.value}%` }} transition={{ duration: 0.8 }} className="h-full bg-gradient-primary" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold">Revenue Forecast (next 6 months)</h3>
            <p className="text-xs text-muted-foreground">Projected with XGBoost ensemble</p>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesTrend.slice(-6)}>
              <defs>
                <linearGradient id="grev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="forecast" name="Forecast" stroke="var(--accent)" fill="url(#grev)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </DashboardShell>
  );
}
