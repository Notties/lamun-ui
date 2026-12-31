import { describe, expect, test } from "bun:test"

import { addMonths, dayKey, isBetween, readDate, yearOffset, type Precision } from "@/lib/dates"

const today = new Date(2026, 11, 25)
const read = (text: string, locale = "th-TH", precision?: Precision) => {
  const date = readDate(text, { locale, precision, today })
  return date && dayKey(date)
}

describe("readDate", () => {
  test("reads Thai dates, in either count of years", () => {
    for (const text of [
      "14/2/2533", "14-02-2533", "14.2.2533", "14 2 33", "140233", "14022533", "14/2/1990", "1990-02-14",
      "14 ก.พ. 2533", "14 กพ 33", "14 กุมภาพันธ์ 2533", "14กุมภาพันธ์2533", "๑๔/๒/๒๕๓๓", "14 Feb 1990",
      "วันพุธที่ 14 กุมภาพันธ์ พ.ศ. 2533",
    ]) {
      expect(read(text), text).toBe("1990-02-14")
    }
  })

  test("reads English dates, with the month first where it goes first", () => {
    for (const text of ["2/14/1990", "2/14/90", "Feb 14, 1990", "14 February 1990", "February 14 90", "02141990", "2/14/2533"]) {
      expect(read(text, "en-US"), text).toBe("1990-02-14")
    }
    expect(read("14/2/1990", "en-GB")).toBe("1990-02-14")
  })

  test("takes this year when there's none", () => {
    expect(read("14/2")).toBe("2026-02-14")
    expect(read("1402")).toBe("2026-02-14")
    expect(read("14 ก.พ.")).toBe("2026-02-14")
    expect(read("Feb 14", "en-US")).toBe("2026-02-14")
  })

  test("takes the next or the last year when only that one can be picked", () => {
    const pick = (text: string, min?: Date, max?: Date) => {
      const date = readDate(text, { locale: "th-TH", today, min, max })
      return date && dayKey(date)
    }
    expect(pick("14/2", new Date(2026, 11, 26))).toBe("2027-02-14")
    expect(pick("31/12", new Date(2026, 11, 26))).toBe("2026-12-31")
    expect(pick("31/12", undefined, today)).toBe("2025-12-31")
    // Neither year helps, so it stays in this one and can't be picked.
    expect(pick("14/2", new Date(2030, 0, 1))).toBe("2026-02-14")
    expect(pick("14/2/2569", new Date(2026, 11, 26))).toBe("2026-02-14")
  })

  test("short years are the last such year, or up to 20 years ahead", () => {
    expect(read("1/1/69")).toBe("2026-01-01")
    expect(read("1/1/89")).toBe("2046-01-01")
    expect(read("1/1/90")).toBe("1947-01-01")
    expect(read("1/1/46", "en-US")).toBe("2046-01-01")
    expect(read("1/1/47", "en-US")).toBe("1947-01-01")
  })

  test("reads a month or a year on its own", () => {
    for (const text of ["2/2533", "2/33", "ก.พ. 2533", "กุมภาพันธ์ 33", "1990-02"]) {
      expect(read(text, "th-TH", "month"), text).toBe("1990-02-01")
    }
    for (const text of ["2533", "1990", "33", "พ.ศ. 2533"]) {
      expect(read(text, "th-TH", "year"), text).toBe("1990-01-01")
    }
  })

  test("gives nothing for what isn't a date", () => {
    for (const text of ["", "14", "วันนี้", "14/2/253", "14/2/9999", "1/2/3/4"]) {
      expect(read(text), text).toBeUndefined()
    }
    for (const text of ["30/2/2569", "29/2/2568", "14/13/2569", "0/1/2569"]) {
      expect(read(text), text).toBeNull()
    }
    expect(read("29/2/2567")).toBe("2024-02-29")
  })
})

test("months on or back keep the day, or the last one there is", () => {
  expect(dayKey(addMonths(new Date(2026, 0, 31), 1))).toBe("2026-02-28")
  expect(dayKey(addMonths(new Date(2024, 1, 29), -12))).toBe("2023-02-28")
  expect(dayKey(addMonths(new Date(2026, 11, 14), 1))).toBe("2027-01-14")
})

test("a month or a year counts when any of its days does", () => {
  const [min, max] = [new Date(2026, 1, 14), new Date(2026, 3, 2)]
  expect(isBetween(new Date(2026, 1, 13), "day", min, max)).toBe(false)
  expect(isBetween(new Date(2026, 1, 1), "month", min, max)).toBe(true)
  expect(isBetween(new Date(2026, 3, 30), "month", min, max)).toBe(true)
  expect(isBetween(new Date(2026, 4, 1), "month", min, max)).toBe(false)
  expect(isBetween(new Date(2026, 8, 1), "year", min, max)).toBe(true)
})

test("Thai years count from the Buddha, unless the locale says otherwise", () => {
  expect(yearOffset("th-TH")).toBe(543)
  expect(yearOffset("th-TH-u-ca-gregory")).toBe(0)
  expect(yearOffset("en-US")).toBe(0)
})
