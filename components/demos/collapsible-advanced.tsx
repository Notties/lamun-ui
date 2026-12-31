import { AltArrowRightIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export default function CollapsibleAdvancedDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="collapsible-advanced-name">Printer name</FieldLabel>
        <Input id="collapsible-advanced-name" defaultValue="Front counter" />
      </Field>
      <Collapsible>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 [&[data-state=open]>svg]:rotate-90"
          >
            <AltArrowRightIcon
              data-icon="inline-start"
              className="size-3 text-icon transition-transform"
            />
            Advanced
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="flex flex-col gap-4 pt-3">
            <Field>
              <FieldLabel htmlFor="collapsible-advanced-address">Address</FieldLabel>
              <Input id="collapsible-advanced-address" defaultValue="192.168.1.40" />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="collapsible-advanced-cut" className="font-normal">
                Cut the paper by itself
              </FieldLabel>
              <Switch id="collapsible-advanced-cut" defaultChecked />
            </Field>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
