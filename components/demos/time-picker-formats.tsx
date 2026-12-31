import { TimePicker } from "@/components/arc/time-picker/time-picker"

export default function TimePickerFormatsDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <TimePicker
        label="เวลาเข้างาน"
        format="24h"
        defaultValue="08:30"
        description="ตามเวลาในไทย"
      />
      <TimePicker label="Closing time" defaultValue="18:00" disabled />
    </div>
  )
}
