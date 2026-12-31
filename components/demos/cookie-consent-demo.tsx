"use client"

import * as React from "react"

import {
  CookieConsent,
  type CookieConsentHandle,
} from "@/components/arc/cookie-consent/cookie-consent"
import { Button } from "@/components/ui/button"

export default function CookieConsentDemo() {
  const consent = React.useRef<CookieConsentHandle>(null)
  const [shown, setShown] = React.useState(false)

  return (
    <>
      {shown && (
        <CookieConsent
          ref={consent}
          storageKey="demo-consent"
          policy={{ label: "Cookie policy", href: "#cookie-consent" }}
        />
      )}
      <Button
        variant="outline"
        onClick={() => {
          setShown(true)
          consent.current?.openPreferences()
        }}
      >
        Cookie settings
      </Button>
    </>
  )
}
