"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function InputButtonDemo() {
  return (
    <form
      className="flex w-full max-w-sm gap-2"
      onSubmit={(event) => event.preventDefault()}
    >
      <Input type="email" required placeholder="name@company.com" aria-label="Email" />
      <Button type="submit">Subscribe</Button>
    </form>
  )
}
