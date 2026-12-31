import { CopyButton } from "@/components/arc/copy-button/copy-button"

const parcels = [
  { city: "Chiang Mai", code: "TH2041185520" },
  { city: "Phuket", code: "TH2041185738" },
]

export default function CopyButtonTableDemo() {
  return (
    <ul className="w-full max-w-sm divide-y rounded-lg bg-card ring-1 ring-border">
      {parcels.map(({ city, code }) => (
        <li
          key={code}
          className="flex items-center justify-between gap-3 py-2 pr-2 pl-4 text-sm"
        >
          <span>{city}</span>
          <span className="flex items-center gap-2 font-mono text-xs">
            {code}
            <CopyButton
              value={code}
              label={`Copy the code for ${city}`}
              iconOnly
              variant="plain"
            />
          </span>
        </li>
      ))}
    </ul>
  )
}
