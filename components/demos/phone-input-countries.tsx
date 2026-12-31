import { PhoneInput } from "@/components/arc/phone-input/phone-input"

export default function PhoneInputCountriesDemo() {
  return (
    <div className="w-full max-w-xs">
      <PhoneInput
        label="เบอร์ผู้รับ"
        defaultCountry="TH"
        countries={["TH", "SG", "VN", "ID", "PH", "JP"]}
        preferredCountries={["TH"]}
        description="ส่งได้ 6 ประเทศ"
      />
    </div>
  )
}
