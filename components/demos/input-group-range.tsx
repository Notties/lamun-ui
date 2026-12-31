import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"

export default function InputGroupRangeDemo() {
  return (
    <InputGroup className="max-w-64">
      <InputGroupAddon>
        <InputGroupText>฿</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        inputMode="numeric"
        placeholder="Min"
        defaultValue="500"
        aria-label="Lowest price"
      />
      <InputGroupText className="order-none text-muted-foreground">to</InputGroupText>
      <InputGroupInput
        inputMode="numeric"
        placeholder="Max"
        defaultValue="2500"
        aria-label="Highest price"
      />
    </InputGroup>
  )
}
