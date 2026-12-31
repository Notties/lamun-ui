import { CopyButton } from "@/components/arc/copy-button/copy-button"

export default function CopyButtonFieldDemo() {
  return (
    <div className="flex w-full max-w-xs items-center justify-between gap-2 rounded-lg bg-card py-1.5 pr-1.5 pl-3 text-sm ring-1 ring-border">
      <span className="truncate font-mono text-xs">sk_test_4eC39HqLyjWD</span>
      <CopyButton
        value="sk_test_4eC39HqLyjWD"
        label="Copy key"
        iconOnly
        variant="plain"
      />
    </div>
  )
}
