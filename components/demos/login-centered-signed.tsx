"use client"

import * as React from "react"
import { ShopIcon } from "@solar-icons/react/linear"

import { LoginCentered } from "@/components/arc/blocks/login-centered/login-centered"

export default function LoginCenteredSignedDemo() {
  const [who, setWho] = React.useState("Nobody yet")

  return (
    <div className="flex w-full flex-col gap-3">
      <LoginCentered
        brand={
          <>
            <ShopIcon className="size-5" />
            ร้านริมน้ำ
          </>
        }
        demoCode="246810"
        demoEmail="nok@example.com"
        termsHref="#login-centered"
        privacyHref="#login-centered"
        onSignIn={(email, method, mode) =>
          setWho(
            `${email} by ${method}, ${mode === "sign-up" ? "new here" : "back again"}`
          )
        }
      />
      <p className="text-center text-sm text-muted-foreground" role="status">
        Signed in: {who}. The code is 246810.
      </p>
    </div>
  )
}
