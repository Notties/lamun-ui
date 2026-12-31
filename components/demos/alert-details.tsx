import { DangerTriangleIcon } from "@solar-icons/react/linear"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export default function AlertDetailsDemo() {
  return (
    <Collapsible className="w-full max-w-md">
      <Alert variant="warning">
        <DangerTriangleIcon />
        <AlertTitle>The printer didn&apos;t answer</AlertTitle>
        <AlertDescription>
          Check that it&apos;s on and has paper.
          <CollapsibleTrigger className="mt-1 block text-link underline-offset-4 hover:underline">
            Details
          </CollapsibleTrigger>
          <CollapsibleContent>
            <code className="mt-2 block rounded-md bg-muted p-2 font-mono text-xs">
              ETIMEDOUT 192.168.1.40:9100, 3 tries
            </code>
          </CollapsibleContent>
        </AlertDescription>
      </Alert>
    </Collapsible>
  )
}
