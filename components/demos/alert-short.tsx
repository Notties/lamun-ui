import { CheckCircleIcon } from "@solar-icons/react/linear"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertShortDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert variant="success">
        <CheckCircleIcon />
        <AlertTitle>All changes saved</AlertTitle>
      </Alert>
      <Alert>
        <AlertTitle>Without an icon</AlertTitle>
        <AlertDescription>For notes that aren&apos;t a status.</AlertDescription>
      </Alert>
    </div>
  )
}
