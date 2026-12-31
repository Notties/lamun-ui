import { ArrowRightUpIcon, CopyIcon, TrashBinTrashIcon } from "@solar-icons/react/linear"

import { FloatingButtonGroup } from "@/components/arc/floating-button-group/floating-button-group"

export default function FloatingButtonGroupSmallDemo() {
  return (
    <FloatingButtonGroup
      label="Selection"
      variant="floating"
      size="sm"
      items={[
        { id: "copy", label: "Copy", icon: <CopyIcon /> },
        { id: "move", label: "Move", icon: <ArrowRightUpIcon /> },
        { type: "separator" },
        { id: "delete", label: "Delete", icon: <TrashBinTrashIcon />, iconOnly: true },
      ]}
    />
  )
}
