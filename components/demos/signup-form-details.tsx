"use client"

import * as React from "react"

import { SignupForm } from "@/components/arc/blocks/signup-form/signup-form"

export default function SignupFormDetailsDemo() {
  const [text, setText] = React.useState("Fill it in, or pick a button at the top.")

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <SignupForm
        onProvider={(provider) => setText(`Now send them to ${provider}.`)}
        onSubmit={({ name, email, password, productUpdates }) =>
          setText(
            `${name}, ${email}, a password of ${password.length} characters, ${productUpdates ? "wants" : "no"} news.`
          )
        }
      />
      <p className="text-center text-sm text-muted-foreground" role="status">
        {text}
      </p>
    </div>
  )
}
