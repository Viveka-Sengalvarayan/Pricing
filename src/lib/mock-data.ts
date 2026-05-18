// Mock data for the dynamic pricing platform

export const salesTrend = [
  { month: "Jan", sales: 4200, forecast: 4400 },
  { month: "Feb", sales: 4800, forecast: 4900 },
  { month: "Mar", sales: 5300, forecast: 5400 },
  { month: "Apr", sales: 5100, forecast: 5500 },
  { month: "May", sales: 6200, forecast: 6300 },
  { month: "Jun", sales: 6900, forecast: 7100 },
  { month: "Jul", sales: 7400, forecast: 7600 },
  { month: "Aug", sales: 8100, forecast: 8400 },
  { month: "Sep", sales: 7800, forecast: 8200 },
  { month: "Oct", sales: 8600, forecast: 9000 },
  { month: "Nov", sales: 9400, forecast: 9800 },
  { month: "Dec", sales: 10800, forecast: 11200 },
];

export const demandVsPrice = [
  { price: 20, demand: 980 },
  { price: 25, demand: 870 },
  { price: 30, demand: 760 },
  { price: 35, demand: 640 },
  { price: 40, demand: 520 },
  { price: 45, demand: 410 },
  { price: 50, demand: 320 },
  { price: 55, demand: 240 },
];

export const competitorPrices = [
  { name: "Our Price", value: 42.5 },
  { name: "Amazon", value: 45.99 },
  { name: "eBay", value: 41.2 },
  { name: "Walmart", value: 44.0 },
  { name: "Shopify Avg", value: 43.7 },
];

export const shapFeatures = [
  { feature: "Demand Level", impact: 0.38 },
  { feature: "Competitor Price", impact: 0.27 },
  { feature: "Inventory Stock", impact: -0.18 },
  { feature: "Seasonality", impact: 0.14 },
  { feature: "Historical Sales", impact: 0.11 },
  { feature: "Category Trend", impact: -0.08 },
];

export const products = [
  { id: 1, name: "Wireless Earbuds Pro", category: "Electronics", current: 49.99, recommended: 54.5, demand: 87, stock: 240, competitor: 52.0, status: "Increase" },
  { id: 2, name: "Yoga Mat Premium", category: "Fitness", current: 29.99, recommended: 27.5, demand: 42, stock: 580, competitor: 28.0, status: "Decrease" },
  { id: 3, name: "Smart Coffee Maker", category: "Home", current: 119.0, recommended: 124.0, demand: 78, stock: 95, competitor: 129.0, status: "Increase" },
  { id: 4, name: "LED Desk Lamp", category: "Home", current: 39.5, recommended: 39.5, demand: 60, stock: 320, competitor: 40.0, status: "Hold" },
  { id: 5, name: "Running Shoes X1", category: "Fitness", current: 89.99, recommended: 94.0, demand: 81, stock: 180, competitor: 95.0, status: "Increase" },
  { id: 6, name: "4K Action Camera", category: "Electronics", current: 199.0, recommended: 189.0, demand: 35, stock: 410, competitor: 192.0, status: "Decrease" },
  { id: 7, name: "Bluetooth Speaker", category: "Electronics", current: 59.0, recommended: 62.5, demand: 73, stock: 220, competitor: 64.0, status: "Increase" },
  { id: 8, name: "Ceramic Plant Pot", category: "Home", current: 14.99, recommended: 15.5, demand: 55, stock: 700, competitor: 16.0, status: "Hold" },
];

export const models = [
  { name: "Linear Regression", rmse: 8.4, mae: 6.2, r2: 0.74 },
  { name: "Random Forest", rmse: 5.1, mae: 3.9, r2: 0.88 },
  { name: "XGBoost", rmse: 3.6, mae: 2.7, r2: 0.94 },
];

export const seasonalTrend = [
  { season: "Winter", value: 78 },
  { season: "Spring", value: 65 },
  { season: "Summer", value: 88 },
  { season: "Fall", value: 72 },
];

export const testimonials = [
  { name: "Sarah Chen", role: "Founder, Brewly", text: "Our margins jumped 22% in the first quarter. The SHAP explanations made it easy to trust the recommendations.", avatar: "SC" },
  { name: "Marcus Patel", role: "Head of Ops, NorthGear", text: "We stopped guessing on holiday pricing. The seasonal model called the November surge to the dollar.", avatar: "MP" },
  { name: "Lena Ortiz", role: "CEO, Studio Glow", text: "Inventory-aware pricing freed up cash on slow movers. It paid for itself in a week.", avatar: "LO" },
];
