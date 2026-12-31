import { BillIcon, DocumentTextIcon } from "@solar-icons/react/linear"

import { ButtonGroup } from "@/components/arc/button-group/button-group"

export default function ButtonGroupLinksDemo() {
  return (
    <ButtonGroup
      label="Documents"
      size="sm"
      items={[
        { id: "quote", label: "Quote", icon: <DocumentTextIcon />, href: "#quote" },
        { id: "invoice", label: "Invoice", icon: <BillIcon />, href: "#invoice" },
      ]}
      menu={{
        label: "More documents",
        items: [
          { id: "receipt", label: "Receipt", href: "#receipt" },
          { id: "delivery", label: "Delivery note", href: "#delivery", disabled: true },
        ],
      }}
    />
  )
}
