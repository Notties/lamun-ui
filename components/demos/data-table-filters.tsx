"use client"

import * as React from "react"
import { CheckCircleIcon, MagnifierIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DataTable,
  DataTableFooter,
  type DataTableColumn,
  type DataTableSort,
} from "@/components/ui/data-table"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { FilterMenu, FilterToggle } from "@/components/ui/filter-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

type Task = { name: string; status: "To do" | "Doing" | "Done"; mine?: boolean; days: number }

const tasks: Task[] = [
  { name: "Count the back shelves", status: "To do", mine: true, days: 2 },
  { name: "Reprint price labels", status: "Doing", days: 1 },
  { name: "Call about the broken scale", status: "To do", days: 4 },
  { name: "Close out September", status: "Done", mine: true, days: 9 },
]
const looks = { "To do": "secondary", Doing: "info", Done: "success" } as const
const statuses = Object.keys(looks) as Task["status"][]

const columns: DataTableColumn<Task>[] = [
  { id: "name", header: "Task", cell: ({ name }) => name, sort: ({ name }) => name, className: "whitespace-normal" },
  {
    id: "status",
    header: "Status",
    cell: ({ status }) => <Badge variant={looks[status]}>{status}</Badge>,
    sort: ({ status }) => statuses.indexOf(status),
  },
  { id: "days", header: "Due in", cell: ({ days }) => `${days} ${days === 1 ? "day" : "days"}`, sort: ({ days }) => days, align: "end" },
]

export default function DataTableFiltersDemo() {
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState<Task["status"][]>([])
  const [mine, setMine] = React.useState(false)
  const [sort, setSort] = React.useState<DataTableSort>({ column: "days", descending: false })
  const found = tasks.filter((task) => task.name.toLowerCase().includes(query.trim().toLowerCase()) && (!mine || task.mine))
  const rows = found.filter((task) => status.length === 0 || status.includes(task.status))

  return (
    <div className="w-full">
      <div className="mb-2 flex flex-wrap items-center gap-2 px-3">
        <InputGroup className="h-8 w-44 pointer-coarse:h-10">
          <InputGroupAddon>
            <MagnifierIcon />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search tasks"
            placeholder="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>
        <FilterMenu
          label="Status"
          icon={<CheckCircleIcon />}
          value={status}
          onValueChange={setStatus}
          options={statuses.map((value) => ({
            value,
            label: value,
            count: found.filter((task) => task.status === value).length,
          }))}
        />
        <FilterToggle pressed={mine} onPressedChange={setMine}>
          Mine
        </FilterToggle>
      </div>
      <DataTable
        label="Tasks"
        columns={columns}
        rows={rows}
        rowKey={({ name }) => name}
        sort={sort}
        onSortChange={setSort}
        empty={
          <Empty className="p-0">
            <EmptyHeader>
              <EmptyTitle>No task matches</EmptyTitle>
              <EmptyDescription>Try another word, or take the filters off.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setQuery("")
                  setStatus([])
                  setMine(false)
                }}
              >
                Show all tasks
              </Button>
            </EmptyContent>
          </Empty>
        }
      />
      <DataTableFooter className="px-3">
        <span>
          {rows.length} of {tasks.length} tasks
        </span>
      </DataTableFooter>
    </div>
  )
}
