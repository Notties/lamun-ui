import { ClickBurst } from "@/components/beui/click-burst"
import { Button } from "@/components/ui/button"

export default function ClickBurstDemo() {
  return (
    <ClickBurst>
      <Button data-sound="burst">Finish setup</Button>
    </ClickBurst>
  )
}
