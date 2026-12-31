"use client"

import { cn } from "cn"

import { SortableDataTable } from "@/components/arc/sortable-data-table/sortable-data-table"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const stock = [
  { id: "s1", name: "กระดาษ A4", left: 82, color: "bg-tag-blue" },
  { id: "s2", name: "ปากกาเจล", left: 34, color: "bg-tag-orange" },
  { id: "s3", name: "แฟ้มห่วง", left: 9, color: "bg-tag-red" },
]

export default function SortableDataTableRichDemo() {
  return (
    <div className="w-full">
      <SortableDataTable
        caption="ของในคลัง"
        rows={stock}
        rowKey="id"
        defaultSort={{ key: "left", direction: "asc" }}
        columns={[
          {
            key: "name",
            label: "สินค้า",
            render: (value, row) => (
              <span className="flex items-center gap-3">
                <span className={cn("size-7 shrink-0 rounded-sm", row.color)} />
                {String(value)}
              </span>
            ),
          },
          {
            key: "left",
            label: "เหลือ",
            width: "40%",
            render: (value) => (
              <span className="flex items-center gap-3 tabular-nums">
                <span className="h-1.5 min-w-10 flex-1 overflow-hidden rounded-full bg-muted">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      Number(value) < 10 ? "bg-destructive" : "bg-primary"
                    )}
                    style={{ width: `${value}%` }}
                  />
                </span>
                <span className="w-8 text-right">{String(value)}%</span>
              </span>
            ),
          },
          {
            key: "id",
            label: "",
            sortable: false,
            width: 96,
            render: (_, row) => (
              <Button
                size="sm"
                variant="outline"
                onClick={() => toast.success(`สั่ง${row.name}เพิ่มแล้ว`)}
              >
                สั่งเพิ่ม
              </Button>
            ),
          },
        ]}
      />
    </div>
  )
}
