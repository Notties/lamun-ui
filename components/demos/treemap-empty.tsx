import { Treemap } from "@/components/arc/treemap/treemap"

export default function TreemapEmptyDemo() {
  return (
    <div className="w-full">
      <Treemap
        label="Sales by product"
        height={180}
        data={{ id: "all", label: "All products", children: [] }}
        emptyLabel="No sales in this period"
      />
    </div>
  )
}
