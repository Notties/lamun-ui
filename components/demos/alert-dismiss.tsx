"use client"

import * as React from "react"
import { CloseIcon, InfoCircleIcon } from "@solar-icons/react/linear"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertDismissDemo() {
  const [shown, setShown] = React.useState(true)

  return (
    <div className="flex min-h-20 w-full max-w-md items-center justify-center">
      {shown ? (
        <Alert variant="info" className="pr-12">
          <InfoCircleIcon />
          <AlertTitle>Closed on October 13</AlertTitle>
          <AlertDescription>Orders placed that day leave on the 14th.</AlertDescription>
          <Button
            size="icon-xs"
            variant="ghost"
            className="absolute top-3 right-3"
            aria-label="Close"
            onClick={() => setShown(false)}
          >
            <CloseIcon />
          </Button>
        </Alert>
      ) : (
        <Button variant="ghost" size="sm" onClick={() => setShown(true)}>
          Show it again
        </Button>
      )}
    </div>
  )
}
