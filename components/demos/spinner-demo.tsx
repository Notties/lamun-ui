import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-4">
        <Spinner className="size-3.5" />
        <Spinner />
        <Spinner className="size-5" />
        <Spinner className="size-6" />
      </div>
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner />
        Loading pages…
      </p>
      <Button variant="outline" disabled>
        <Spinner data-icon="inline-start" />
        Exporting
      </Button>
    </div>
  )
}
