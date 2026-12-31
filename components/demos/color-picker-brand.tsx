import { ColorPicker } from "@/components/arc/color-picker/color-picker"

export default function ColorPickerBrandDemo() {
  return (
    <ColorPicker
      label="Label color"
      defaultValue="#0F7B6C"
      maxSwatches={5}
      defaultSwatches={[
        { id: "teal", color: "#0F7B6C" },
        { id: "navy", color: "#1B2A49" },
        { id: "sand", color: "#E3C9A0" },
      ]}
    />
  )
}
