"use client"

import { Treemap } from "@/components/arc/treemap/treemap"

export default function TreemapGrowthDemo() {
  return (
    <div className="w-full">
      <Treemap
        label="Sales by product"
        height={280}
        colorLabel="Change"
        colorDomain={[-20, 20]}
        formatColor={(value) => `${value > 0 ? "+" : ""}${value}%`}
        formatValue={(value) => `฿${value}K`}
        data={{
          id: "all",
          label: "All products",
          children: [
            {
              id: "drinks",
              label: "Drinks",
              children: [
                { id: "coffee", label: "Coffee", value: 64, color: 14 },
                { id: "tea", label: "Tea", value: 38, color: -9 },
                { id: "juice", label: "Juice", value: 14, color: 20 },
              ],
            },
            {
              id: "food",
              label: "Food",
              children: [
                { id: "cake", label: "Cake", value: 30, color: 4 },
                { id: "bread", label: "Bread", value: 22, color: -18 },
              ],
            },
          ],
        }}
      />
    </div>
  )
}
