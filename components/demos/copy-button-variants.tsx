import { CopyButton } from "@/components/arc/copy-button/copy-button"

export default function CopyButtonVariantsDemo() {
  return (
    <div className="flex items-center gap-3">
      <CopyButton value="https://acme.example.site" label="Copy link" variant="plain" />
      <CopyButton value="" label="Copy link" disabled />
    </div>
  )
}
