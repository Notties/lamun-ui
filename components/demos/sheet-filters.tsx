"use client"

import * as React from "react"
import { FilterIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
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

const cities = ["Bangkok", "Chiang Mai", "Phuket", "Khon Kaen"]
const counts = [128, 46, 31, 17]

export default function SheetFiltersDemo() {
  const [picked, setPicked] = React.useState(["Bangkok"])
  const total = cities.reduce(
    (sum, city, index) =>
      sum + (picked.length === 0 || picked.includes(city) ? counts[index] : 0),
    0
  )

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <FilterIcon data-icon="inline-start" />
          Filters
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-sm">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Customers by city</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-3 px-5">
          {cities.map((city, index) => (
            <Field key={city} orientation="horizontal">
              <Checkbox
                id={`sheet-filters-${city}`}
                checked={picked.includes(city)}
                onCheckedChange={(checked) =>
                  setPicked(
                    checked ? [...picked, city] : picked.filter((name) => name !== city)
                  )
                }
              />
              <FieldLabel
                htmlFor={`sheet-filters-${city}`}
                className="flex-1 justify-between font-normal"
              >
                {city}
                <span className="text-muted-foreground tabular-nums">
                  {counts[index]}
                </span>
              </FieldLabel>
            </Field>
          ))}
        </div>
        <SheetFooter className="flex-row border-t">
          <Button variant="ghost" onClick={() => setPicked([])}>
            Clear
          </Button>
          <SheetClose asChild>
            <Button className="flex-1">Show {total} customers</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
