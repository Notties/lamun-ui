import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function LabelFieldsDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="label-name">Workspace name</Label>
        <Input id="label-name" defaultValue="Acme" />
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="label-public">Public</Label>
        <Switch id="label-public" />
      </div>
    </div>
  )
}
