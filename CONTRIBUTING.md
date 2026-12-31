# Contributing

Thanks for having a look. Bug reports, fixes and new components are all welcome.

- **Found a bug, or a Thai sentence that reads oddly?** [Open an issue](https://github.com/Notties/lamun-ui/issues)
  with the page it's on and what you expected.
- **Want to change something?** Fork, branch from `main`, and send a pull request.
  For a new component, open an issue first so we can agree on what it's for.

## Set up

You need [Bun](https://bun.sh) 1.3 or later.

```bash
git clone https://github.com/Notties/lamun-ui.git
cd lamun-ui
bun install
bun run dev
```

Before you send it:

```bash
bun run lint
bun test
bun run build
```

`bun test` also checks contrast in every theme, texts without a Thai version,
and that no layer goes over the dialogs. [docs/guide.md](docs/guide.md) explains
how the parts fit together.

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org): a type,
a colon, then what the commit does, in lower case and without a full stop.

| Type | For | Example |
| --- | --- | --- |
| `feat` | Something new, or a changed look | `feat(date-picker): add week numbers` |
| `fix` | Something that didn't work | `fix(select): keep focus after picking` |
| `docs` | README, guides, demos and the docs' words | `docs: add a Thai example to Tabs` |
| `refactor` | Code that changes and nothing people see | `refactor(theme): move presets to one file` |
| `test` | Tests only | `test(dates): cover leap years` |
| `chore` | Dependencies, settings, synced sets | `chore: update UIArc` |

The part in brackets is optional: the component or area it's about. When something
people rely on stops working the same way, add `!`: `feat(button)!: rename size "xs"`.

## Adding a component

1. Add it with the CLI: `bunx --bun shadcn@latest add menubar`.
2. Run `bun run lint`. It flags the `lucide-react` imports the CLI writes; swap
   them for Solar's:

   | lucide-react | @solar-icons/react/linear |
   | --- | --- |
   | `ChevronDownIcon`, `ChevronRightIcon`, … | `AltArrowDownIcon`, `AltArrowRightIcon`, … |
   | `CheckIcon`, `XIcon` | `CheckIcon`, `CloseIcon` |
   | `MoreHorizontalIcon` | `MenuDotsIcon`, from `@solar-icons/react/bold` |
   | `SearchIcon` | `MagnifierIcon` |
   | `PanelLeftIcon` | `PanelLeftIcon` |
   | `Loader2Icon` | `LoaderIcon` |
   | `CircleCheckIcon`, `InfoIcon`, `TriangleAlertIcon`, `OctagonXIcon` | `CheckCircleIcon`, `InfoCircleIcon`, `DangerTriangleIcon`, `CloseCircleIcon` |

   It also flags `[&_svg:not([class*='text-'])]:`, which some of Solar's own
   class names trip. Write `[:where(&_svg)]:` instead.
3. Apply the metrics: `h-9.5` controls with `rounded-md`, floating layers with
   `rounded-xl shadow-popover` and no border, icons in `text-icon`, disabled
   states at `opacity-50`, and drop any `dark:` classes.
4. Document it: add an entry to `lib/docs/registry.ts` (with a Solar `icon`
   for the navigation), and a demo file in
   `components/demos/`, named in the entry.
5. Show its sizes, states and other uses: one more demo file each, listed under the component's slug in `lib/docs/examples.ts`.
6. Write its Thai in `messages/docs/th/components/<slug>.json` and its search
   words in `lib/docs/search-words.ts`; `bun test` lists what is missing.

## Writing the Thai

Write what a Thai speaker would say, not the English word by word. The rules come
from the Thai guides of [Microsoft](https://download.microsoft.com/download/3/f/2/3f236167-639e-46f2-8201-554c36bcbf31/tha-tha-StyleGuide.pdf)
and [Unbabel](https://help.unbabel.com/hc/en-us/articles/360008771454-Language-Guidelines-Thai).

- Say what the person does or sees, one idea at a time. The condition comes
  first: "ถ้าเป็นข้อความสั้น ๆ ใช้ tooltip แทน".
- Leave out การ and ความ before a verb, ทำการ, ซึ่ง and สามารถ. ถูก is only for
  bad things.
- Everyday words over official ones, and digits for numbers.
- Keep in English what Thai designers and developers say in English: component
  names, tooltip, dialog, toast, badge, screen reader, props.
- No full stop at the end. A space goes between Thai and English or a number, and
  before and after ๆ.

One word for one thing, on every page:

| English | Thai |
| --- | --- |
| motion, animation | แอนิเมชัน |
| surface | สีพื้น |
| accent, neutral | สีหลัก, สีเทา |
| trigger | ปุ่มเปิด |
| disabled, invalid, loading | ปิดใช้งาน, กรอกผิด, กำลังโหลด |
| expand, collapse | กาง, หุบ (ย่อ for text) |
| sidebar, header bar | แถบข้าง, แถบบน |
| sign in | ล็อกอิน |
| controlled | ใส่เมื่ออยากคุมเองจากโค้ด |
| uncontrolled, initial | ตอนเริ่มต้น หลังจากนั้น component จัดการเอง |
| Called when … | ทำงานเมื่อ … |
| Use X for … | ถ้า … ใช้ X แทน |

## Versions

The Changelog page (`/changelog`) says what each version brought. When work is
done, give it a version of its own:

1. Pick the number. Something new or a changed look: the middle one goes up
   (0.11.0 to 0.12.0). Only fixes: the last one (0.11.0 to 0.11.1).
2. Set it as `version` in `package.json`, which the sidebar shows.
3. Add it at the top of `releases` in `lib/docs/changelog.ts`: what people will
   notice, in their words, and the pages to see it on.
4. Write the Thai in `messages/docs/th/pages/changelog.json`.

`bun test` checks that the two versions are the same, the order, the pages and
the Thai.
