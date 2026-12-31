import { Command, CommandEmpty, CommandInput, CommandList } from "@/components/ui/command"
import { Spinner } from "@/components/ui/spinner"

export default function CommandStatesDemo() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <Command className="shadow-popover">
        <CommandInput placeholder="Search" aria-label="Search while loading" />
        <CommandList>
          <div
            role="status"
            className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground"
          >
            <Spinner />
            Searching
          </div>
        </CommandList>
      </Command>
      <Command className="shadow-popover">
        <CommandInput
          placeholder="Search"
          defaultValue=""
          aria-label="Search with no results"
        />
        <CommandList>
          <CommandEmpty>No pages found.</CommandEmpty>
        </CommandList>
      </Command>
    </div>
  )
}
