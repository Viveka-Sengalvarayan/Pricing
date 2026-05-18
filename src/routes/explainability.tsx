import { createFileRoute } from "@tanstack/react-router";
import { Brain, Info } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { shapFeatures } from "@/lib/mock-data";

export const Route = createFileRoute("/explainability")({
  head: () => ({ meta: [{ title: "Explainability — PriceIQ" }, { name: "description", content: "SHAP-driven explanations for every price recommendation." }] }),
  component: Explainability,
});

const drivers = [
  { feature: "Demand impact", note: "Search & conversion velocity up 18% week over week.", value: "+0.38" },
  { feature: "Competitor price gap", note: "Marketplace median is $1.50 above current price.", value: "+0.27" },
  { feature: "Stock impact", note: "Inventory at 240 units — above optimal range.", value: "-0.18" },
  { feature: "Seasonal influence", note: "Category enters peak Q4 demand window.", value: "+0.14" },
];

function Explainability() {
  return (
    <DashboardShell title="Explainable AI">
      <Card className="p-6 bg-gradient-soft border-primary/20">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold">Why did the model recommend $54.50?</h2>
            <p className="text-sm text-muted-foreground mt-1">SHAP values quantify each feature's push or pull on the final prediction. Positive values raise the price; negative values lower it.</p>
          </div>
        </div>
      </Card>

      <div className="mt-6 grid lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <h3 className="font-semibold">Feature Importance (SHAP)</h3>
          <div className="h-80 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={shapFeatures} layout="vertical" margin={{ left: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis dataKey="feature" type="category" stroke="var(--muted-foreground)" fontSize={12} width={130} />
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

        <Card className="p-5">
          <h3 className="font-semibold">Top drivers</h3>
          <div className="mt-4 space-y-4">
            {drivers.map((d) => (
              <div key={d.feature} className="border-l-2 border-primary pl-3">
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium">{d.feature}</p>
                  <span className={`text-xs font-mono ${d.value.startsWith("+") ? "text-success" : "text-warning"}`}>{d.value}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{d.note}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Info className="h-4 w-4 text-primary" />
          <h3 className="font-semibold">How to read this</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Each SHAP value represents the model's marginal attribution of that feature relative to the baseline price. Sum the contributions and add the base value to recover the final recommendation. This makes every PriceIQ decision auditable for finance and category managers.
        </p>
      </Card>
    </DashboardShell>
  );
}
