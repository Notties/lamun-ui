import { ExpandableText } from "@/components/arc/expandable-text/expandable-text"

export default function ExpandableTextDemo() {
  return (
    <div className="w-full max-w-md text-sm">
      <ExpandableText lines={2}>
        <p>
          We stayed four nights in the loft. The room was quiet, the kitchen had
          everything we needed, and breakfast came up at eight on the dot. The
          harbour is a two minute walk, and the ferry to the islands leaves from the
          same pier. We would book the same room again without thinking twice.
        </p>
      </ExpandableText>
    </div>
  )
}
