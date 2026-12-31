import { SortableDataTable } from "@/components/arc/sortable-data-table/sortable-data-table"

export default function SortableDataTableEmptyDemo() {
  return (
    <div className="w-full">
      <SortableDataTable<{ id: string; name: string; owner: string }>
        caption="Archived projects"
        rows={[]}
        rowKey="id"
        emptyMessage="Nothing archived yet"
        columns={[
          { key: "name", label: "Name" },
          { key: "owner", label: "Owner" },
        ]}
      />
    </div>
  )
}
