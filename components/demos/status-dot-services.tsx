import { StatusDot } from "@/components/arc/status-dot/status-dot"

const services = [
  { name: "Online shop", status: "online", label: "Working" },
  { name: "Card payments", status: "degraded", label: "Slow" },
  { name: "Email receipts", status: "offline", label: "Down since 09:40" },
  {
    name: "Stock sync",
    status: "maintenance",
    label: "Back at 13:00",
    tone: "info" as const,
    shape: "bar" as const,
  },
]

export default function StatusDotServicesDemo() {
  return (
    <ul className="w-full max-w-md divide-y divide-border rounded-lg bg-card px-4 ring-1 ring-border">
      {services.map(({ name, ...state }) => (
        <li key={name} className="flex items-center justify-between gap-4 py-3 text-sm">
          <span className="font-medium">{name}</span>
          <StatusDot size="sm" {...state} />
        </li>
      ))}
    </ul>
  )
}
