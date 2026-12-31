import { DangerCircleIcon } from "@solar-icons/react/linear"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"

export default function AlertErrorsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Alert variant="destructive">
        <DangerCircleIcon />
        <AlertTitle>Two things to fix</AlertTitle>
        <AlertDescription>
          <ul className="list-disc pl-4">
            <li>
              <a href="#alert-errors-tax">The tax ID is 5 digits, not 13</a>
            </li>
            <li>
              <a href="#alert-errors-postcode">The postcode is missing</a>
            </li>
          </ul>
        </AlertDescription>
      </Alert>
      <div className="grid grid-cols-2 gap-3">
        <Input
          id="alert-errors-tax"
          aria-label="Tax ID"
          aria-invalid
          defaultValue="01055"
        />
        <Input
          id="alert-errors-postcode"
          aria-label="Postcode"
          aria-invalid
          placeholder="Postcode"
        />
      </div>
    </div>
  )
}
