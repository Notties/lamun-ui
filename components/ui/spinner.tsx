import { cn } from "cn"
import type { IconProps } from "@solar-icons/react/lib/types"
import { LoaderIcon } from "@solar-icons/react/linear"

function Spinner({ className, ...props }: IconProps) {
  return (
    <LoaderIcon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin text-icon", className)}
      {...props}
    />
  )
}

export { Spinner }
