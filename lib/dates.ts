// Dates for people to pick and to type: days, months and years without a time.

/** How exact a date is: December 14, December, or only the year. */
export type Precision = "day" | "month" | "year"

/** "2026-12-14", in the person's own time zone. */
export function dayKey(date: Date) {
  const two = (number: number) => String(number).padStart(2, "0")
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}

export const daysIn = (year: number, month: number) => new Date(year, month + 1, 0).getDate()

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

/** Whole months on or back. January 31 and one month is February 28. */
export function addMonths(date: Date, months: number) {
  const first = new Date(date.getFullYear(), date.getMonth() + months, 1)
  const day = Math.min(date.getDate(), daysIn(first.getFullYear(), first.getMonth()))
  return new Date(first.getFullYear(), first.getMonth(), day)
}

/** The first and the last day of the day, month or year a date is in. */
export function spanOf(date: Date, precision: Precision): [first: Date, last: Date] {
  const [year, month, day] = [date.getFullYear(), date.getMonth(), date.getDate()]
  if (precision === "year") return [new Date(year, 0, 1), new Date(year, 11, 31)]
  if (precision === "month") return [new Date(year, month, 1), new Date(year, month + 1, 0)]
  return [new Date(year, month, day), new Date(year, month, day)]
}

/** Whether any of the day, month or year a date is in falls between two dates, both included. */
export function isBetween(date: Date, precision: Precision, min?: Date, max?: Date) {
  const [first, last] = spanOf(date, precision)
  return (!min || dayKey(last) >= dayKey(min)) && (!max || dayKey(first) <= dayKey(max))
}

/** What to add to a year to write it: 543 where years count from the Buddha, as in Thailand. */
export const yearOffset = (locale: string) =>
  new Intl.DateTimeFormat(locale).resolvedOptions().calendar === "buddhist" ? 543 : 0

/** Day, month and year in the order a language writes them in numbers. */
function orderIn(locale: string) {
  const parts = new Intl.DateTimeFormat(locale, { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(0)
  return parts.map(({ type }) => type).filter((type): type is Precision => ["day", "month", "year"].includes(type))
}

// "ธ.ค." and "Dec." are looked up without their dots.
const plain = (text: string) => text.toLowerCase().replace(/(?<=[\p{L}\p{M}])\./gu, "")

/** The names of the months, long and short, in a language and in English. The longest come first. */
function monthNames(locale: string) {
  return [locale, "en"]
    .flatMap((language) =>
      (["long", "short"] as const).flatMap((month) => {
        const format = new Intl.DateTimeFormat(language, { month })
        return Array.from({ length: 12 }, (_, index) => ({ name: plain(format.format(new Date(2024, index, 1))), index }))
      })
    )
    .toSorted((a, b) => b.name.length - a.name.length)
}

/**
 * Reads a date the way people type one: "14/2/2533", "14 ก.พ. 33", "140233",
 * "Feb 14, 1990", "1990-02-14". Without a year it's this year, or the next or
 * the last one where only that has the day between `min` and `max`. Numbers go
 * in the order of the language, and a year may be of either count: 2533 is 1990.
 * A day that doesn't exist, such as February 30, gives null, and what isn't a
 * date gives undefined.
 */
export function readDate(
  text: string,
  { locale, precision = "day", today, min, max }: { locale: string; precision?: Precision; today: Date; min?: Date; max?: Date }
): Date | null | undefined {
  const typed = plain(text.replace(/[๐-๙]/g, (digit) => String(digit.charCodeAt(0) - 0x0e50)))
  const named = monthNames(locale).find(({ name }) => typed.includes(name))
  // A name can have a number in it, as in Japanese.
  let numbers: string[] = (named ? typed.replace(named.name, " ") : typed).match(/\d+/g) ?? []
  let order = orderIn(locale).filter((part) => !(part === "month" && named))
  if (precision !== "day") order = order.filter((part) => part !== "day")
  if (precision === "year") order = ["year"]

  // "14022533", without anything in between.
  if (!named && numbers.length === 1 && precision === "day" && [4, 6, 8].includes(numbers[0].length)) {
    const run = numbers[0]
    let from = 0
    numbers = order
      .map((part) => run.slice(from, (from += part === "year" ? run.length - 4 : 2)))
      .filter((part) => part !== "")
  }

  const first = numbers[0] ?? ""
  if (first.length > 2) order = (["year", "month", "day"] as const).filter((part) => order.includes(part))
  else if (numbers.length < order.length && precision === "day") order = order.filter((part) => part !== "year")
  if (numbers.length !== order.length) return undefined

  const part = (name: Precision) => (order.includes(name) ? numbers[order.indexOf(name)] : undefined)
  const written = part("year")
  const month = precision === "year" ? 0 : (named?.index ?? Number(part("month")) - 1)
  const day = precision === "day" ? Number(part("day")) : 1
  const inYear = (year: number) =>
    month >= 0 && month < 12 && day >= 1 && day <= daysIn(year, month) ? new Date(year, month, day) : null

  if (written === undefined) {
    const now = today.getFullYear()
    const near = [now, now + 1, now - 1].map(inYear)
    return near.find((date) => date && isBetween(date, precision, min, max)) ?? near[0]
  }
  const year = readYear(written, yearOffset(locale), today)
  return year === undefined ? undefined : inYear(year)
}

function readYear(written: string, offset: number, today: Date) {
  let year = Number(written)
  if (written.length <= 2) {
    // "33" is the last such year, or one up to 20 years ahead.
    const now = today.getFullYear() + offset
    year += now - (now % 100)
    if (year > now + 20) year -= 100
    year -= offset
  } else if (year >= 2400) year -= 543
  return year >= 1800 && year <= 2200 ? year : undefined
}
