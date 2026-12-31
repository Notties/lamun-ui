import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const terms = [
  "Your account",
  "Your content",
  "Payments",
  "Fair use",
  "Ending the agreement",
  "Changes",
]

export default function DialogScrollDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Read the terms</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>Last changed on October 1, 2026.</DialogDescription>
        </DialogHeader>
        <div
          tabIndex={0}
          role="region"
          aria-label="Terms"
          className="-mx-1 flex max-h-64 flex-col gap-4 overflow-y-auto px-1 text-sm fade-edges"
        >
          {terms.map((title, index) => (
            <section key={title}>
              <h3 className="font-medium">
                {index + 1}. {title}
              </h3>
              <p className="text-muted-foreground">
                This part says what you can expect from us and what we expect from you. We
                wrote it to be read, so it is short and leaves out what doesn&apos;t
                apply.
              </p>
            </section>
          ))}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Agree</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
