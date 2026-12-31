"use client"

import { LayersIcon } from "@solar-icons/react/linear"

import { LoginCentered } from "@/components/arc/blocks/login-centered/login-centered"

// The steps are simulated: the code in the email is 482913.
export default function LoginCenteredDemo() {
  return (
    <LoginCentered
      brand={
        <>
          <LayersIcon className="size-5" />
          Northwind
        </>
      }
      demoCode="482913"
      demoEmail="mali@northwind.example"
    />
  )
}
