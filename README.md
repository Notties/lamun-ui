<div align="center">
  <img src="docs/images/banner.webp" alt="Lamun UI: a gentle design system for screens in Thai and English" width="100%">
  <br><br>

  <a href="LICENSE"><img alt="license MIT" src="https://img.shields.io/badge/license-MIT-0f67e0?style=flat-square&labelColor=2c2c2b"></a> <a href="https://nextjs.org"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-0f67e0?style=flat-square&labelColor=2c2c2b&logo=nextdotjs&logoColor=white"></a> <a href="https://react.dev"><img alt="React 19" src="https://img.shields.io/badge/React-19-0f67e0?style=flat-square&labelColor=2c2c2b&logo=react&logoColor=white"></a> <a href="https://tailwindcss.com"><img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-0f67e0?style=flat-square&labelColor=2c2c2b&logo=tailwindcss&logoColor=white"></a> <a href="https://www.typescriptlang.org"><img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-0f67e0?style=flat-square&labelColor=2c2c2b&logo=typescript&logoColor=white"></a> <a href="https://www.radix-ui.com"><img alt="Radix UI 1" src="https://img.shields.io/badge/Radix_UI-1-0f67e0?style=flat-square&labelColor=2c2c2b&logo=radixui&logoColor=white"></a> <a href="https://bun.sh"><img alt="Bun 1.3" src="https://img.shields.io/badge/Bun-1.3-0f67e0?style=flat-square&labelColor=2c2c2b&logo=bun&logoColor=white"></a>

  <p>
    <a href="#-quick-start"><b>Quick start</b></a> &nbsp;
    <a href="#-whats-inside"><b>Components</b></a> &nbsp;
    <a href="#-thai-and-english"><b>Thai and English</b></a> &nbsp;
    <a href="#-themes"><b>Themes</b></a> &nbsp;
    <a href="#-contributing"><b>Contributing</b></a> &nbsp;
    <a href="README.th.md"><b>ภาษาไทย</b></a>
  </p>
</div>

**Lamun UI** is a design system for React with soft shapes, clean grays and calm motion. Lamun (ละมุน) is Thai for gentle, and it's made for Thai and English from the start.

- **133 components**, 23 micro interactions and 14 blocks, each with live examples and code to copy.
- **9 templates** from one theme. Change the accent, grays, corners, spacing or fonts, and everything follows.
- **Thai and English** that fit together: tone marks that aren't cut off, Buddhist years and Thai sorting.
- **Readable in every color**: text meets WCAG AA in every preset accent on every gray, and a test checks each one.
- **Made for everybody**: keyboard, screen readers, bigger targets on touch screens and less movement for those who ask.
- **49 small sounds** for what people press. One switch turns them off.

## <img src="docs/images/icons/start.svg" width="30" height="30" alt="" align="center"> Quick start

