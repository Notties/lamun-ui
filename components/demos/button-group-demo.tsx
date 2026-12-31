"use client"

import * as React from "react"
import {
  ArchiveIcon,
  CheckIcon,
  CopyIcon,
  LinkIcon,
  PinIcon,
  TrashBinTrashIcon,
} from "@solar-icons/react/linear"

import { ButtonGroup } from "@/components/arc/button-group/button-group"

export default function ButtonGroupDemo() {
  const [shared, setShared] = React.useState(false)

  return (
    <ButtonGroup
      label="Document actions"
      items={[
        {
          id: "share",
          label: shared ? "Shared" : "Share",
          reserve: ["Share", "Shared"],
          icon: shared ? <CheckIcon /> : <LinkIcon />,
          onSelect: () => setShared((value) => !value),
        },
        { id: "duplicate", label: "Duplicate", icon: <CopyIcon /> },
        { id: "archive", label: "Archive", icon: <ArchiveIcon /> },
      ]}
      menu={{
        label: "More actions",
        items: [
          { id: "pin", label: "Pin to sidebar", icon: <PinIcon /> },
          { id: "delete", label: "Delete", icon: <TrashBinTrashIcon />, destructive: true },
        ],
      }}
    />
  )
}
