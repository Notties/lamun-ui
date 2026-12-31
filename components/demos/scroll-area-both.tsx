import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const hours = ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"]

export default function ScrollAreaBothDemo() {
  return (
    <ScrollArea className="h-52 w-full max-w-sm rounded-lg bg-card ring-1 ring-border">
      <table className="w-[40rem] text-sm">
        <thead>
          <tr>
            {["", ...days].map((day) => (
              <th key={day} className="border-b px-3 py-2 text-left font-medium">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hours.map((hour, row) => (
            <tr key={hour}>
              <th className="px-3 py-3 text-left font-normal text-muted-foreground tabular-nums">
                {hour}
              </th>
              {days.map((day, column) => (
                <td key={day} className="p-1">
                  {(row + column) % 3 === 0 && (
                    <span className="block rounded-md bg-info px-2 py-1.5 text-xs text-info-foreground">
                      Shift {row + 1}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
