<div align="center">

<img src="docs/images/banner.webp" alt="Lamun UI: a gentle design system for screens in Thai and English" width="100%">

<br>

<p>
  <a href="LICENSE"><img alt="license MIT" src="https://img.shields.io/badge/license-MIT-171717?style=flat-square&labelColor=8a8a8a"></a>
  <a href="https://nextjs.org"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-171717?style=flat-square&labelColor=8a8a8a"></a>
  <a href="https://react.dev"><img alt="React 19" src="https://img.shields.io/badge/React-19-171717?style=flat-square&labelColor=8a8a8a"></a>
  <a href="https://tailwindcss.com"><img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind%20CSS-4-171717?style=flat-square&labelColor=8a8a8a"></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-171717?style=flat-square&labelColor=8a8a8a"></a>
</p>

<p><strong>170 pieces, one theme, two languages.</strong></p>

<p><a href="#features">Features</a> · <a href="#whats-inside">What's inside</a> · <a href="#quick-start">Quick start</a> · <a href="#theming">Theming</a> · <a href="docs/guide.md">Guide</a> · <a href="CONTRIBUTING.md">Contributing</a></p>

<p><strong>English</strong> · <a href="README.th.md">ไทย</a></p>

</div>

Most design systems are drawn for English, and Thai is fitted in later: tone
marks get cut off, years are 543 off and sentences read like a translation.
**Lamun UI starts with both.** The name is Thai: *lamun* (ละมุน) means gentle,
which is how it looks too: soft shapes, clean grays and calm motion.

This repository holds the components and the site that documents them, with live
demos and source for every one.

<img src="docs/images/components.webp" alt="The All components page: every component drawn live in the current theme" width="100%">

## Features

- **Thai and English, side by side.** Line heights leave room for vowels and tone
  marks, dates follow the Buddhist era, tables sort by the Thai alphabet, and the
  docs are written in both languages.
- **One theme for everything.** Accent, grays, corners, spacing and fonts are set in
  one file. Try it live, then take it with you as code or as a `DESIGN.md`.
- **Readable in every color.** Text meets WCAG AA in every preset accent on every
  gray, and the tests check each combination.
- **Made for hands, keyboards and screen readers.** Bigger targets on
  touch screens, focus you can see, and motion that stops when people ask for less.
- **A little sound.** Controls can be heard by the state they already tell screen
  readers. One switch turns it off.
- **Yours to change.** No package to install and nothing hidden: the source sits in
  your project, as with shadcn/ui.

<img src="docs/images/languages.webp" alt="The same calendar, timeline and form in Thai and in English" width="100%">

## What's inside

