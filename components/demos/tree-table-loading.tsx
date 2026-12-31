"use client"

import {
  TreeTable,
  type TreeTableColumn,
  type TreeTableRow,
} from "@/components/arc/tree-table/tree-table"

type Folder = { name: string; files: number }
const columns: TreeTableColumn<Folder>[] = [
  { id: "name", header: "Name", cell: (folder) => folder.name },
  {
    id: "files",
    header: "Files",
    cell: (folder) => folder.files,
    align: "end",
    width: "96px",
  },
]

export default function TreeTableLoadingDemo() {
  return (
    <div className="w-full">
      <TreeTable
        label="Archive"
        columns={columns}
        rowLabel={(folder) => folder.name}
        rows={[
          { id: "2025", data: { name: "2025", files: 2 }, hasChildren: true },
          { id: "2026", data: { name: "2026", files: 2 }, hasChildren: true },
        ]}
        loadChildren={(row) =>
          new Promise<TreeTableRow<Folder>[]>((resolve) =>
            setTimeout(
              () =>
                resolve(
                  ["Contracts", "Invoices"].map((name) => ({
                    id: `${row.id}-${name}`,
                    data: { name, files: 1 },
                  }))
                ),
              900
            )
          )
        }
      />
    </div>
  )
}
