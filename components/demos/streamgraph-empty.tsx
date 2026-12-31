import { Streamgraph } from "@/components/arc/streamgraph/streamgraph"

export default function StreamgraphEmptyDemo() {
  return (
    <div className="w-full">
      <Streamgraph
        label="Payments"
        height={160}
        data={[]}
        series={[{ key: "cash", label: "Cash" }]}
        emptyLabel="No payments in this period"
      />
    </div>
  )
}
