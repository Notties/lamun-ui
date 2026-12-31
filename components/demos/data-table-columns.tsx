"use client"

import * as React from "react"
import {
  BuildingsIcon,
  CalendarIcon,
  LetterIcon,
  PhoneIcon,
} from "@solar-icons/react/linear"

import { DataTable, DataTableColumns, type DataTableColumn } from "@/components/ui/data-table"

type Contact = { name: string; company: string; email: string; phone: string; since: string }

const contacts: Contact[] = [
  { name: "Maya Chen", company: "Northwind", email: "maya@example.com", phone: "02 555 0142", since: "2023" },
  { name: "Leo Park", company: "Sunrise Cafe", email: "leo@example.com", phone: "02 555 0171", since: "2025" },
  { name: "Sara Ruiz", company: "River Books", email: "sara@example.com", phone: "02 555 0109", since: "2024" },
]

const columns: DataTableColumn<Contact>[] = [
  // `fixed`: a table without names is no use, so it can't be switched off.
  { id: "name", header: "Name", cell: ({ name }) => name, fixed: true },
  { id: "company", header: "Company", icon: <BuildingsIcon />, cell: ({ company }) => company },
  { id: "email", header: "Email", icon: <LetterIcon />, cell: ({ email }) => email },
  { id: "phone", header: "Phone", icon: <PhoneIcon />, cell: ({ phone }) => phone, className: "tabular-nums" },
  { id: "since", header: "Since", icon: <CalendarIcon />, cell: ({ since }) => since, className: "tabular-nums" },
]
const start = ["phone"]

export default function DataTableColumnsDemo() {
  const [hidden, setHidden] = React.useState(start)

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between pr-1 pl-3">
        <p className="text-sm font-medium">Contacts</p>
        <DataTableColumns columns={columns} hidden={hidden} onHiddenChange={setHidden} reset={start} />
      </div>
      <DataTable label="Contacts" columns={columns} hidden={hidden} rows={contacts} rowKey={({ name }) => name} />
    </div>
  )
}
