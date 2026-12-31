import { PhoneInput } from "@/components/arc/phone-input/phone-input"

export default function PhoneInputStatesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <PhoneInput
        label="Mobile"
        defaultCountry="TH"
        defaultValue="+66812"
        error="This number is too short."
      />
      <PhoneInput
        label="Office"
        defaultCountry="TH"
        defaultValue="+66812345678"
        disabled
      />
    </div>
  )
}
