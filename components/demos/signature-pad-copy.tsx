"use client"

import * as React from "react"

import {
  SignaturePad,
  signatureToSvg,
} from "@/components/arc/signature-pad/signature-pad"

export default function SignaturePadCopyDemo() {
  const [picture, setPicture] = React.useState("")

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <SignaturePad
        signer="Maya Chen"
        defaultWidth="fine"
        onChange={(strokes) =>
          setPicture(
            strokes.length
              ? `data:image/svg+xml,${encodeURIComponent(signatureToSvg(strokes))}`
              : ""
          )
        }
      />
      <div className="flex items-end justify-between gap-6 rounded-lg bg-card p-4 text-sm ring-1 ring-border">
        <p className="text-muted-foreground">
          Quote Q-1042
          <br />
          Approved by
        </p>
        <div className="flex h-14 w-28 items-end justify-center border-b border-border pb-1 sm:w-36">
          {picture ? (
            // eslint-disable-next-line @next/next/no-img-element -- drawn here, nothing to download
            <img
              src={picture}
              alt="Signature of Maya Chen"
              className="max-h-12 max-w-full"
            />
          ) : (
            <span className="text-xs text-muted-foreground">Sign above</span>
          )}
        </div>
      </div>
    </div>
  )
}
