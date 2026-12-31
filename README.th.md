<div align="center">
  <img src="docs/images/banner.webp" alt="Lamun UI: design system หน้าตาละมุน ใช้ได้ทั้งไทยและอังกฤษ" width="100%">
  <br><br>

  <a href="LICENSE"><img alt="license MIT" src="https://img.shields.io/badge/license-MIT-0f67e0?style=flat-square&labelColor=2c2c2b"></a> <a href="https://nextjs.org"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-0f67e0?style=flat-square&labelColor=2c2c2b&logo=nextdotjs&logoColor=white"></a> <a href="https://react.dev"><img alt="React 19" src="https://img.shields.io/badge/React-19-0f67e0?style=flat-square&labelColor=2c2c2b&logo=react&logoColor=white"></a> <a href="https://tailwindcss.com"><img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-0f67e0?style=flat-square&labelColor=2c2c2b&logo=tailwindcss&logoColor=white"></a> <a href="https://www.typescriptlang.org"><img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-0f67e0?style=flat-square&labelColor=2c2c2b&logo=typescript&logoColor=white"></a> <a href="https://www.radix-ui.com"><img alt="Radix UI 1" src="https://img.shields.io/badge/Radix_UI-1-0f67e0?style=flat-square&labelColor=2c2c2b&logo=radixui&logoColor=white"></a> <a href="https://bun.sh"><img alt="Bun 1.3" src="https://img.shields.io/badge/Bun-1.3-0f67e0?style=flat-square&labelColor=2c2c2b&logo=bun&logoColor=white"></a>

  <p>
    <a href="#-เริ่มใช้"><b>เริ่มใช้</b></a> &nbsp;
    <a href="#-มีอะไรบ้าง"><b>Component</b></a> &nbsp;
    <a href="#-ไทยกับอังกฤษ"><b>ไทยกับอังกฤษ</b></a> &nbsp;
    <a href="#-ธีม"><b>ธีม</b></a> &nbsp;
    <a href="#-ช่วยพัฒนา"><b>ช่วยพัฒนา</b></a> &nbsp;
    <a href="README.md"><b>English</b></a>
  </p>
</div>

**Lamun UI** (ละมุน) คือ design system สำหรับ React หน้าตาก็ตามชื่อ มุมมน สีเทาสบายตา แอนิเมชันนุ่ม ๆ และคิดเผื่อทั้งไทยและอังกฤษตั้งแต่แรก

- **Component 133 ตัว** micro interaction 23 ตัว และ block 14 ชิ้น ทุกตัวมีตัวอย่างให้ลองกดและโค้ดให้คัดลอก
- **9 เทมเพลต** จากธีมเดียว เปลี่ยนสีหลัก สีเทา ความมน ระยะห่าง หรือฟอนต์ ทุกตัวเปลี่ยนตาม
- **ไทยกับอังกฤษอยู่ด้วยกันได้** วรรณยุกต์ไม่โดนตัด วันที่เป็น พ.ศ. ตารางเรียงตามพยัญชนะไทย
- **อ่านชัดทุกสี** ตัวอักษรผ่าน WCAG AA ในทุกสีหลักบนทุกโทนเทาที่มีให้ และมีเทสต์ตรวจทุกคู่
- **ใช้ได้ทุกคน** ทั้งคีย์บอร์ดและ screen reader บนจอสัมผัสปุ่มใหญ่ขึ้น ใครตั้งเครื่องให้ลดการเคลื่อนไหว แอนิเมชันก็หยุด
- **เสียงเล็ก ๆ 49 เสียง** ตอนกดสิ่งต่าง ๆ ไม่อยากได้ยินก็ปิดได้ที่ปุ่มเดียว

## <img src="docs/images/icons/start.svg" width="30" height="30" alt="" align="center"> เริ่มใช้

