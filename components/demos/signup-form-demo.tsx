"use client"

import { SignupForm } from "@/components/arc/blocks/signup-form/signup-form"

export default function SignupFormDemo() {
  return (
    <SignupForm
      onSubmit={async () => {
        // Create the account here. Throw to show an error above the button.
        await new Promise((resolve) => setTimeout(resolve, 900))
      }}
    />
  )
}
