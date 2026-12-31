"use client"

import { SignupForm } from "@/components/arc/blocks/signup-form/signup-form"

export default function SignupFormErrorDemo() {
  return (
    <SignupForm
      serverError="That email already has an account. Sign in instead."
      onSubmit={() => {}}
    />
  )
}