ต้องมี [Bun](https://bun.sh) 1.3 ขึ้นไป และ Node.js 20.9 ขึ้นไป

```bash
git clone https://github.com/Notties/lamun-ui.git
cd lamun-ui
bun install
bun dev
```

แล้วเปิด http://localhost:3000 ในเว็บมีทุก component พร้อมตัวอย่าง โค้ดให้คัดลอก ข้อควรรู้เรื่อง accessibility และตาราง props กด <kbd>Ctrl</kbd> <kbd>K</kbd> ที่หน้าไหนก็ได้เพื่อค้นหา

> [!NOTE]
> Lamun UI ไม่ได้อยู่บน npm โค้ดเป็นของคุณเลย แบบเดียวกับ shadcn/ui จะเริ่มจาก repo นี้ หรือคัดลอกเฉพาะที่ใช้ไปไว้ในโปรเจกต์คุณก็ได้

### เอาไปใช้ในแอป

ถ้าแอปใช้ Next.js กับ Tailwind CSS 4 ให้คัดลอก `components/ui`, `components/arc`, `components/beui`, `hooks`, `lib` และ `app/globals.css` ไปใส่ แล้วลง package ที่ไฟล์เหล่านี้ import จากนั้นวาง CSS variable จากหน้าธีมในเว็บ แล้วเรียกใช้ได้เลย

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

## <img src="docs/images/icons/inside.svg" width="30" height="30" alt="" align="center"> มีอะไรบ้าง

<img src="docs/images/components.webp" alt="หน้ารวม component ทั้งหมด ทุกตัวแสดงด้วยธีมที่ใช้อยู่" width="100%">

| ชุด | | มีอะไร |
| --- | --: | --- |
| **หลัก** | 40 | ทำขึ้นเองที่นี่ 7 ตัว คือ Data Table, Date Picker, Filter Menu, Approval Route, Side Panel, Milestone Timeline, Icon Tile อีก 33 ตัวปรับหน้าตาจาก [shadcn/ui](https://ui.shadcn.com) |
| **เสริม** | 93 | component ฟรีของ [UIArc](https://uiarc.dev) ต้นแบบหน้าตาของที่นี่ เปลี่ยนตามธีมนี้และใช้ไอคอน Solar |
| **Micro interaction** | 23 | ชุดฟรีของ [beUI](https://beui.dev) พร้อมเสียง 49 เสียง |
| **Block** | 14 | จาก UIArc เช่นกัน มีหน้าล็อกอิน สมัครสมาชิก FAQ ราคา footer และอื่น ๆ |

<details>
<summary>ดูทั้ง 170 ชิ้น</summary>
<br>

**หลัก** Alert, Alert Dialog, Approval Route, Avatar, Badge, Breadcrumb, Button, Card, Checkbox, Collapsible, Command, Data Table, Date Picker, Dialog, Dropdown Menu, Empty, Field, Filter Menu, Icon Tile, Input, Input Group, Kbd, Label, Milestone Timeline, Popover, Radio Group, Scroll Area, Select, Separator, Sheet, Side Panel, Sidebar, Skeleton, Spinner, Switch, Table, Tabs, Textarea, Toast, Tooltip

**เสริม** Accordion, Action Button, Action Swap, Activity Heatmap, Animated Counter, Announcement Bar, Avatar Group, Bar Chart, Billing Toggle, Bottom Sheet, Brush Chart, Button Group, Calendar, Card Stack, Carousel, Chat Thread, Chip Group, Code Block, Color Picker, Combobox, Confirm Morph, Context Menu, Cookie Consent, Copy Button, Countdown, Date Range Picker, Donut Chart, Elastic Slider, Expandable Card, Expandable Text, Expanding Search, File Dropzone, Filter Toolbar, Floating Button Group, Gauge, Hold to Confirm, Hover Card, Icon Morph, Image Compare, In-view Title, Inline Edit, JSON Viewer, Line Chart, Mention Input, Metric Card, Money Input, Morph Select, Multi-select, Number Field, Onboarding Checklist, Pagination, Password Field, Password Strength, Phone Input, Progress, Radio Cards, Range Histogram Slider, Rating, Reactions, Reorderable List, Resizable Panels, Rich Text Editor, Ridgeline, Ruler Slider, Scrub Input, Search Field, Segmented Control, Shortcut Recorder, Signature Pad, Slider, Slope Chart, Slot Text, Sortable Data Table, Sparkline, Split Button, Status Dot, Stepper, Streamgraph, Swipe Actions, Tag Input, Text Morph, Text Reveal, Text Shimmer, Time Picker, Timeline, Toggle Group, Tree Table, Tree View, Treemap, Usage Meter, User Menu, Waffle Chart, Wave Text

**Block** Comparison Table, Contact Section, CTA Section, Empty States, FAQ Section, Login, Logo Marquee, Notification Center, OTP Input, Page Header, Plan Comparison, Sign Up Form, Site Footer, Stats Band

**Micro interaction** Add to Cart, Back to Top, Bookmark Button, Clap Button, Click Burst, Confetti, Delete Button, Download Button, Follow Button, Like Button, Lock Toggle, Message Status, Mute Toggle, Notification Bell, Pin Button, Poll Vote, Refresh Button, Resend Button, Send Button, Share Button, Status Icon, Task Check, Upvote Button

</details>

## <img src="docs/images/icons/languages.svg" width="30" height="30" alt="" align="center"> ไทยกับอังกฤษ

<img src="docs/images/languages.webp" alt="ปฏิทิน ไทม์ไลน์ และฟอร์มเดียวกัน ทั้งภาษาไทยและอังกฤษ" width="100%">

ใช้ Google Sans ทั้ง 2 ภาษา อยู่บรรทัดเดียวกันก็ดูเข้ากัน เว้นบรรทัดพอให้สระกับวรรณยุกต์ ใส่ `locale="th-TH"` แล้ววันที่เป็น พ.ศ. และตารางเรียงตามพยัญชนะไทย ตัวเว็บก็เขียนไว้ทั้ง 2 ภาษา ไม่ได้แปลคำต่อคำ

## <img src="docs/images/icons/theme.svg" width="30" height="30" alt="" align="center"> ธีม

<img src="docs/images/themes.webp" alt="หน้าจอเดียวกันใน 4 จาก 9 เทมเพลต: Default, Forest, Berry และ Graphite" width="100%">

หน้าตาทั้งหมดอยู่ใน object เดียวที่ [`lib/themes.ts`](lib/themes.ts)

```ts
export const defaultTheme: ThemeConfig = {
  accent: "arc",
  neutral: "arc",
  radius: "arc",
  spacing: "compact",
  font: "google",
  thai: "google",
}
```

| ตั้งค่า | ใส่อะไรได้ |
| --- | --- |
| `accent` | สีที่มีให้ เช่น `blue`, `green`, `graphite` หรือใส่สีเอง เช่น `"#7c3aed"` |
| `neutral` | `arc`, `neutral`, โทนอุ่น `warm` `sand` `rose`, โทนเย็น `cool` `sage` `iris` |
| `radius` | `arc`, `none`, `sharp`, `default`, `round` |
| `spacing` | `compact`, `default`, `spacious` |
| `font`, `thai` | อังกฤษ `google`, `inter`, `plex`, `system` ไทย `google`, `noto`, `anuphan`, `plex` |

หน้าธีมในเว็บลองปรับได้ทีละค่า เห็นผลทันที แล้วเอาไปใช้ต่อเป็นโค้ด CSS variable หรือ `DESIGN.md`

## <img src="docs/images/icons/where.svg" width="30" height="30" alt="" align="center"> อะไรอยู่ตรงไหน

```
components/ui        component หลัก 40 ตัว
components/arc       component และ block ของ UIArc สร้างจากสคริปต์
components/beui      micro interaction และเสียงของ beUI สร้างจากสคริปต์เหมือนกัน
components/demos     ตัวอย่าง ไฟล์ละตัวอย่าง เว็บเอาไปแสดงเป็นโค้ด
lib/themes.ts        ธีม: สีหลัก สีเทา ความมน ระยะห่าง ฟอนต์
app/globals.css      token ที่ทุกธีมใช้ร่วมกัน
app/[locale]         ตัวเว็บ ทำด้วย Next.js
messages             ข้อความในเว็บ ทั้งไทยและอังกฤษ
```

| คำสั่ง | ทำอะไร |
| --- | --- |
| `bun dev` | เปิดเว็บ |
| `bun run build` | build เว็บ |
| `bun run lint` | ตรวจโค้ด และตรวจว่าใช้ไอคอนของ Solar |
| `bun test` | รันเทสต์: contrast วันที่ ลำดับชั้น และข้อความที่ยังไม่มีภาษาไทย |
| `bun run sync:arc` | ดึง UIArc ชุดฟรีรุ่นล่าสุด |
| `bun run sync:beui` | ดึง beUI ชุดฟรีรุ่นล่าสุด |

[docs/guide.md](docs/guide.md) อธิบายว่าแต่ละส่วนทำงานด้วยกันยังไง (ภาษาอังกฤษ)

## <img src="docs/images/icons/contribute.svg" width="30" height="30" alt="" align="center"> ช่วยพัฒนา

เปิด issue หรือส่ง pull request มาได้เลย เจอภาษาไทยที่อ่านแล้วแปลก ๆ ก็บอกได้ วิธีเพิ่ม component อยู่ใน [CONTRIBUTING.md](CONTRIBUTING.md) ส่วนข้อความ commit ใช้แบบ [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)

```
feat(date-picker): add week numbers
fix(select): keep focus after picking
docs: add a Thai example to Tabs
```

## <img src="docs/images/icons/credits.svg" width="30" height="30" alt="" align="center"> เครดิต

Lamun UI ต่อยอดจากงานของคนอื่น

- [UIArc](https://uiarc.dev) โดย Elia Kuratli ต้นแบบหน้าตา ทุกอย่างใน `components/arc` และ toast ([MIT](components/arc/LICENSE))
- [shadcn/ui](https://ui.shadcn.com) โดย shadcn จุดเริ่มต้นของ component หลัก 33 ตัว ([MIT](components/ui/LICENSE-shadcn.md))
- [beUI](https://beui.dev) โดย Saurabh Chauhan ทุกอย่างใน `components/beui` ([MIT](components/beui/LICENSE))
- [Solar](https://solar-icons.dev) โดย 480 Design ไอคอนทั้งหมด ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))
- Google Sans โดย Google ฟอนต์ที่ใช้ ([OFL](app/fonts/OFL.txt))

## <img src="docs/images/icons/license.svg" width="30" height="30" alt="" align="center"> สัญญาอนุญาต

[MIT](LICENSE) เอาไปใช้ แก้ และแจกต่อได้

ส่วนที่มาจาก UIArc, beUI และ shadcn/ui รวมถึงไอคอนและฟอนต์ ยังใช้สัญญาอนุญาตเดิมของแต่ละที่ ตามรายการด้านบน
