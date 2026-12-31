// Pulls the free (MIT) interactions and sounds of https://beui.dev into
// components/beui, and their props into lib/docs/beui-api.json.
//
//   bun run sync:beui
//
// Everything under components/beui is generated: change it here, or wrap the
// component, instead of editing the files. lib/tooltip.tsx is ours and stays:
// it puts this system's tooltip where beUI has its own. Colors, corners, sizes
// and focus are this system's, by the lists below. A list that no longer fits
// beUI's files stops the sync.

import { mkdir, rm, writeFile } from "node:fs/promises"
import path from "node:path"

const ORIGIN = "https://beui.dev"
const OUT = path.join(import.meta.dir, "..", "components", "beui")
const API_FILE = path.join(import.meta.dir, "..", "lib", "docs", "beui-api.json")

/**
 * beUI has 28. The five left out are here already: Copy Button, Text Morph,
 * Rating, Reactions and Password Field, in components/arc.
 */
const INTERACTIONS = [
  "add-to-cart", "back-to-top", "bookmark-button", "clap-button", "click-burst",
  "confetti", "delete-button", "download-button", "follow-button", "like-button",
  "lock-toggle", "message-status", "mute-toggle", "notification-bell", "pin-button",
  "poll-vote", "refresh-button", "resend-button", "send-button", "share-button",
  "status-icon", "task-check", "upvote-button",
]

/** Ours, not theirs. */
const OURS = ["lib/tooltip.tsx"]

const SOLAR: Record<string, string> = {
  ArrowBigUp: "AltArrowUpIcon",
  ArrowUp: "ArrowUpIcon",
  Check: "CheckIcon",
  Hand: "HandIcon",
  Heart: "HeartIcon",
  Link: "LinkIcon",
  LoaderCircle: "LoaderIcon",
  Mail: "LetterIcon",
  MessageCircle: "ChatRoundIcon",
  Minus: "MinusIcon",
  Pin: "PinIcon",
  Plus: "AddIcon",
  RotateCw: "RestartIcon",
  Share2: "ShareIcon",
  ShoppingBag: "BagIcon",
  Trash2: "TrashBinTrashIcon",
  X: "CloseIcon",
}

type Prop = { name: string; type: string; required: boolean; defaultValue: string | null; description: string | null }
type Detail = { name: string; description: string; props: { displayName: string; props: Prop[] }[] }
type Item = { files: { path: string; content: string }[] }

async function get(url: string) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`${response.status} for ${url}`)
  }
  return response.text()
}