| | | Where it comes from |
| --- | --- | --- |
| **40** | Core components<br>`components/ui` | **7 are made here:** Data Table, Date Picker, Filter Menu, Approval Route, Side Panel, Milestone Timeline and Icon Tile. The other 33 are [shadcn/ui](https://ui.shadcn.com)'s, restyled |
| **93** | More components<br>`components/arc` | The free set of [UIArc](https://uiarc.dev), which sets the look, in this theme and with Solar icons |
| **14** | Blocks<br>`components/arc/blocks` | UIArc's too: login, sign up, FAQ, footer and more |
| **23** | Micro interactions<br>`components/beui` | The free set of [beUI](https://beui.dev), with its 49 sounds |

<details>
<summary>See all 170</summary>
<br>

**Core** Alert, Alert Dialog, Approval Route, Avatar, Badge, Breadcrumb, Button, Card, Checkbox, Collapsible, Command, Data Table, Date Picker, Dialog, Dropdown Menu, Empty, Field, Filter Menu, Icon Tile, Input, Input Group, Kbd, Label, Milestone Timeline, Popover, Radio Group, Scroll Area, Select, Separator, Sheet, Side Panel, Sidebar, Skeleton, Spinner, Switch, Table, Tabs, Textarea, Toast, Tooltip

**More** Accordion, Action Button, Action Swap, Activity Heatmap, Animated Counter, Announcement Bar, Avatar Group, Bar Chart, Billing Toggle, Bottom Sheet, Brush Chart, Button Group, Calendar, Card Stack, Carousel, Chat Thread, Chip Group, Code Block, Color Picker, Combobox, Confirm Morph, Context Menu, Cookie Consent, Copy Button, Countdown, Date Range Picker, Donut Chart, Elastic Slider, Expandable Card, Expandable Text, Expanding Search, File Dropzone, Filter Toolbar, Floating Button Group, Gauge, Hold to Confirm, Hover Card, Icon Morph, Image Compare, In-view Title, Inline Edit, JSON Viewer, Line Chart, Mention Input, Metric Card, Money Input, Morph Select, Multi-select, Number Field, Onboarding Checklist, Pagination, Password Field, Password Strength, Phone Input, Progress, Radio Cards, Range Histogram Slider, Rating, Reactions, Reorderable List, Resizable Panels, Rich Text Editor, Ridgeline, Ruler Slider, Scrub Input, Search Field, Segmented Control, Shortcut Recorder, Signature Pad, Slider, Slope Chart, Slot Text, Sortable Data Table, Sparkline, Split Button, Status Dot, Stepper, Streamgraph, Swipe Actions, Tag Input, Text Morph, Text Reveal, Text Shimmer, Time Picker, Timeline, Toggle Group, Tree Table, Tree View, Treemap, Usage Meter, User Menu, Waffle Chart, Wave Text

**Blocks** Comparison Table, Contact Section, CTA Section, Empty States, FAQ Section, Login, Logo Marquee, Notification Center, OTP Input, Page Header, Plan Comparison, Sign Up Form, Site Footer, Stats Band

**Micro interactions** Add to Cart, Back to Top, Bookmark Button, Clap Button, Click Burst, Confetti, Delete Button, Download Button, Follow Button, Like Button, Lock Toggle, Message Status, Mute Toggle, Notification Bell, Pin Button, Poll Vote, Refresh Button, Resend Button, Send Button, Share Button, Status Icon, Task Check, Upvote Button

</details>

## Quick start

You need [Bun](https://bun.sh) 1.3 or later.

```bash
git clone https://github.com/Notties/lamun-ui.git
cd lamun-ui
bun install
bun run dev
```

Open http://localhost:3000. Then use any component:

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
      aria-label="Start date"
    />
  )
}
```

**In a project you already have** (Next.js and Tailwind CSS 4), copy `components/ui`,
`components/arc`, `components/beui`, `hooks`, `lib` and `app/globals.css`, install what
they import, and paste the CSS variables from the Theme page.

## Theming

The whole look is one object in [`lib/themes.ts`](lib/themes.ts):

```ts
export const defaultTheme: ThemeConfig = {
  accent: "arc", // a preset, or any color like "#7c3aed"
  neutral: "arc",
  radius: "arc",
  spacing: "compact",
  font: "google", // Latin letters
  thai: "google", // Thai letters
}
```

<img src="docs/images/themes.webp" alt="The same screen in four of the nine templates: Default, Forest, Berry and Graphite" width="100%">

Nine templates come with it. The Theme page tunes each setting live and gives you the
result to paste.

## Built with

Next.js 16 with Cache Components and the React Compiler, React 19, Tailwind CSS 4,
Radix, Motion, next-intl, Shiki and Bun.

## Contributing

Issues and pull requests are welcome, corrections to the Thai too. Start with
[CONTRIBUTING.md](CONTRIBUTING.md); [docs/guide.md](docs/guide.md) explains how it all
fits together.

## Credits

Lamun UI stands on other people's work:

- [UIArc](https://uiarc.dev) by Elia Kuratli: the look, everything in `components/arc`
  and the toast ([MIT](components/arc/LICENSE))
- [shadcn/ui](https://ui.shadcn.com) by shadcn: where 33 of the core components started
  ([MIT](components/ui/LICENSE-shadcn.md))
- [beUI](https://beui.dev) by Saurabh Chauhan: everything in `components/beui`
  ([MIT](components/beui/LICENSE))
- [Solar](https://solar-icons.dev) by 480 Design: the icons
  ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))
- Google Sans by Google: the typeface ([OFL](app/fonts/OFL.txt))

## License

[MIT](LICENSE) © Notties. The parts above keep their own licenses.
