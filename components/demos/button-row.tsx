import { Button } from "@/components/ui/button"

export default function ButtonRowDemo() {
  return (
    <div className="flex w-full max-w-md items-center gap-2">
      <Button variant="destructive" className="mr-auto">
        Delete
      </Button>
      <Button variant="ghost">Cancel</Button>
      <Button>Save changes</Button>
    </div>
  )
}
