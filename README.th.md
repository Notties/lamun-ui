<div align="center">

<img src="docs/images/banner.webp" alt="Lamun UI: design system หน้าตาละมุน ใช้ได้ทั้งไทยและอังกฤษ" width="100%">

<br>

<p>
  <a href="LICENSE"><img alt="license MIT" src="https://img.shields.io/badge/license-MIT-171717?style=flat-square&labelColor=8a8a8a"></a>
  <a href="https://nextjs.org"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-171717?style=flat-square&labelColor=8a8a8a"></a>
  <a href="https://react.dev"><img alt="React 19" src="https://img.shields.io/badge/React-19-171717?style=flat-square&labelColor=8a8a8a"></a>
  <a href="https://tailwindcss.com"><img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind%20CSS-4-171717?style=flat-square&labelColor=8a8a8a"></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-171717?style=flat-square&labelColor=8a8a8a"></a>
</p>

<p><strong>170 ชิ้น ธีมเดียว 2 ภาษา</strong></p>

<p><a href="#จุดเด่น">จุดเด่น</a> · <a href="#มีอะไรบ้าง">มีอะไรบ้าง</a> · <a href="#เริ่มใช้">เริ่มใช้</a> · <a href="#ธีม">ธีม</a> · <a href="docs/guide.md">คู่มือ</a> · <a href="CONTRIBUTING.md">ช่วยพัฒนา</a></p>

<p><a href="README.md">English</a> · <strong>ไทย</strong></p>

</div>

Design system ส่วนใหญ่ออกแบบมาเพื่อภาษาอังกฤษ แล้วค่อยเอาภาษาไทยมาใส่ทีหลัง
วรรณยุกต์เลยโดนตัด ปีไม่ใช่ พ.ศ. และข้อความอ่านแล้วรู้ว่าแปลมา
**Lamun UI คิดเผื่อทั้ง 2 ภาษาตั้งแต่แรก** หน้าตาก็ตามชื่อ มุมมน สีเทาสบายตา แอนิเมชันนุ่ม ๆ

ใน repo นี้มีทั้ง component และเว็บเอกสาร ทุกตัวมีตัวอย่างให้ลองกดและโค้ดให้คัดลอก

<img src="docs/images/components.webp" alt="หน้ารวม component ทั้งหมด ทุกตัวแสดงด้วยธีมที่ใช้อยู่" width="100%">

## จุดเด่น

- **ไทยกับอังกฤษอยู่ด้วยกันได้** เว้นบรรทัดพอให้สระกับวรรณยุกต์ วันที่เป็น พ.ศ. ตารางเรียงตามพยัญชนะไทย
  และเอกสารเขียนไว้ทั้ง 2 ภาษา
- **ธีมเดียวคุมทุกตัว** สีหลัก สีเทา ความมน ระยะห่าง และฟอนต์ตั้งในไฟล์เดียว ลองปรับสด ๆ ในเว็บ แล้วเอาไปใช้ต่อเป็นโค้ดหรือ `DESIGN.md`
- **อ่านชัดทุกสี** ตัวอักษรผ่าน WCAG AA ในทุกสีหลักบนทุกโทนเทาที่มีให้ และมีเทสต์ตรวจทุกคู่
- **ใช้ได้ทั้งมือ คีย์บอร์ด และ screen reader** บนจอสัมผัสปุ่มใหญ่ขึ้น และถ้าตั้งเครื่องให้ลดการเคลื่อนไหว แอนิเมชันก็หยุด
- **มีเสียงนิด ๆ** กดแล้วได้ยินว่าเปิดหรือปิด ไม่อยากได้ยินก็ปิดได้ที่ปุ่มเดียว
- **แก้ได้ทุกบรรทัด** ไม่ต้องลง package โค้ดอยู่ในโปรเจกต์คุณเลย แบบเดียวกับ shadcn/ui

<img src="docs/images/languages.webp" alt="ปฏิทิน ไทม์ไลน์ และฟอร์มเดียวกัน ทั้งภาษาไทยและอังกฤษ" width="100%">

## มีอะไรบ้าง

