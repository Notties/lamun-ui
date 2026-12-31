type Outside = CustomEvent<{ originalEvent: Event }>

/** A toast stands over a dialog, and pressing something on it is no way out of the dialog. */
export const staysForToasts = <Event extends Outside>(also?: (event: Event) => void) => (event: Event) => {
  if (event.target instanceof Element && event.target.closest("[data-slot=toaster]")) event.preventDefault()
  also?.(event)
}
