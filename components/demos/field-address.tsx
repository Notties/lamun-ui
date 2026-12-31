import { Field, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldAddressDemo() {
  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend>ที่อยู่จัดส่ง</FieldLegend>
      <Field>
        <FieldLabel htmlFor="field-address-line">บ้านเลขที่ หมู่บ้าน ถนน</FieldLabel>
        <Input
          id="field-address-line"
          autoComplete="street-address"
          defaultValue="99/1 ถนนพระราม 9"
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field>
          <FieldLabel htmlFor="field-address-subdistrict">แขวง/ตำบล</FieldLabel>
          <Input id="field-address-subdistrict" defaultValue="ห้วยขวาง" />
        </Field>
        <Field>
          <FieldLabel htmlFor="field-address-district">เขต/อำเภอ</FieldLabel>
          <Input id="field-address-district" defaultValue="ห้วยขวาง" />
        </Field>
        <Field>
          <FieldLabel htmlFor="field-address-province">จังหวัด</FieldLabel>
          <Input id="field-address-province" defaultValue="กรุงเทพมหานคร" />
        </Field>
        <Field>
          <FieldLabel htmlFor="field-address-postcode">รหัสไปรษณีย์</FieldLabel>
          <Input
            id="field-address-postcode"
            inputMode="numeric"
            autoComplete="postal-code"
            defaultValue="10310"
          />
        </Field>
      </div>
    </FieldSet>
  )
}
