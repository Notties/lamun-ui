import { ToggleGroup, ToggleGroupItem } from "@/components/arc/toggle-group/toggle-group"

export default function ToggleGroupTextDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ToggleGroup label="Size" defaultValue="m">
        <ToggleGroupItem value="s">S</ToggleGroupItem>
        <ToggleGroupItem value="m">M</ToggleGroupItem>
        <ToggleGroupItem value="l">L</ToggleGroupItem>
        <ToggleGroupItem value="xl" disabled>
          XL
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup label="View" size="sm" defaultValue="list">
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="board">Board</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup label="Locked" size="sm" disabled defaultValue="on">
        <ToggleGroupItem value="on">On</ToggleGroupItem>
        <ToggleGroupItem value="off">Off</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
