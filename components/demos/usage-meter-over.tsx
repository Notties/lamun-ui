import { UsageMeter } from "@/components/arc/usage-meter/usage-meter"

export default function UsageMeterOverDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <UsageMeter
        label="Seats"
        limit={20}
        decimals={0}
        segments={[
          { id: "members", label: "Members", value: 16 },
          { id: "guests", label: "Guests", value: 3 },
        ]}
      />
      <UsageMeter
        label="API calls"
        unit="K"
        limit={100}
        decimals={0}
        segments={[
          { id: "app", label: "App", value: 82 },
          { id: "reports", label: "Reports", value: 31 },
        ]}
      />
    </div>
  )
}
