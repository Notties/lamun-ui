"use client"

import * as React from "react"

import { SortableDataTable } from "@/components/arc/sortable-data-table/sortable-data-table"
import { Button } from "@/components/ui/button"

const people = [
  { id: "u1", name: "Maya Chen", role: "Admin" },
  { id: "u2", name: "Leo Park", role: "Editor" },
  { id: "u3", name: "สมชาย ใจดี", role: "Editor" },
  { id: "u4", name: "Sara Ruiz", role: "Viewer" },
]

export default function SortableDataTableBulkDemo() {
  const [rows, setRows] = React.useState(people)
  const [picked, setPicked] = React.useState(["u2", "u3"])

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex min-h-9 flex-wrap items-center gap-2">
        <p className="mr-auto text-sm text-muted-foreground" role="status">
          {picked.length === 0
            ? "Pick people to change them together"
            : `${picked.length} picked`}
        </p>
        {picked.length > 0 && (
          <>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                setRows(
                  rows.map((row) =>
                    picked.includes(row.id) ? { ...row, role: "Admin" } : row
                  )
                )
              }
            >
              Make admin
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => {
                setRows(rows.filter((row) => !picked.includes(row.id)))
                setPicked([])
              }}
            >
              Remove
            </Button>
          </>
        )}
      </div>
      <SortableDataTable
        caption="Members"
        rows={rows}
        rowKey="id"
        selectable
        selectedKeys={picked}
        onSelectionChange={setPicked}
        itemName={{ one: "person", other: "people" }}
        emptyMessage="Nobody left"
        columns={[
          { key: "name", label: "Name" },
          { key: "role", label: "Role" },
        ]}
      />
    </div>
  )
}
