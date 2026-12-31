import { Button } from "@/components/ui/button"

export default function ButtonVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button>Upgrade</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">New domain</Button>
      <Button variant="ghost">Share</Button>
      <Button variant="link">Learn more</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  )
}
