import { DangerTriangleIcon } from "@solar-icons/react/linear"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertActionDemo() {
  return (
    <Alert variant="warning" className="max-w-md">
      <DangerTriangleIcon />
      <AlertTitle>Your trial ends in 3 days</AlertTitle>
      <AlertDescription>Add a card to keep your projects.</AlertDescription>
      <AlertAction>
        <Button size="sm" variant="outline">
          Add card
        </Button>
      </AlertAction>
    </Alert>
  )
}
