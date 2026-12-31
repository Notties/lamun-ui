import { DateRangePicker } from "@/components/arc/date-range-picker/date-range-picker"

export default function DateRangePickerLimitsDemo() {
  return (
    <div className="w-full max-w-xs">
      <DateRangePicker
        label="Stay"
        months={1}
        presets={[]}
        placeholder="Nov 5 to Nov 25"
        minDate={new Date(2026, 10, 5)}
        maxDate={new Date(2026, 10, 25)}
        defaultValue={{ start: new Date(2026, 10, 9), end: new Date(2026, 10, 12) }}
      />
    </div>
  )
}
