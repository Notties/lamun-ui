import {
  CalendarIcon,
  HamburgerMenuIcon,
  HomeIcon,
  InboxIcon,
  SettingsIcon,
} from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const links = [
  { label: "Home", icon: <HomeIcon /> },
  { label: "Inbox", icon: <InboxIcon /> },
  { label: "Calendar", icon: <CalendarIcon /> },
  { label: "Settings", icon: <SettingsIcon /> },
]

export default function SheetNavigationDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Open menu">
          <HamburgerMenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 gap-0">
        <SheetHeader>
          <SheetTitle>Acme</SheetTitle>
          <SheetDescription className="sr-only">Pages in this workspace</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-3">
          {links.map((link) => (
            <SheetClose key={link.label} asChild>
              <Button variant="ghost" className="justify-start">
                {link.icon}
                {link.label}
              </Button>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
