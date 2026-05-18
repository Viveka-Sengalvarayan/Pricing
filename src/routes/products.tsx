import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Download, Search, ArrowUpDown } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { products } from "@/lib/mock-data";

export const Route = createFileRoute("/products")({
  head: () => ({ meta: [{ title: "Products — PriceIQ" }, { name: "description", content: "All products with live pricing recommendations." }] }),
  component: Products,
});

function Products() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [sortAsc, setSortAsc] = useState(false);

  const rows = useMemo(() => {
    let r = products.filter((p) =>
      (cat === "all" || p.category === cat) &&
      p.name.toLowerCase().includes(q.toLowerCase())
    );
    r = [...r].sort((a, b) => sortAsc ? a.recommended - b.recommended : b.recommended - a.recommended);
    return r;
  }, [q, cat, sortAsc]);

  const statusColor = (s: string) =>
    s === "Increase" ? "bg-success/15 text-success border-success/30"
    : s === "Decrease" ? "bg-warning/15 text-warning border-warning/30"
    : "bg-muted text-muted-foreground";

  return (
    <DashboardShell title="Products">
      <Card className="p-5">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="pl-9" />
          </div>
          <Select value={cat} onValueChange={setCat}>
            <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              <SelectItem value="Electronics">Electronics</SelectItem>
              <SelectItem value="Fitness">Fitness</SelectItem>
              <SelectItem value="Home">Home</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => setSortAsc((s) => !s)}>
            <ArrowUpDown className="h-4 w-4 mr-2" /> Sort by price
          </Button>
          <Button className="bg-gradient-primary text-white hover:opacity-90 shadow-glow ml-auto">
            <Download className="h-4 w-4 mr-2" /> Export report
          </Button>
        </div>

        <div className="mt-5 rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Current</TableHead>
                <TableHead className="text-right">Recommended</TableHead>
                <TableHead className="text-right">Demand</TableHead>
                <TableHead className="text-right">Stock</TableHead>
                <TableHead className="text-right">Competitor</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="text-muted-foreground">{p.category}</TableCell>
                  <TableCell className="text-right">${p.current.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-semibold text-gradient">${p.recommended.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{p.demand}</TableCell>
                  <TableCell className="text-right">{p.stock}</TableCell>
                  <TableCell className="text-right">${p.competitor.toFixed(2)}</TableCell>
                  <TableCell><Badge variant="outline" className={statusColor(p.status)}>{p.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing {rows.length} of {products.length} products</span>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm">1</Button>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        </div>
      </Card>
    </DashboardShell>
  );
}
