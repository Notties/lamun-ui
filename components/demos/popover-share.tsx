"use client"

import { ShareIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function PopoverShareDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <ShareIcon data-icon="inline-start" />
          Share
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <PopoverHeader>
          <PopoverTitle>Share this report</PopoverTitle>
          <PopoverDescription>People need an account to open it.</PopoverDescription>
        </PopoverHeader>
        <div className="flex items-center justify-between gap-3 py-1">
          <span>Anyone in the company</span>
          <Select defaultValue="read">
            <SelectTrigger size="sm" aria-label="They can">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="read">Can read</SelectItem>
              <SelectItem value="edit">Can edit</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Input
            readOnly
            value="https://example.com/r/8F2K"
            aria-label="Link"
            className="h-8 text-xs"
            onFocus={(event) => event.target.select()}
          />
          <Button size="sm">Copy</Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
