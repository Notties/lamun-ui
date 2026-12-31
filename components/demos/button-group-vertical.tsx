import { AddIcon, MinusIcon } from "@solar-icons/react/linear"

import { ButtonGroup } from "@/components/arc/button-group/button-group"

export default function ButtonGroupVerticalDemo() {
  return (
    <ButtonGroup
      label="Zoom"
      orientation="vertical"
      items={[
        { id: "in", label: "Zoom in", icon: <AddIcon />, iconOnly: true },
        { id: "out", label: "Zoom out", icon: <MinusIcon />, iconOnly: true },
      ]}
    />
  )
}
