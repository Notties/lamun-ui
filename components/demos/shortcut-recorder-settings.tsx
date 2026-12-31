"use client"

import * as React from "react"

import { ShortcutRecorder } from "@/components/arc/shortcut-recorder/shortcut-recorder"

const names: Record<string, string> = {
  search: "Search",
  order: "New order",
  print: "Print the bill",
}

export default function ShortcutRecorderSettingsDemo() {
  const [keys, setKeys] = React.useState<Record<string, string | null>>({
    search: "mod+k",
    order: "alt+n",
    print: null,
  })

  return (
    <ul className="w-full max-w-md divide-y divide-border">
      {Object.entries(names).map(([id, name]) => (
        <li key={id} className="flex flex-wrap items-center justify-between gap-3 py-3">
          <span className="text-sm font-medium">{name}</span>
          <div className="w-56">
            <ShortcutRecorder
              hideLabel
              label={name}
              placeholder="Not set"
              warnReserved={false}
              value={keys[id]}
              bindings={Object.entries(keys).flatMap(([other, shortcut]) =>
                other !== id && shortcut ? [{ shortcut, label: names[other] }] : []
              )}
              onValueChange={(shortcut, { replaced }) =>
                setKeys((all) => ({
                  ...Object.fromEntries(
                    Object.entries(all).map(([other, value]) => [
                      other,
                      replaced && names[other] === replaced.label ? null : value,
                    ])
                  ),
                  [id]: shortcut,
                }))
              }
            />
          </div>
        </li>
      ))}
    </ul>
  )
}
