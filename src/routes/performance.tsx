import { createFileRoute } from "@tanstack/react-router";
import { Award, CheckCircle2 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { models } from "@/lib/mock-data";

export const Route = createFileRoute("/performance")({
  head: () => ({ meta: [{ title: "Model Performance — PriceIQ" }, { name: "description", content: "Compare ML model accuracy and RMSE/MAE/R²." }] }),
  component: Performance,
});

const timeline = [
  { phase: "Data ingestion", date: "Week 1", desc: "12M historical transactions ingested" },
  { phase: "Feature engineering", date: "Week 2", desc: "47 engineered features, lag windows, elasticity proxies" },
  { phase: "Model training", date: "Week 3", desc: "Linear, Random Forest, XGBoost trained with 5-fold CV" },
  { phase: "Hyperparameter tuning", date: "Week 4", desc: "Bayesian optimization over 200 trials" },
  { phase: "Deployment", date: "Week 5", desc: "XGBoost selected — currently serving predictions" },
];

function Performance() {
  const best = models.reduce((a, b) => (b.r2 > a.r2 ? b : a));
  return (
    <DashboardShell title="Model Performance">
      <div className="grid md:grid-cols-3 gap-4">
        {models.map((m) => {
          const isBest = m.name === best.name;
          return (
            <Card key={m.name} className={`p-5 ${isBest ? "bg-gradient-soft border-primary/30 shadow-glow" : ""}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{m.name}</h3>
                {isBest && <Badge className="bg-gradient-primary text-white"><Award className="h-3 w-3 mr-1" />Best</Badge>}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div><p className="text-xs text-muted-foreground">RMSE</p><p className="text-lg font-semibold">{m.rmse}</p></div>
                <div><p className="text-xs text-muted-foreground">MAE</p><p className="text-lg font-semibold">{m.mae}</p></div>
                <div><p className="text-xs text-muted-foreground">R²</p><p className={`text-lg font-semibold ${isBest ? "text-gradient" : ""}`}>{m.r2}</p></div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="mt-6 p-5">
        <h3 className="font-semibold">Model comparison</h3>
        <p className="text-xs text-muted-foreground">Lower RMSE/MAE is better, higher R² is better</p>
        <div className="h-80 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={models}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="rmse" name="RMSE" fill="var(--chart-2)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="mae" name="MAE" fill="var(--chart-3)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="r2" name="R²" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="mt-6 p-5">
        <h3 className="font-semibold">Training Timeline</h3>
        <div className="mt-5 relative">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border" />
          <div className="space-y-5">
            {timeline.map((t) => (
              <div key={t.phase} className="flex gap-4 relative">
                <div className="h-8 w-8 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow flex-shrink-0">
                  <CheckCircle2 className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{t.phase}</p>
                    <Badge variant="outline" className="text-xs">{t.date}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </DashboardShell>
  );
}
