import {
  DownloadMinimalisticIcon,
  FileTextIcon,
  PrinterIcon,
  TableIcon,
} from "@solar-icons/react/linear"

import { SplitButton } from "@/components/arc/split-button/split-button"

export default function SplitButtonSecondaryDemo() {
  return (
    <SplitButton
      label="Export"
      variant="secondary"
      icon={<DownloadMinimalisticIcon className="size-4" />}
      actions={[
        { label: "Export as PDF", icon: <FileTextIcon className="size-4" /> },
        { label: "Export as CSV", icon: <TableIcon className="size-4" /> },
        { label: "Print", icon: <PrinterIcon className="size-4" />, disabled: true },
      ]}
    />
  )
}
