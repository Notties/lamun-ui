import { CopyButton } from "@/components/arc/copy-button/copy-button"

const address = "Sunrise Cafe\n12 Nimman Road\nChiang Mai 50200"

export default function CopyButtonBlockDemo() {
  return (
    <div className="flex w-full max-w-xs items-start justify-between gap-4 rounded-lg bg-card p-4 text-sm ring-1 ring-border">
      <address className="leading-relaxed whitespace-pre-line not-italic">
        {address}
      </address>
      <CopyButton value={address} label="Copy address" iconOnly />
    </div>
  )
}
