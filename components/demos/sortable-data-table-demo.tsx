import { SortableDataTable } from "@/components/arc/sortable-data-table/sortable-data-table"

const projects = [
  { id: "p1", name: "Harbour", owner: "Maya", budget: 42000 },
  { id: "p2", name: "Atlas", owner: "Leo", budget: 18500 },
  { id: "p3", name: "คลังกลาง", owner: "สมชาย", budget: 63000 },
  { id: "p4", name: "Northwind", owner: "Sara", budget: 27800 },
]

export default function SortableDataTableDemo() {
  return (
    <div className="w-full">
      <SortableDataTable
        rows={projects}
        rowKey="id"
        caption="Projects"
        columns={[
          { key: "name", label: "Name" },
          { key: "owner", label: "Owner" },
          { key: "budget", label: "Budget" },
        ]}
        defaultSort={{ key: "name", direction: "asc" }}
        selectable
        itemName={{ one: "project", other: "projects" }}
      />
    </div>
  )
}
