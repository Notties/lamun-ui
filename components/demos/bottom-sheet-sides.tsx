import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const sides = ["left", "right", "top"] as const

export default function BottomSheetSidesDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Lisbon, 3 nights</SheetTitle>
              <SheetDescription>Oct 12 to Oct 15</SheetDescription>
            </SheetHeader>
            <p className="px-5 text-sm">Flights, hotel and bookings in one place.</p>
            <SheetFooter>
              <SheetClose asChild>
                <Button variant="secondary">Done</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
