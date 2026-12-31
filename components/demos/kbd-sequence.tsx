import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KbdSequenceDemo() {
  return (
    <dl className="grid grid-cols-[1fr_auto] items-center gap-x-10 gap-y-3 text-sm">
      <dt>Go to orders</dt>
      <dd className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Kbd>G</Kbd>then<Kbd>O</Kbd>
      </dd>
      <dt>Go to stock</dt>
      <dd className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Kbd>G</Kbd>then<Kbd>S</Kbd>
      </dd>
      <dt>New order</dt>
      <dd className="flex justify-end">
        <KbdGroup keys={["shift", "N"]} />
      </dd>
    </dl>
  )
}
