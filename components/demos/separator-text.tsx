import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function SeparatorTextDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Button variant="outline">Continue with Google</Button>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <Separator className="flex-1" />
        or
        <Separator className="flex-1" />
      </div>
      <Button>Continue with email</Button>
    </div>
  )
}
