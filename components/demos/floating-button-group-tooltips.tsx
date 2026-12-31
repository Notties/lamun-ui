import {
  CropIcon,
  DownloadMinimalisticIcon,
  RestartIcon,
  TrashBinTrashIcon,
} from "@solar-icons/react/linear"

import { FloatingButtonGroup } from "@/components/arc/floating-button-group/floating-button-group"

export default function FloatingButtonGroupTooltipsDemo() {
  return (
    <FloatingButtonGroup
      label="Photo"
      iconOnly
      tooltipSide="bottom"
      items={[
        { id: "rotate", label: "Turn", icon: <RestartIcon />, shortcut: "R" },
        { id: "crop", label: "Crop", icon: <CropIcon />, shortcut: "C" },
        { id: "download", label: "Download", icon: <DownloadMinimalisticIcon /> },
        { type: "separator" },
        { id: "delete", label: "Delete", icon: <TrashBinTrashIcon /> },
      ]}
    />
  )
}
