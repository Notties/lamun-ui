"use client"

import * as React from "react"

import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const districts: Record<string, string[]> = {
  กรุงเทพมหานคร: ["ห้วยขวาง", "บางรัก", "จตุจักร"],
  เชียงใหม่: ["เมืองเชียงใหม่", "แม่ริม", "หางดง"],
  ภูเก็ต: ["เมืองภูเก็ต", "กะทู้", "ถลาง"],
}

export default function SelectLinkedDemo() {
  const [province, setProvince] = React.useState("")
  const [district, setDistrict] = React.useState("")

  return (
    <div className="grid w-full max-w-md gap-4 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="select-linked-province">จังหวัด</FieldLabel>
        <Select
          value={province}
          onValueChange={(value) => {
            setProvince(value)
            setDistrict("")
          }}
        >
          <SelectTrigger id="select-linked-province">
            <SelectValue placeholder="เลือกจังหวัด" />
          </SelectTrigger>
          <SelectContent>
            {Object.keys(districts).map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field data-disabled={!province}>
        <FieldLabel htmlFor="select-linked-district">อำเภอ</FieldLabel>
        <Select value={district} onValueChange={setDistrict} disabled={!province}>
          <SelectTrigger id="select-linked-district">
            <SelectValue placeholder={province ? "เลือกอำเภอ" : "เลือกจังหวัดก่อน"} />
          </SelectTrigger>
          <SelectContent>
            {(districts[province] ?? []).map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </div>
  )
}
