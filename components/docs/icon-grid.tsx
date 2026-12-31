"use client"

import {
  AddIcon,
  AddSquareIcon,
  AltArrowDownIcon,
  AltArrowLeftIcon,
  AltArrowRightIcon,
  AltArrowUpIcon,
  ArchiveIcon,
  ArrowRightUpIcon,
  BellIcon,
  BookmarkIcon,
  CalendarIcon,
  ChatSquareIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronsUpDownIcon,
  ClockCircleIcon,
  CloseCircleIcon,
  CloseIcon,
  CodeIcon,
  CopyIcon,
  DangerTriangleIcon,
  DownloadMinimalisticIcon,
  EyeIcon,
  FileTextIcon,
  FilterIcon,
  FlagIcon,
  FolderIcon,
  GlobalIcon,
  HomeIcon,
  ImportIcon,
  InboxIcon,
  InfoCircleIcon,
  LayersIcon,
  LinkIcon,
  LoaderIcon,
  LockIcon,
  MagnifierIcon,
  MinusIcon,
  PaletteIcon,
  PanelLeftIcon,
  PenIcon,
  QuestionCircleIcon,
  SettingsIcon,
  ShareIcon,
  SortIcon,
  SparklesIcon,
  StarIcon,
  TagIcon,
  TextFormatIcon,
  TranslateIcon,
  TrashBinTrashIcon,
  UploadMinimalisticIcon,
  UserIcon,
  UsersGroupRoundedIcon,
} from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { toast } from "@/components/ui/toast"

const icons = {
  HomeIcon,
  InboxIcon,
  MagnifierIcon,
  SettingsIcon,
  BellIcon,
  CalendarIcon,
  FileTextIcon,
  FolderIcon,
  PenIcon,
  TrashBinTrashIcon,
  CopyIcon,
  LinkIcon,
  ShareIcon,
  LockIcon,
  GlobalIcon,
  UserIcon,
  UsersGroupRoundedIcon,
  StarIcon,
  BookmarkIcon,
  TagIcon,
  FlagIcon,
  ClockCircleIcon,
  ChatSquareIcon,
  SparklesIcon,
  AddIcon,
  AddSquareIcon,
  MinusIcon,
  CheckIcon,
  CloseIcon,
  AltArrowDownIcon,
  AltArrowUpIcon,
  AltArrowLeftIcon,
  AltArrowRightIcon,
  ChevronsUpDownIcon,
  ArrowRightUpIcon,
  PanelLeftIcon,
  FilterIcon,
  SortIcon,
  EyeIcon,
  DownloadMinimalisticIcon,
  UploadMinimalisticIcon,
  ImportIcon,
  ArchiveIcon,
  CodeIcon,
  TextFormatIcon,
  TranslateIcon,
  PaletteIcon,
  LayersIcon,
  InfoCircleIcon,
  QuestionCircleIcon,
  DangerTriangleIcon,
  CheckCircleIcon,
  CloseCircleIcon,
  LoaderIcon,
}

function IconGrid() {
  const t = useTranslations("code")

  async function copy(name: string) {
    try {
      await navigator.clipboard.writeText(
        `import { ${name} } from "@solar-icons/react/linear"`
      )
      toast.success(t("copiedImport", { name }))
    } catch {
      toast.error(t("failed"))
    }
  }

  return (
    <div className="grid grid-cols-3 gap-1 sm:grid-cols-5 md:grid-cols-6">
      {Object.entries(icons).map(([name, Icon]) => (
        <button
          key={name}
          type="button"
          onClick={() => copy(name)}
          className="flex flex-col items-center gap-2 rounded-lg px-1 py-3 text-icon transition-colors hover:bg-accent hover:text-foreground"
        >
          <Icon className="size-5" />
          <span className="w-full truncate text-center text-2xs text-muted-foreground">
            {name.replace(/Icon$/, "")}
          </span>
        </button>
      ))}
    </div>
  )
}

export { IconGrid }
