import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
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

const sides = ["left", "right", "top", "bottom"] as const

export default function SheetSidesDemo() {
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
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>This sheet opens from the {side}.</SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-3 px-5">
              <Label className="font-normal">
                <Checkbox defaultChecked />
                In stock
              </Label>
              <Label className="font-normal">
                <Checkbox />
                On sale
              </Label>
            </div>
            <SheetFooter>
              <SheetClose asChild>
                <Button>Show results</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
