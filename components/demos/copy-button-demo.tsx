import { CopyButton } from "@/components/arc/copy-button/copy-button"

export default function CopyButtonDemo() {
  return (
    <div className="flex items-center gap-3">
      <CopyButton value="npm install motion" label="Copy command" />
      <CopyButton value="npm install motion" label="Copy command" iconOnly />
    </div>
  )
}
