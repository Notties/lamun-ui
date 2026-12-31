import { MenuDotsIcon } from "@solar-icons/react/bold"
import {
  AddIcon,
  CheckIcon,
  MagnifierIcon,
  StarIcon,
} from "@solar-icons/react/linear"

import {
  Sample,
  type OverviewContent,
} from "@/components/theme/showcase/overview/cell"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

const row = "flex flex-wrap items-center gap-2"

/** A control with its label to the right. */
function Choice({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-2">
      {children}
      <Label htmlFor={id} className="font-normal">
        {label}
      </Label>
    </div>
  )
}

export const inputCells: Record<string, OverviewContent> = {
  button: {
    content: (
      <>
        <Sample label="Variants" className={row}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="destructive">Delete</Button>
        </Sample>
        <Sample label="Sizes" className={row}>
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
          <Button variant="outline" size="icon" aria-label="Add">
            <AddIcon />
          </Button>
          <Button variant="ghost" size="icon" aria-label="More actions">
            <MenuDotsIcon />
          </Button>
        </Sample>
        <Sample label="Icon, loading, disabled" className={row}>
          <Button variant="outline">
            <StarIcon data-icon="inline-start" />
            Favorite
          </Button>
          <Button disabled>
            <Spinner data-icon="inline-start" />
            Saving
          </Button>
          <Button variant="outline" disabled>
            Disabled
          </Button>
        </Sample>
      </>
    ),
  },
  input: {
    content: (
      <>
        <Sample label="Default">
          <Input placeholder="Untitled" aria-label="Page title" />
        </Sample>
        <Sample label="Filled">
          <Input defaultValue="Product roadmap" aria-label="Page name" />
        </Sample>
        <Sample label="Invalid">
          <Input defaultValue="alex@" aria-invalid aria-label="Email" />
        </Sample>
        <Sample label="Disabled">
          <Input placeholder="Read only" disabled aria-label="Workspace" />
        </Sample>
      </>
    ),
  },
  "input-group": {
    content: (
      <>
        <InputGroup>
          <InputGroupAddon>
            <MagnifierIcon />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search" aria-label="Search" />
          <InputGroupAddon align="inline-end">
            <KbdGroup keys={["mod", "K"]} />
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput defaultValue="roadmap" aria-label="Subdomain" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>.acme.site</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput placeholder="Email, comma separated" aria-label="Invite" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton variant="default">Invite</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </>
    ),
  },
  textarea: {
    content: (
      <>
        <Textarea placeholder="Add a comment…" aria-label="Comment" />
        <Textarea
          defaultValue="สรุปการประชุม: ส่งงานออกแบบภายในวันศุกร์"
          aria-label="Meeting notes"
        />
      </>
    ),
  },
  field: {
    content: (
      <>
        <Field>
          <FieldLabel htmlFor="ov-workspace">Workspace name</FieldLabel>
          <Input id="ov-workspace" defaultValue="Acme" />
          <FieldDescription>Shown in the sidebar and on invites.</FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="ov-email">Email</FieldLabel>
          <Input id="ov-email" defaultValue="alex@" aria-invalid />
          <FieldError>Enter a full email address.</FieldError>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="ov-digest">Weekly digest</FieldLabel>
            <FieldDescription>Every Monday at 9:00.</FieldDescription>
          </FieldContent>
          <Switch id="ov-digest" defaultChecked />
        </Field>
      </>
    ),
  },
  checkbox: {
    content: (
      <>
        <Choice id="ov-check-icons" label="Show page icons">
          <Checkbox id="ov-check-icons" defaultChecked />
        </Choice>
        <Choice id="ov-check-wrap" label="Wrap code blocks">
          <Checkbox id="ov-check-wrap" />
        </Choice>
        <Choice id="ov-check-sync" label="Sync with calendar">
          <Checkbox id="ov-check-sync" defaultChecked disabled />
        </Choice>
      </>
    ),
  },
  "radio-group": {
    content: (
      <RadioGroup defaultValue="members" aria-label="Who can view">
        <Choice id="ov-radio-everyone" label="Everyone with the link">
          <RadioGroupItem value="everyone" id="ov-radio-everyone" />
        </Choice>
        <Choice id="ov-radio-members" label="Workspace members">
          <RadioGroupItem value="members" id="ov-radio-members" />
        </Choice>
        <Choice id="ov-radio-me" label="Only me">
          <RadioGroupItem value="me" id="ov-radio-me" />
        </Choice>
        <Choice id="ov-radio-guests" label="Guests">
          <RadioGroupItem value="guests" id="ov-radio-guests" disabled />
        </Choice>
      </RadioGroup>
    ),
  },
  switch: {
    content: (
      <>
        <Choice id="ov-switch-on" label="On">
          <Switch id="ov-switch-on" defaultChecked />
        </Choice>
        <Choice id="ov-switch-off" label="Off">
          <Switch id="ov-switch-off" />
        </Choice>
        <Choice id="ov-switch-small" label="Small">
          <Switch id="ov-switch-small" size="sm" defaultChecked />
        </Choice>
        <Choice id="ov-switch-disabled" label="Disabled">
          <Switch id="ov-switch-disabled" disabled />
        </Choice>
      </>
    ),
  },
  select: {
    content: (
      <>
        <Select defaultValue="th">
          <SelectTrigger aria-label="Language" className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="th">ภาษาไทย</SelectItem>
            <SelectItem value="de">Deutsch</SelectItem>
          </SelectContent>
        </Select>
        {/* The open list, copied from SelectContent (the real one renders in a portal). */}
        <div className="w-48 rounded-xl bg-popover p-1.5 text-sm text-popover-foreground shadow-popover">
          <p className="px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground">
            Language
          </p>
          <div className="flex h-9 items-center rounded-(--radius-option) pr-8.5 pl-2.5">English</div>
          <div className="relative flex h-9 items-center rounded-(--radius-option) bg-info pr-8.5 pl-2.5">
            ภาษาไทย
            <CheckIcon className="absolute right-2 size-4" />
          </div>
          <div className="flex h-9 items-center rounded-(--radius-option) pr-8.5 pl-2.5 opacity-40">
            Deutsch
          </div>
        </div>
      </>
    ),
  },
  label: {
    content: (
      <>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="ov-label-title">Page title</Label>
          <Input id="ov-label-title" placeholder="Untitled" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="ov-label-email">
            Email <span className="text-destructive">*</span>
          </Label>
          <Input id="ov-label-email" type="email" placeholder="name@company.com" />
        </div>
      </>
    ),
  },
}
