import { Ridgeline } from "@/components/arc/ridgeline/ridgeline"

const values = (center: number) =>
  Array.from({ length: 60 }, (_, index) => center + ((index * 23) % 31) - 15)

export default function RidgelineTightDemo() {
  return (
    <div className="w-full">
      <Ridgeline
        label="Delivery time by branch, in minutes"
        overlap={1.4}
        rowHeight={40}
        defaultActive="cnx"
        series={[
          { id: "bkk", label: "BKK", values: values(34) },
          { id: "cnx", label: "CNX", values: values(48) },
          { id: "hkt", label: "HKT", values: values(62) },
        ]}
      />
    </div>
  )
}