| | | มาจากไหน |
| --- | --- | --- |
| **40** | Component หลัก<br>`components/ui` | **ทำขึ้นเองที่นี่ 7 ตัว** คือ Data Table, Date Picker, Filter Menu, Approval Route, Side Panel, Milestone Timeline และ Icon Tile อีก 33 ตัวปรับหน้าตาจาก [shadcn/ui](https://ui.shadcn.com) |
| **93** | Component เสริม<br>`components/arc` | ชุดฟรีของ [UIArc](https://uiarc.dev) ต้นแบบหน้าตาของที่นี่ เปลี่ยนตามธีมนี้และใช้ไอคอน Solar |
| **14** | Block<br>`components/arc/blocks` | จาก UIArc เช่นกัน มีหน้าล็อกอิน สมัครสมาชิก FAQ footer และอื่น ๆ |
| **23** | Micro interaction<br>`components/beui` | ชุดฟรีของ [beUI](https://beui.dev) พร้อมเสียง 49 เสียง |

<details>
<summary>ดูทั้ง 170 ชิ้น</summary>
<br>

**หลัก** Alert, Alert Dialog, Approval Route, Avatar, Badge, Breadcrumb, Button, Card, Checkbox, Collapsible, Command, Data Table, Date Picker, Dialog, Dropdown Menu, Empty, Field, Filter Menu, Icon Tile, Input, Input Group, Kbd, Label, Milestone Timeline, Popover, Radio Group, Scroll Area, Select, Separator, Sheet, Side Panel, Sidebar, Skeleton, Spinner, Switch, Table, Tabs, Textarea, Toast, Tooltip

**เสริม** Accordion, Action Button, Action Swap, Activity Heatmap, Animated Counter, Announcement Bar, Avatar Group, Bar Chart, Billing Toggle, Bottom Sheet, Brush Chart, Button Group, Calendar, Card Stack, Carousel, Chat Thread, Chip Group, Code Block, Color Picker, Combobox, Confirm Morph, Context Menu, Cookie Consent, Copy Button, Countdown, Date Range Picker, Donut Chart, Elastic Slider, Expandable Card, Expandable Text, Expanding Search, File Dropzone, Filter Toolbar, Floating Button Group, Gauge, Hold to Confirm, Hover Card, Icon Morph, Image Compare, In-view Title, Inline Edit, JSON Viewer, Line Chart, Mention Input, Metric Card, Money Input, Morph Select, Multi-select, Number Field, Onboarding Checklist, Pagination, Password Field, Password Strength, Phone Input, Progress, Radio Cards, Range Histogram Slider, Rating, Reactions, Reorderable List, Resizable Panels, Rich Text Editor, Ridgeline, Ruler Slider, Scrub Input, Search Field, Segmented Control, Shortcut Recorder, Signature Pad, Slider, Slope Chart, Slot Text, Sortable Data Table, Sparkline, Split Button, Status Dot, Stepper, Streamgraph, Swipe Actions, Tag Input, Text Morph, Text Reveal, Text Shimmer, Time Picker, Timeline, Toggle Group, Tree Table, Tree View, Treemap, Usage Meter, User Menu, Waffle Chart, Wave Text

**Block** Comparison Table, Contact Section, CTA Section, Empty States, FAQ Section, Login, Logo Marquee, Notification Center, OTP Input, Page Header, Plan Comparison, Sign Up Form, Site Footer, Stats Band

**Micro interaction** Add to Cart, Back to Top, Bookmark Button, Clap Button, Click Burst, Confetti, Delete Button, Download Button, Follow Button, Like Button, Lock Toggle, Message Status, Mute Toggle, Notification Bell, Pin Button, Poll Vote, Refresh Button, Resend Button, Send Button, Share Button, Status Icon, Task Check, Upvote Button

</details>

## เริ่มใช้

ต้องมี [Bun](https://bun.sh) 1.3 ขึ้นไป

```bash
git clone https://github.com/Notties/lamun-ui.git
cd lamun-ui
bun install
bun run dev
```

เปิด http://localhost:3000 แล้วเรียกใช้ตัวไหนก็ได้

```tsx
"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"

export function StartDate() {
  const [start, setStart] = React.useState<Date | undefined>(new Date(2026, 9, 14))

  // 14 ต.ค. 2569
  return (
    <DatePicker
      locale="th-TH"
      value={start}
      onValueChange={setStart}
      aria-label="วันเริ่มงาน"
    />
  )
}
```

**ถ้ามีโปรเจกต์อยู่แล้ว** (Next.js กับ Tailwind CSS 4) ให้คัดลอก `components/ui`, `components/arc`,
`components/beui`, `hooks`, `lib` และ `app/globals.css` ไปใส่ ลง package ที่ไฟล์เหล่านี้ import
แล้ววาง CSS variable จากหน้าธีม

## ธีม

หน้าตาทั้งหมดอยู่ใน object เดียวที่ [`lib/themes.ts`](lib/themes.ts)

```ts
export const defaultTheme: ThemeConfig = {
  accent: "arc", // เลือกจากที่มี หรือใส่สีเอง เช่น "#7c3aed"
  neutral: "arc",
  radius: "arc",
  spacing: "compact",
  font: "google", // ตัวอักษรอังกฤษ
  thai: "google", // ตัวอักษรไทย
}
```

<img src="docs/images/themes.webp" alt="หน้าจอเดียวกันใน 4 จาก 9 เทมเพลต: Default, Forest, Berry และ Graphite" width="100%">

มีเทมเพลตให้ 9 แบบ หน้าธีมปรับได้ทีละค่า เห็นผลทันที แล้วคัดลอกไปวางได้เลย

## สร้างด้วย

Next.js 16 (Cache Components และ React Compiler), React 19, Tailwind CSS 4, Radix, Motion, next-intl, Shiki และ Bun

## ช่วยพัฒนา

เปิด issue หรือส่ง pull request มาได้เลย เจอภาษาไทยที่อ่านแล้วแปลก ๆ ก็บอกได้ เริ่มที่
[CONTRIBUTING.md](CONTRIBUTING.md) ส่วน [docs/guide.md](docs/guide.md) อธิบายว่าแต่ละส่วนทำงานด้วยกันยังไง

## เครดิต

Lamun UI ต่อยอดจากงานของคนอื่น

- [UIArc](https://uiarc.dev) โดย Elia Kuratli ต้นแบบหน้าตา ทุกอย่างใน `components/arc` และ toast ([MIT](components/arc/LICENSE))
- [shadcn/ui](https://ui.shadcn.com) โดย shadcn จุดเริ่มต้นของ component หลัก 33 ตัว ([MIT](components/ui/LICENSE-shadcn.md))
- [beUI](https://beui.dev) โดย Saurabh Chauhan ทุกอย่างใน `components/beui` ([MIT](components/beui/LICENSE))
- [Solar](https://solar-icons.dev) โดย 480 Design ไอคอนทั้งหมด ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))
- Google Sans โดย Google ฟอนต์ที่ใช้ ([OFL](app/fonts/OFL.txt))

## สัญญาอนุญาต

[MIT](LICENSE) © Notties ส่วนที่มาจากคนอื่นยังใช้สัญญาอนุญาตเดิมของเขา
