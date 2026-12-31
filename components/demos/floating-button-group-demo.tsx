"use client"

import * as React from "react"
import {
  ChatRoundIcon,
  LinkIcon,
  PlayIcon,
  UndoLeftRoundIcon,
  UndoRightRoundIcon,
} from "@solar-icons/react/linear"

import { FloatingButtonGroup } from "@/components/arc/floating-button-group/floating-button-group"

export default function FloatingButtonGroupDemo() {
  const [presenting, setPresenting] = React.useState(false)

  return (
    <FloatingButtonGroup
      label="Board actions"
      items={[
        { id: "undo", label: "Undo", icon: <UndoLeftRoundIcon />, iconOnly: true, shortcut: "⌘Z" },
        { id: "redo", label: "Redo", icon: <UndoRightRoundIcon />, iconOnly: true, disabled: true },
        { type: "separator" },
        { id: "comment", label: "Comment", icon: <ChatRoundIcon />, iconOnly: true, shortcut: "C" },
        { id: "share", label: "Share", icon: <LinkIcon />, iconOnly: true },
        { type: "separator" },
        {
          id: "present",
          label: presenting ? "Stop" : "Present",
          reserveLabels: ["Present", "Stop"],
          icon: <PlayIcon />,
          pressed: presenting,
          onSelect: () => setPresenting((value) => !value),
        },
      ]}
    />
  )
}
