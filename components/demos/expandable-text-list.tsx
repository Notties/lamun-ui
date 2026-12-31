import { ExpandableText } from "@/components/arc/expandable-text/expandable-text"

export default function ExpandableTextListDemo() {
  return (
    <div className="w-full max-w-md text-sm">
      <ExpandableText lines={4} moreLabel="See all terms">
        <div className="space-y-2">
          <p className="font-medium">Returns</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Bring it back within 14 days, with the bill.</li>
            <li>Opened paper can be swapped, not refunded.</li>
            <li>Special orders can&apos;t be returned.</li>
            <li>Money goes back the way it came, in 3 to 5 days.</li>
          </ul>
          <p>
            Not sure?{" "}
            <a
              href="#expandable-text"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Ask us first
            </a>
            .
          </p>
        </div>
      </ExpandableText>
    </div>
  )
}
