import {
  AddIcon,
  FileTextIcon,
  SettingsIcon,
  TrashBinTrashIcon,
} from "@solar-icons/react/linear"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

const recent = ["Product roadmap", "Meeting notes", "บันทึกประจำวัน"]

export default function CommandDemo() {
  return (
    <Command className="max-w-md shadow-popover">
      <CommandInput placeholder="Search or ask…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Recent">
          {recent.map((page) => (
            <CommandItem key={page}>
              <FileTextIcon />
              {page}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem>
            <AddIcon />
            New page
            <CommandShortcut>Ctrl+N</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            Settings
            <CommandShortcut>Ctrl+,</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <TrashBinTrashIcon />
            Trash
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
