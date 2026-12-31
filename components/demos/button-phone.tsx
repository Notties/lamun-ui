import { Button } from "@/components/ui/button"

export default function ButtonPhoneDemo() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-2 rounded-xl p-4 ring-1 ring-border">
      <p className="text-sm font-medium">Order 1042 is ready</p>
      <p className="mb-2 text-sm text-muted-foreground">
        Pick a time and we&apos;ll bring it to you.
      </p>
      <Button size="lg">Choose a time</Button>
      <Button size="lg" variant="ghost">
        Not now
      </Button>
    </div>
  )
}
