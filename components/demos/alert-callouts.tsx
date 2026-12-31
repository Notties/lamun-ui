import {
  CheckCircleIcon,
  CloseCircleIcon,
  DangerTriangleIcon,
  InfoCircleIcon,
  LightbulbIcon,
} from "@solar-icons/react/linear"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertCalloutsDemo() {
  return (
    <div className="flex w-full flex-col gap-3">
      <Alert>
        <LightbulbIcon />
        <AlertTitle>Tip</AlertTitle>
        <AlertDescription>
          Type / anywhere on a page to insert a block.
        </AlertDescription>
      </Alert>
      <Alert variant="info">
        <InfoCircleIcon />
        <AlertTitle>Your workspace is on the free plan</AlertTitle>
        <AlertDescription>
          Upgrade to publish sites on your own domain.
        </AlertDescription>
      </Alert>
      <Alert variant="success">
        <CheckCircleIcon />
        <AlertTitle>Site published</AlertTitle>
        <AlertDescription>Changes go live within a minute.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <DangerTriangleIcon />
        <AlertTitle>You&apos;re offline</AlertTitle>
        <AlertDescription>
          Edits are saved on this device and sync when you reconnect.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CloseCircleIcon />
        <AlertTitle>Couldn&apos;t verify the domain</AlertTitle>
        <AlertDescription>
          Check the DNS record and try again.
        </AlertDescription>
      </Alert>
    </div>
  )
}
