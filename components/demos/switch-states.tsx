import { Switch } from "@/components/ui/switch"

export default function SwitchStatesDemo() {
  return (
    <div className="grid grid-cols-4 items-center gap-6">
      <Switch aria-label="Off" />
      <Switch aria-label="On" defaultChecked />
      <Switch aria-label="Off, disabled" disabled />
      <Switch aria-label="On, disabled" disabled defaultChecked />
      <Switch size="sm" aria-label="Small, off" />
      <Switch size="sm" aria-label="Small, on" defaultChecked />
      <Switch size="sm" aria-label="Small, off, disabled" disabled />
      <Switch size="sm" aria-label="Small, on, disabled" disabled defaultChecked />
    </div>
  )
}
