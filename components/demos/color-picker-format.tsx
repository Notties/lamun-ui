import { ColorPicker } from "@/components/arc/color-picker/color-picker"

export default function ColorPickerFormatDemo() {
  return (
    <ColorPicker
      label="Text color"
      defaultValue="#F5D90A"
      defaultFormat="oklch"
      background="#171717"
    />
  )
}
