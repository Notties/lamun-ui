import { FileTextIcon, LockIcon, UsersGroupRoundedIcon } from "@solar-icons/react/linear"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SelectGroupsDemo() {
  return (
    <Select defaultValue="roadmap">
      <SelectTrigger aria-label="Move to" className="w-56">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Private</SelectLabel>
          <SelectItem value="roadmap">
            <FileTextIcon />
            Roadmap
          </SelectItem>
          <SelectItem value="notes">
            <FileTextIcon />
            Meeting notes
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Shared</SelectLabel>
          <SelectItem value="handbook">
            <UsersGroupRoundedIcon />
            Handbook
          </SelectItem>
          <SelectItem value="finance" disabled>
            <LockIcon />
            Finance
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
