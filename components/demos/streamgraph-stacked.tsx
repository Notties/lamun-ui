import { Streamgraph } from "@/components/arc/streamgraph/streamgraph"

const data = Array.from({ length: 12 }, (_, month) => ({
  key: `m${month}`,
  label: `Month ${month + 1}`,
  axisLabel: month % 3 === 0 ? `M${month + 1}` : undefined,
  values: { shop: 30 + month * 3, web: 20 + ((month * 7) % 13), phone: 24 - month },
}))

export default function StreamgraphStackedDemo() {
  return (
    <div className="w-full">
      <Streamgraph
        label="Orders by channel"
        offset="zero"
        height={200}
        directLabels={false}
        categoryLabel="Month"
        unit="orders"
        data={data}
        series={[
          { key: "shop", label: "Shop" },
          { key: "web", label: "Web" },
          { key: "phone", label: "Phone" },
        ]}
      />
    </div>
  )
}