/** Where a file of theirs goes: "lib/sounds/tap.ts" → "sounds/tap.ts". */
function targetOf(file: string) {
  const target = file
    .replace(/^components\/motion\//, /digit-swap|text-morph/.test(file) ? "lib/" : "")
    .replace(/^lib\/sounds\//, "sounds/")
    .replace(/^lib\/hooks\//, "lib/")
  if (target.includes("..") || !/^(lib\/|sounds\/)?[\w-]+\.tsx?$/.test(target)) {
    throw new Error(`Unexpected file: ${file}`)
  }
  return target
}

/** Left behind: their tooltip and what only it needs, and their `cn`. */
const isDropped = (file: string) =>
  /\/tooltip|use-hover-gesture|use-tap-gesture|merge-refs|dev-warn|\/touch\.|lib\/utils\./.test(`/${file}`)

/** A class list in this system's terms. */
function restyle(classes: string) {
  const has = (name: string) => classes.split(/\s+/).includes(name)
  // A control: its height is one of theirs. The thin parts inside stay round.
  const control = /(^|\s)(h-8|h-9|h-10|size-8|size-9|size-10)(\s|$)/.test(classes)
  const outlined = has("border-border") && has("hover:bg-muted/60")

  return classes
    // The focus outline is components/arc/foundation.css's.
    .replace(/(?<=^|\s)focus-visible:ring-inset(?=\s|$)/g, "[--focus-outline-offset:-3px]")
    .replace(/(?<=^|\s)focus-visible:ring-primary-foreground\/60(?=\s|$)/g, "[--focus-outline:var(--primary-foreground)]")
    .replace(/(?<=^|\s)focus-visible:(outline-none|ring-\S+)(?=\s|$)/g, "")
    .replace(/(?<=^|\s)peer-focus-visible:ring-2(?=\s|$)/g, "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus")
    .replace(/(?<=^|\s)peer-focus-visible:ring-\S+(?=\s|$)/g, "")
    // Corners and sizes.
    .replace(/(?<=^|\s)rounded-(full|2xl)(?=\s|$)/g, (match) => (control || has("rounded-2xl") ? "rounded-md" : match))
    .replace(/(?<=^|\s)h-(9|10)(?=\s|$)/g, "h-9.5 pointer-coarse:h-11")
    .replace(/(?<=^|\s)h-8(?=\s|$)/g, "h-8 pointer-coarse:h-10")
    .replace(/(?<=^|\s)w-9(?=\s|$)/g, "w-9.5 pointer-coarse:w-11")
    .replace(/(?<=^|\s)w-8(?=\s|$)/g, "w-8 pointer-coarse:w-10")
    .replace(/(?<=^|\s)size-(9|10)(?=\s|$)/g, "size-9.5 pointer-coarse:size-11")
    .replace(/(?<=^|\s)text-\[11px\](?=\s|$)/g, "text-2xs")
    .replace(/(?<=^|\s)text-\[13px\](?=\s|$)/g, "text-sm")
    .replace(/(?<=^|\s)font-semibold(?=\s|$)/g, "font-medium")
    // Colors.
    .replace(/(?<=^|\s)border-border(?=\s|$)/g, outlined ? "border-control bg-card" : "border-control")
    .replace(/(?<=^|\s)hover:bg-muted\/60(?=\s|$)/g, outlined ? "hover:border-control-hover-border hover:bg-control-hover" : "hover:bg-control-hover")
    .replace(/(?<=^|\s)border-border-strong(?=\s|$)/g, "border-input")
    .replace(/(?<=^|\s)bg-background(?=\s|$)/g, "bg-card")
    .replace(/(?<=^|\s)hover:bg-primary\/90(?=\s|$)/g, "hover:bg-primary-hover")
    // The accent can be too light to read on its own tint; its link shade never is.
    .replace(/(?<=^|\s)text-primary(?=\s|$)/g, "text-link")
    .replace(/(?<=^|\s)((?:hover:)?)text-rose-500(?=\s|$)/g, "$1text-rose-600")
    .replace(/(?<=^|\s)text-emerald-500(?=\s|$)/g, "text-success-foreground")
    .replace(/(?<=^|\s)text-amber-500(?=\s|$)/g, "text-warning-foreground")
    .replace(/ {2,}/g, " ")
    .trim()
}

type Fix = [from: string | RegExp, to: string]

/** It plays its own sounds, so the interface has none to add (lib/interface-sounds.ts). */
const ownSounds = (state: string): Fix => [state, `${state} data-sound="off"`]

/** What one file needs besides the lists above. */
const FIXES: Record<string, Fix[]> = {
  // Silent until a provider says otherwise, so one switch turns every sound on.
  "lib/sound.tsx": [
    ["const SoundContext = createContext<SoundSettings & { depth: number }>({\n  enabled: true,", "const SoundContext = createContext<SoundSettings & { depth: number }>({\n  enabled: false,"],
    [/Without a provider, sounds play at\n \* full volume\./, "Without a provider, nothing plays by\n * itself; only a call to `sound.play()` does."],
  ],
  // Dialogs, menus and tooltips share 50 (docs/guide.md, "Layers"); the last on the page is on top.
  "confetti.tsx": [['zIndex: "250"', 'zIndex: "50"']],
  // The buttons inside follow the corner around them.
  "add-to-cart.tsx": [["inline-flex size-8 shrink-0 items-center justify-center rounded-md", "inline-flex size-8 shrink-0 items-center justify-center rounded-(--radius-row)"]],
  "delete-button.tsx": [["size-7 shrink-0 items-center justify-center rounded-full", "size-7 shrink-0 items-center justify-center rounded-(--radius-row)"]],
  "resend-button.tsx": [["absolute -inset-px rounded-full bg-primary/15", "absolute -inset-px rounded-md bg-primary/15"]],
  // The ring around it is its progress, so this one stays round.
  "back-to-top.tsx": [["justify-center rounded-md bg-card", "justify-center rounded-full bg-card shadow-popover"]],
  // What it folds into is as wide as it's high.
  "download-button.tsx": [["const ROUND = 40;", "const ROUND = 38;"], ['"hover:bg-control-hover"', '"hover:border-control-hover-border hover:bg-control-hover"']],
  // Half their size back, so they start from the middle of the button.
  "share-button.tsx": [ownSounds("aria-expanded={open}"), ['"border-control bg-muted text-foreground"', '"border-control bg-card text-foreground hover:bg-control-hover"'], ["-mt-5 -ml-5 inline-flex size-9.5 pointer-coarse:size-11", "-mt-4.75 -ml-4.75 inline-flex size-9.5 pointer-coarse:-mt-5.5 pointer-coarse:-ml-5.5 pointer-coarse:size-11"]],
  "mute-toggle.tsx": [ownSounds("aria-pressed={muted}"), ["rounded-md border border-control transition-colors", "rounded-md border border-control bg-card transition-colors"], ['"hover:bg-control-hover"', '"hover:border-control-hover-border hover:bg-control-hover"']],
  "notification-bell.tsx": [["border border-control text-foreground", "border border-control bg-card text-foreground"], ['"hover:bg-control-hover"', '"hover:border-control-hover-border hover:bg-control-hover"']],
  "follow-button.tsx": [ownSounds("aria-pressed={following}"), ["border-control bg-transparent text-foreground", "border-control bg-card text-foreground"]],
  "refresh-button.tsx": [["selectSound }", "refreshSound }"], ["./sounds/select", "./sounds/refresh"], ["useSound(selectSound", "useSound(refreshSound"], ['"border-control text-muted-foreground"', '"border-control bg-card text-muted-foreground"']],
  "poll-vote.tsx": [ownSounds("aria-pressed={mine}"), ["overflow-hidden rounded-md border px-3", "overflow-hidden rounded-md border bg-card px-3"], ['"bg-primary/15" : "bg-muted"', '"bg-primary/15" : "bg-foreground/6"']],
  "bookmark-button.tsx": [ownSounds("aria-pressed={saved}")],
  "task-check.tsx": [ownSounds('type="checkbox"')],
  "pin-button.tsx": [ownSounds("aria-pressed={pinned}")],
  "upvote-button.tsx": [ownSounds("aria-pressed={voted}")],
  // The kit has a sound made for each of these.
  "like-button.tsx": [
    ownSounds("aria-pressed={liked}"),
    ['import { tapSound } from "./sounds/tap";', 'import { heartSound } from "./sounds/heart";\nimport { tapSound } from "./sounds/tap";'],
    ["const play = useSound(tapSound, { enabled: sound });", "const playLike = useSound(heartSound, { enabled: sound });\n  const playUnlike = useSound(tapSound, { enabled: sound });"],
    ["play({ pitch: next ? 1.2 : 0.85 });", "if (next) playLike();\n        else playUnlike({ pitch: 0.85 });"],
  ],
  "lock-toggle.tsx": [
    ownSounds("aria-pressed={locked}"),
    ['import { pressSound } from "./sounds/press";', 'import { lockSound } from "./sounds/lock";'],
    ['import { tapSound } from "./sounds/tap";', 'import { unlockSound } from "./sounds/unlock";'],
    ["useSound(pressSound", "useSound(lockSound"],
    ["useSound(tapSound", "useSound(unlockSound"],
  ],
  "send-button.tsx": [
    ['import { navigateSound } from "./sounds/navigate";', 'import { sendSound } from "./sounds/send";'],
    ["useSound(navigateSound", "useSound(sendSound"],
  ],
  // Failing is said in this system's red, not in rose.
  "status-icon.tsx": [["text-rose-600", "text-destructive"]],
}

function transform(target: string, source: string) {
  const up = target.includes("/") ? "../" : "./"
  let code = source
    // Which page a shared file came from depends on the item it was fetched with.
    .replace(/^\/\/ beui\.dev\/.*\n/m, "")
    .replace(/import \{ cn \} from "@\/lib\/utils";/, 'import { cn } from "cn";')
    .replace(/from "@\/([^"]+)"/g, (_, file: string) => `from "${up}${file === "components/motion/tooltip" ? "lib/tooltip" : targetOf(`${file}.ts`).slice(0, -3)}"`)
    .replaceAll('from "../sounds/engine"', target.startsWith("sounds/") ? 'from "./engine"' : 'from "../sounds/engine"')

  const icons = code.match(/import \{([^}]*)\} from "lucide-react";/)
  if (icons) {
    const names = icons[1].split(",").map((name) => name.trim()).filter(Boolean)
    for (const name of names) {
      if (!SOLAR[name]) {
        throw new Error(`${target} uses ${name}; add the Solar icon for it to SOLAR`)
      }
      code = code.replace(new RegExp(`<${name}(?=[\\s/>])`, "g"), `<${SOLAR[name]}`)
    }
    const list = names.map((name) => SOLAR[name]).toSorted().join(", ")
    code = code.replace(icons[0], `import { ${list} } from "@solar-icons/react/linear";`)
  }

  if (target.endsWith(".tsx")) {
    code = code
      // Lists of classes only: the text of messages, colors and paths has none of these.
      .replace(/"([^"\n]*)"/g, (match, text: string) =>
        /(^|\s)([\w-]+:)*(rounded-|text-|bg-|border|h-|w-|size-|focus-visible:|peer-|font-)/.test(text) ? `"${restyle(text)}"` : match
      )
      .replace(/ sound = false,/g, " sound = true,")
      .replace(/Off by default; a `SoundProvider` can mute it app-wide\./g, "Heard only while sounds are on; `false` keeps this one quiet.")
  }
  for (const [from, to] of FIXES[target] ?? []) {
    if (code.search(typeof from === "string" ? RegExp(RegExp.escape(from)) : from) === -1) {
      throw new Error(`${target} changed upstream; update FIXES for: ${from}`)
    }
    code = typeof from === "string" ? code.replaceAll(from, to) : code.replace(from, to)
  }
  return code
}

