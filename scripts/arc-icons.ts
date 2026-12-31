// Arc draws its icons with Hugeicons. This system has one set, Solar, so
// sync-arc.ts swaps them by this list. A "bold/" name takes Solar's filled
// style, a "lib/" name one of our own in components/arc/lib/icons.tsx.

const SOLAR: Record<string, string> = {
  Add01Icon: "AddIcon",
  Alert02Icon: "DangerTriangleIcon",
  AlertCircleIcon: "DangerCircleIcon",
  ArchiveIcon: "ArchiveIcon",
  ArchiveRestoreIcon: "ArchiveUpIcon",
  ArrowDown01Icon: "AltArrowDownIcon",
  ArrowDown02Icon: "ArrowDownIcon",
  ArrowExpand02Icon: "MaximizeIcon",
  ArrowLeft01Icon: "AltArrowLeftIcon",
  ArrowLeft02Icon: "ArrowLeftIcon",
  ArrowRight01Icon: "AltArrowRightIcon",
  ArrowRight02Icon: "ArrowRightIcon",
  ArrowShrink02Icon: "MinimizeIcon",
  ArrowUp01Icon: "AltArrowUpIcon",
  ArrowUp02Icon: "ArrowUpIcon",
  ArrowUpRight01Icon: "ArrowRightUpIcon",
  Attachment01Icon: "PaperclipIcon",
  BellIcon: "BellIcon",
  BellOffIcon: "BellOffIcon",
  BellRingIcon: "BellRingIcon",
  BookOpenIcon: "NotebookMinimalisticIcon",
  BubbleChatIcon: "ChatRoundDotsIcon",
  Building02Icon: "Buildings2Icon",
  Calendar03Icon: "CalendarIcon",
  CallIcon: "PhoneIcon",
  Cancel01Icon: "CloseIcon",
  ChartIcon: "Chart2Icon",
  CircleDashedIcon: "CircleDashedIcon",
  CircleIcon: "CircleIcon",
  Clock01Icon: "ClockCircleIcon",
  ComputerIcon: "MonitorIcon",
  CookieIcon: "CookieIcon",
  Copy01Icon: "CopyIcon",
  CreditCardIcon: "CardIcon",
  Delete02Icon: "TrashBinTrashIcon",
  Download01Icon: "DownloadMinimalisticIcon",
  DragDropVerticalIcon: "GripVerticalIcon",
  DropperIcon: "PipetteIcon",
  Eraser01Icon: "EraserIcon",
  File01Icon: "FileIcon",
  File02Icon: "FileTextIcon",
  FileCodeIcon: "FileCodeIcon",
  FileImageIcon: "FileImageIcon",
  FileTextIcon: "FileTextIcon",
  FileVideoIcon: "FileVideoCameraIcon",
  FileZipIcon: "FileZipIcon",
  FingerprintPatternIcon: "FingerprintIcon",
  Folder01Icon: "FolderIcon",
  FolderOpenIcon: "FolderOpenIcon",
  HashIcon: "HashtagIcon",
  Heading01Icon: "lib/Heading1Icon",
  Heading02Icon: "lib/Heading2Icon",
  Heading03Icon: "lib/Heading3Icon",
  KeyboardIcon: "KeyboardIcon",
  LayoutTable01Icon: "TableIcon",
  LeftToRightListBulletIcon: "ListUnorderedIcon",
  LeftToRightListNumberIcon: "ListOrderedIcon",
  Link02Icon: "LinkIcon",
  Loading03Icon: "LoaderIcon",
  LockIcon: "LockIcon",
  LockKeyIcon: "LockKeyholeIcon",
  Logout01Icon: "LogoutIcon",
  Mail01Icon: "LetterIcon",
  Megaphone01Icon: "MegaphoneIcon",
  MegaphoneIcon: "MegaphoneIcon",
  MinusSignIcon: "MinusIcon",
  Moon02Icon: "MoonIcon",
  MoreHorizontalIcon: "bold/MenuDotsIcon",
  Notification02Icon: "BellIcon",
  ParagraphIcon: "ParagraphIcon",
  PauseIcon: "PauseIcon",
  PenToolIcon: "PenToolIcon",
  PencilEdit02Icon: "PenIcon",
  PlayIcon: "PlayIcon",
  PresentationIcon: "PresentationGraphIcon",
  QuoteIcon: "QuoteIcon",
  Redo02Icon: "UndoRightRoundIcon",
  RotateCcwIcon: "RestartIcon",
  RotateCwIcon: "RestartIcon",
  Search01Icon: "MagnifierIcon",
  Settings01Icon: "SettingsIcon",
  SmilePlusIcon: "SmileCircleIcon",
  SourceCodeIcon: "CodeIcon",
  SourceCodeSquareIcon: "CodeSquareIcon",
  StarIcon: "StarIcon",
  StopIcon: "StopIcon",
  Sun03Icon: "Sun2Icon",
  SunCloud02Icon: "CloudSun2Icon",
  TextBoldIcon: "TextBoldIcon",
  TextItalicIcon: "TextItalicIcon",
  TextStrikethroughIcon: "TextCrossIcon",
  Tick02Icon: "CheckIcon",
  TickDouble02Icon: "CheckReadIcon",
  Undo02Icon: "UndoLeftRoundIcon",
  Unlink02Icon: "UnlinkIcon",
  UserGroupIcon: "UsersGroupRoundedIcon",
}

const IMPORT = /import \{([^}]*)\} from "@hugeicons\/core-free-icons";\n/

/** Imports Solar's icons in place of Hugeicons in one of Arc's files. */
export function swapIcons(file: string, source: string) {
  const line = source.match(IMPORT)
  if (!line) return source

  const old = line[1].split(",").map((item) => item.trim().split(" as "))
  const rest = source.replace(line[0], "")
  const locals = new Map<string, string>()
  const imports: Record<string, Set<string>> = {}
  for (const [name, alias] of old) {
    if (!SOLAR[name]) {
      throw new Error(`${file} uses ${name}; add the Solar icon for it to scripts/arc-icons.ts`)
    }
    const [icon, style = "linear"] = SOLAR[name].split("/").reverse()
    // The file may have a component of its own by that name.
    const taken = !old.some(([other]) => other === icon) && RegExp(`\\b${icon}\\b`).test(rest)
    const local = alias ?? (taken ? `Solar${icon}` : icon)
    if (!alias) locals.set(name, local)
    imports[style] ??= new Set()
    imports[style].add(local === icon ? icon : `${icon} as ${local}`)
  }

  const wrapper = source.match(/ from "([./]+\/lib\/icons)";/)?.[1]
  const lines = Object.entries(imports).map(([style, icons]) => {
    const from = style === "lib" ? wrapper : `@solar-icons/react/${style}`
    return `import { ${[...icons].join(", ")} } from "${from}";\n`
  })
  const [before, after] = source
    .split(line[0])
    .map((part) => part.replace(/\b\w+Icon\b/g, (name) => locals.get(name) ?? name))
  return before + lines.join("") + after
}
