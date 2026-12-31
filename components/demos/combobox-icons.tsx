import { UserIcon, UsersGroupRoundedIcon } from "@solar-icons/react/linear"

import { Combobox } from "@/components/arc/combobox/combobox"

export default function ComboboxIconsDemo() {
  return (
    <div className="w-full max-w-xs">
      <Combobox
        label="Assign to"
        description="Only people with access show up."
        options={[
          { value: "maya", label: "Maya Chen", icon: <UserIcon className="size-4" /> },
          { value: "leo", label: "Leo Park", icon: <UserIcon className="size-4" /> },
          {
            value: "design",
            label: "Design team",
            icon: <UsersGroupRoundedIcon className="size-4" />,
          },
          {
            value: "sara",
            label: "Sara Ruiz",
            icon: <UserIcon className="size-4" />,
            disabled: true,
          },
        ]}
        emptyMessage="Nobody by that name"
      />
    </div>
  )
}