You need [Bun](https://bun.sh) 1.3 or newer and Node.js 20.9 or newer.

```bash
git clone https://github.com/Notties/lamun-ui.git
cd lamun-ui
bun install
bun dev
```

Open http://localhost:3000. The site shows every component with examples, code to copy, notes on accessibility and a table of props. Press <kbd>Ctrl</kbd> <kbd>K</kbd> on any page to search.

> [!NOTE]
> Lamun UI is not on npm. As with shadcn/ui, the source is yours: start from this repository, or copy what you need into your own.

### Use it in an app

In an app with Next.js and Tailwind CSS 4, copy `components/ui`, `components/arc`, `components/beui`, `hooks`, `lib` and `app/globals.css`, and install what they import. Paste the CSS variables from the Theme page of the site. Then use what you need:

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

## <img src="docs/images/icons/inside.svg" width="30" height="30" alt="" align="center"> What's inside

<img src="docs/images/components.webp" alt="The All components page: every component drawn live in the current theme" width="100%">

| Set | | What is inside |
| --- | --: | --- |
| **Core** | 40 | 7 are made here: Data Table, Date Picker, Filter Menu, Approval Route, Side Panel, Milestone Timeline, Icon Tile. The other 33 are [shadcn/ui](https://ui.shadcn.com)'s, restyled |
| **More** | 93 | The free components of [UIArc](https://uiarc.dev), which sets the look, in this theme and with Solar icons |
| **Micro interactions** | 23 | The free set of [beUI](https://beui.dev), with its 49 sounds |
| **Blocks** | 14 | UIArc's too: login, sign up, FAQ, prices, footer and more |

<details>
<summary>See all 170</summary>
<br>

**Core** Alert, Alert Dialog, Approval Route, Avatar, Badge, Breadcrumb, Button, Card, Checkbox, Collapsible, Command, Data Table, Date Picker, Dialog, Dropdown Menu, Empty, Field, Filter Menu, Icon Tile, Input, Input Group, Kbd, Label, Milestone Timeline, Popover, Radio Group, Scroll Area, Select, Separator, Sheet, Side Panel, Sidebar, Skeleton, Spinner, Switch, Table, Tabs, Textarea, Toast, Tooltip

**More** Accordion, Action Button, Action Swap, Activity Heatmap, Animated Counter, Announcement Bar, Avatar Group, Bar Chart, Billing Toggle, Bottom Sheet, Brush Chart, Button Group, Calendar, Card Stack, Carousel, Chat Thread, Chip Group, Code Block, Color Picker, Combobox, Confirm Morph, Context Menu, Cookie Consent, Copy Button, Countdown, Date Range Picker, Donut Chart, Elastic Slider, Expandable Card, Expandable Text, Expanding Search, File Dropzone, Filter Toolbar, Floating Button Group, Gauge, Hold to Confirm, Hover Card, Icon Morph, Image Compare, In-view Title, Inline Edit, JSON Viewer, Line Chart, Mention Input, Metric Card, Money Input, Morph Select, Multi-select, Number Field, Onboarding Checklist, Pagination, Password Field, Password Strength, Phone Input, Progress, Radio Cards, Range Histogram Slider, Rating, Reactions, Reorderable List, Resizable Panels, Rich Text Editor, Ridgeline, Ruler Slider, Scrub Input, Search Field, Segmented Control, Shortcut Recorder, Signature Pad, Slider, Slope Chart, Slot Text, Sortable Data Table, Sparkline, Split Button, Status Dot, Stepper, Streamgraph, Swipe Actions, Tag Input, Text Morph, Text Reveal, Text Shimmer, Time Picker, Timeline, Toggle Group, Tree Table, Tree View, Treemap, Usage Meter, User Menu, Waffle Chart, Wave Text

**Blocks** Comparison Table, Contact Section, CTA Section, Empty States, FAQ Section, Login, Logo Marquee, Notification Center, OTP Input, Page Header, Plan Comparison, Sign Up Form, Site Footer, Stats Band

**Micro interactions** Add to Cart, Back to Top, Bookmark Button, Clap Button, Click Burst, Confetti, Delete Button, Download Button, Follow Button, Like Button, Lock Toggle, Message Status, Mute Toggle, Notification Bell, Pin Button, Poll Vote, Refresh Button, Resend Button, Send Button, Share Button, Status Icon, Task Check, Upvote Button

</details>

## <img src="docs/images/icons/languages.svg" width="30" height="30" alt="" align="center"> Thai and English

<img src="docs/images/languages.webp" alt="The same calendar, timeline and form in Thai and in English" width="100%">

Google Sans draws both, so they look alike on one line. Lines leave room for vowels and tone marks above and below, dates follow the Buddhist era with `locale="th-TH"`, and tables sort by the Thai alphabet. The site itself is written in both languages, not translated word by word.

## <img src="docs/images/icons/theme.svg" width="30" height="30" alt="" align="center"> Themes

<img src="docs/images/themes.webp" alt="The same screen in four of the nine templates: Default, Forest, Berry and Graphite" width="100%">

The whole look is one object in [`lib/themes.ts`](lib/themes.ts):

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

| Setting | Values |
| --- | --- |
| `accent` | A preset such as `blue`, `green` or `graphite`, or any color like `"#7c3aed"` |
| `neutral` | `arc`, `neutral`, warm: `warm` `sand` `rose`, cool: `cool` `sage` `iris` |
| `radius` | `arc`, `none`, `sharp`, `default`, `round` |
| `spacing` | `compact`, `default`, `spacious` |
| `font`, `thai` | `google`, `inter`, `plex`, `system` for Latin; `google`, `noto`, `anuphan`, `plex` for Thai |

The Theme page of the site changes each one live, then gives you the result as code, as CSS variables or as a `DESIGN.md`.

## <img src="docs/images/icons/where.svg" width="30" height="30" alt="" align="center"> What is where

```
components/ui        the 40 core components
components/arc       UIArc's components and blocks, generated by a script
components/beui      beUI's micro interactions and sounds, generated too
components/demos     one file per example, shown as code on the site
lib/themes.ts        the theme: accents, grays, corners, spacing, fonts
app/globals.css      the tokens every theme shares
app/[locale]         the site, made with Next.js
messages             its words, in English and Thai
```

| Command | What it does |
| --- | --- |
| `bun dev` | Opens the site |
| `bun run build` | Builds the site |
| `bun run lint` | Checks the code, and that icons are Solar's |
| `bun test` | Runs the tests: contrast, dates, layers and texts without a Thai version |
| `bun run sync:arc` | Brings in the latest free UIArc |
| `bun run sync:beui` | Brings in the latest free beUI |

[docs/guide.md](docs/guide.md) explains how the parts fit together.

## <img src="docs/images/icons/contribute.svg" width="30" height="30" alt="" align="center"> Contributing

Ideas, bug reports and pull requests are welcome, corrections to the Thai too. [CONTRIBUTING.md](CONTRIBUTING.md) shows how to add a component. Write commit messages as [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```
feat(date-picker): add week numbers
fix(select): keep focus after picking
docs: add a Thai example to Tabs
```

## <img src="docs/images/icons/credits.svg" width="30" height="30" alt="" align="center"> Credits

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

## <img src="docs/images/icons/license.svg" width="30" height="30" alt="" align="center"> License

[MIT](LICENSE). Use it, change it and share it.

The parts from UIArc, beUI and shadcn/ui, the icons and the font keep their own licenses, listed above.