const items = await Promise.all(
  [...INTERACTIONS, "sound-kit"].map(async (name) => JSON.parse(await get(`${ORIGIN}/r/${name}.json`)) as Item)
)
const written = new Map<string, string>()
for (const { files } of items) {
  for (const file of files) {
    if (isDropped(file.path)) continue
    const target = targetOf(file.path)
    const code = transform(target, file.content)
    if (written.has(target) && written.get(target) !== code) {
      throw new Error(`Two versions of ${target}`)
    }
    written.set(target, code)
  }
}

const unused = Object.keys(FIXES).filter((target) => !written.has(target))
if (unused.length > 0) throw new Error(`FIXES names files beUI no longer has: ${unused.join(", ")}`)

written.set("LICENSE", await get("https://raw.githubusercontent.com/starc007/ui-components/main/LICENSE"))
if (!written.get("LICENSE")!.startsWith("MIT License")) throw new Error("beUI's license changed; read it before going on")
for (const file of OURS) {
  written.set(file, await Bun.file(path.join(OUT, file)).text())
}

/** Confetti is a function, which beUI's list of props leaves out. */
const CONFETTI = {
  name: "confetti()",
  props: [
    ["origin", "Element | { x: number; y: number }", "", "Where it starts: the middle of an element, or a point in the window. Without it, the middle of the window."],
    ["count", "number", "80", "How many pieces."],
    ["colors", "string[]", "", "What the pieces are made of. The accent and five others unless you say."],
    ["angle", "number", "90", "Which way it goes, in degrees. 90 is straight up, 0 to the right."],
    ["spread", "number", "70", "How wide it fans out, in degrees."],
    ["power", "number", "1", "How hard it's thrown: 0.5 is a small pop."],
  ],
}

