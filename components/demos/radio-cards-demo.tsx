import { RadioCards } from "@/components/arc/radio-cards/radio-cards"

export default function RadioCardsDemo() {
  return (
    <div className="w-full max-w-md">
      <RadioCards
        aria-label="Shipping speed"
        name="shipping"
        layout="list"
        defaultValue="standard"
        options={[
          {
            value: "standard",
            label: "Standard",
            description: "4 to 6 business days",
            meta: "Free",
          },
          {
            value: "express",
            label: "Express",
            description: "2 business days",
            meta: "฿120",
          },
          {
            value: "overnight",
            label: "Overnight",
            meta: "฿290",
            disabled: true,
            disabledReason: "Not available for this address",
          },
        ]}
      />
    </div>
  )
}
