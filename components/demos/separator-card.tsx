import { Separator } from "@/components/ui/separator"

export default function SeparatorCardDemo() {
  return (
    <div className="w-full max-w-xs rounded-lg p-4 text-sm ring-1 ring-border">
      <p className="font-medium">Rama 9 branch</p>
      <p className="text-muted-foreground">Open until 21:00</p>
      <Separator className="-mx-4 my-3 w-auto!" />
      <div className="flex justify-between">
        <span className="text-muted-foreground">Phone</span>02 123 4567
      </div>
      <Separator className="my-2.5" />
      <div className="flex justify-between">
        <span className="text-muted-foreground">Manager</span>Maya Chen
      </div>
    </div>
  )
}
