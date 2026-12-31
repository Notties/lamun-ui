import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KbdSentenceDemo() {
  return (
    <p className="max-w-xs text-sm leading-6 text-muted-foreground">
      Press <Kbd>/</Kbd> to search, <Kbd>Esc</Kbd> to close, and{" "}
      <KbdGroup keys={["mod", "Enter"]} /> to send from anywhere on the page.
    </p>
  )
}
