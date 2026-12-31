import * as React from "react"
import { cn } from "cn"

/** The shape useMenuHighlight glides behind a menu's or list's rows. */
function MenuHighlight({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="menu-highlight"
      data-state="hidden"
      className={cn(
        "pointer-events-none absolute top-0 left-0 rounded-(--radius-item) bg-accent transition-opacity duration-(--dropdown-close-dur) data-[glide=true]:transition-[translate,width,height,opacity,background-color] data-[glide=true]:duration-90 data-[glide=true]:ease-smooth-out data-[state=hidden]:opacity-0 data-[variant=destructive]:bg-destructive/8 data-[variant=checked]:bg-info motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

export { MenuHighlight }
