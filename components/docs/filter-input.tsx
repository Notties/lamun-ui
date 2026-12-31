"use client"

import { CloseIcon, MagnifierIcon } from "@solar-icons/react/linear"

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"

/** Narrows down the list under it as someone types. */
function FilterInput({
  value,
  onValueChange,
  label,
  clearLabel,
  className,
}: {
  value: string
  onValueChange: (value: string) => void
  /** Shown while it's empty, and read out. */
  label: string
  clearLabel: string
  className?: string
}) {
  return (
    <InputGroup className={className}>
      <InputGroupAddon>
        <MagnifierIcon />
      </InputGroupAddon>
      <InputGroupInput
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        placeholder={label}
        aria-label={label}
      />
      {value && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label={clearLabel} onClick={() => onValueChange("")}>
            <CloseIcon />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}

export { FilterInput }