const list = (text: string) => text.split("\n").filter((line) => line.startsWith("- ")).map((line) => line.slice(2).trim())

const docs = await Promise.all(
  INTERACTIONS.map(async (slug) => {
    const detail = JSON.parse(await get(`${ORIGIN}/r/${slug}`)) as Detail
    const markdown = await get(`${ORIGIN}/r/${slug}.md`)
    const part = (heading: string) =>
      markdown.match(new RegExp(`\\n### ${heading}\\n([\\s\\S]*?)(?=\\n##)`))?.[1].trim() ?? ""
    const own = detail.props.filter(({ displayName }) => displayName.replace(/\B(?=[A-Z])/g, "-").toLowerCase() === slug)
    return [
      slug,
      {
        title: detail.name,
        description: detail.description,
        use: list(part("When to use it")),
        accessibility: part("Accessibility").split(/(?<=\.) (?=[A-Z])/).filter(Boolean),
        api: slug === "confetti" ? [CONFETTI] : own.map(({ displayName, props }) => ({
          name: displayName,
          props: props.map(({ name, type, required, defaultValue, description }) => [
            required ? `${name} (required)` : name,
            type,
            name === "sound" ? "true" : (defaultValue ?? ""),
            (description ?? "")
              .replace(/ Default: [^.]*$/, "")
              .replace("Off by default; a `SoundProvider` can mute it app-wide.", "Heard only while sounds are on; `false` keeps this one quiet."),
          ]),
        })),
      },
    ] as const
  })
)

// Only now that every file is ready: a failed sync leaves the folder alone.
await rm(OUT, { recursive: true, force: true })
for (const [target, content] of written) {
  const file = path.join(OUT, target)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, content)
}
await writeFile(API_FILE, `${JSON.stringify(Object.fromEntries(docs), null, 1)}\n`)

console.log(`${INTERACTIONS.length} interactions, ${written.size} files.`)
