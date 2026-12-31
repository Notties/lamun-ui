"use client"

import { PasswordField } from "@/components/arc/password-field/password-field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"

export default function PasswordFieldSignInDemo() {
  return (
    <form
      className="flex w-full max-w-xs flex-col gap-4 rounded-lg bg-card p-5 ring-1 ring-border"
      onSubmit={(event) => {
        event.preventDefault()
        toast.success("Signed in")
      }}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="sign-in-email">Work email</Label>
        <Input
          id="sign-in-email"
          type="email"
          name="email"
          autoComplete="username"
          defaultValue="maya@example.com"
        />
      </div>
      <PasswordField
        label="Password"
        name="password"
        autoComplete="current-password"
        required
      />
      <Button type="submit">Sign in</Button>
      <Button
        type="button"
        variant="link"
        size="sm"
        onClick={() => toast("Check your inbox for the link")}
      >
        Forgot your password?
      </Button>
    </form>
  )
}
