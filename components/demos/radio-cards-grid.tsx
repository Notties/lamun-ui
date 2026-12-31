import { BuildingsIcon, UserIcon, UsersGroupRoundedIcon } from "@solar-icons/react/linear"

import { RadioCards } from "@/components/arc/radio-cards/radio-cards"

export default function RadioCardsGridDemo() {
  return (
    <div className="w-full max-w-lg">
      <RadioCards
        aria-label="Workspace type"
        name="workspace-type"
        defaultValue="team"
        minColumnWidth={140}
        options={[
          {
            value: "solo",
            label: "Just me",
            icon: <UserIcon className="size-5" />,
            description: "Notes and tasks",
          },
          {
            value: "team",
            label: "A team",
            icon: <UsersGroupRoundedIcon className="size-5" />,
            description: "Shared pages",
          },
          {
            value: "company",
            label: "A company",
            icon: <BuildingsIcon className="size-5" />,
            description: "Roles and SSO",
          },
        ]}
      />
    </div>
  )
}
