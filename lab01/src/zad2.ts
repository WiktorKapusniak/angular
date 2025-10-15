type SaleRecord = {
  product: string;
  region: string;
  sales: number;
};

type ProductSummary = {
  product: string;
  totalSales: number;
};

function analyzeSales(data: SaleRecord[]): ProductSummary[] {
  const allRegions: number = new Set(data.map((item) => item.region)).size;
  const grouped = data.reduce<Record<string, { regions: Set<string>; totalSales: number }>>((acc, { product, region, sales }) => {
    if (!acc[product]) {
      acc[product] = { regions: new Set(), totalSales: 0 };
    }
    acc[product].regions.add(region);
    acc[product].totalSales += sales;
    return acc;
  }, {});
  const result: ProductSummary[] = Object.entries(grouped)
    .filter(([, { regions }]) => regions.size === allRegions)
    .map(([product, { totalSales }]) => ({ product: product, totalSales: totalSales }))
    .sort((a, b) => b.totalSales - a.totalSales);
  return result;
}

const salesData: SaleRecord[] = [
  { product: "A", region: "North", sales: 100 },
  { product: "A", region: "South", sales: 150 },
  { product: "B", region: "North", sales: 200 },
  { product: "B", region: "South", sales: 250 },
  { product: "C", region: "North", sales: 300 },
  { product: "A", region: "East", sales: 120 },
  { product: "B", region: "East", sales: 200 },
];
console.log(analyzeSales(salesData));
