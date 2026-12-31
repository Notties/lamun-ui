"use client"

import * as React from "react"

import {
  CookieConsent,
  type CookieConsentValue,
} from "@/components/arc/cookie-consent/cookie-consent"
import { Button } from "@/components/ui/button"

export default function CookieConsentChoiceDemo() {
  const [value, setValue] = React.useState<CookieConsentValue | null>({
    needed: true,
    stats: true,
    ads: false,
  })
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
          Change my choice
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setValue(null)}>
          Ask me again
        </Button>
        <p className="text-sm text-muted-foreground" role="status">
          {value
            ? `Allowed: ${Object.keys(value)
                .filter((key) => value[key])
                .join(", ")}`
            : "Not decided yet"}
        </p>
      </div>
      <div className="relative h-96 w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
        <CookieConsent
          strategy="absolute"
          position="bottom-left"
          showReopenButton={false}
          value={value}
          onChange={setValue}
          preferencesOpen={open}
          onPreferencesOpenChange={setOpen}
          categories={[
            {
              id: "needed",
              label: "Needed",
              description: "Sign-in and safety",
              required: true,
            },
            { id: "stats", label: "Statistics", description: "How pages are used" },
            { id: "ads", label: "Ads", description: "Offers on other sites" },
          ]}
        />
      </div>
    </div>
  )
}
