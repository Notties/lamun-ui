import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function ButtonStatesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        <Button disabled>
          <Spinner data-icon="inline-start" />
          Saving
        </Button>
        <Button disabled>Disabled</Button>
        <Button variant="outline" disabled>
          Disabled
        </Button>
      </div>
      <Button className="w-full">Continue</Button>
    </div>
  )
}
