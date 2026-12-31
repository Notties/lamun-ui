import { SplitButton } from "@/components/arc/split-button/split-button"

export default function SplitButtonDisabledDemo() {
  return (
    <SplitButton
      label="Merge pull request"
      disabled
      actions={[{ label: "Squash and merge" }]}
    />
  )
}
