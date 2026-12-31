import {
  DownloadMinimalisticIcon,
  PrinterIcon,
  ShareIcon,
} from "@solar-icons/react/linear"

import { ButtonGroup } from "@/components/arc/button-group/button-group"

const items = [
  { id: "print", label: "Print", icon: <PrinterIcon /> },
  { id: "download", label: "Download", icon: <DownloadMinimalisticIcon /> },
  { id: "share", label: "Share", icon: <ShareIcon /> },
]

export default function ButtonGroupNarrowDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex w-full justify-center">
        <ButtonGroup label="Wide" items={items} />
      </div>
      <div className="flex w-40 justify-center">
        <ButtonGroup label="Narrow" items={items} />
      </div>
    </div>
  )
}
