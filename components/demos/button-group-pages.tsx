"use client"

import * as React from "react"
import { AltArrowLeftIcon, AltArrowRightIcon } from "@solar-icons/react/linear"

import { ButtonGroup } from "@/components/arc/button-group/button-group"

export default function ButtonGroupPagesDemo() {
  const [page, setPage] = React.useState(3)

  return (
    <ButtonGroup
      label="Pages of the invoice"
      items={[
        {
          id: "back",
          label: "Previous page",
          icon: <AltArrowLeftIcon />,
          iconOnly: true,
          disabled: page === 1,
          onSelect: () => setPage(page - 1),
        },
        {
          id: "page",
          label: `Page ${page} of 12`,
          content: <span className="px-1 tabular-nums">{page} / 12</span>,
        },
        {
          id: "next",
          label: "Next page",
          icon: <AltArrowRightIcon />,
          iconOnly: true,
          disabled: page === 12,
          onSelect: () => setPage(page + 1),
        },
      ]}
    />
  )
}
