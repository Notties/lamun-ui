import { expect, test } from "bun:test"

import { swapIcons } from "./arc-icons"

const from = (names: string) => `import { ${names} } from "@hugeicons/core-free-icons";\n`

test("swaps Arc's icons for Solar's, each from its own entry", () => {
  const source = `import { Icon } from "../lib/icons";
${from("Tick02Icon, Cancel01Icon as X, MoreHorizontalIcon, Heading01Icon")}<Icon icon={Tick02Icon} /><X /><Icon icon={MoreHorizontalIcon} /><Icon icon={Heading01Icon} />`

  expect(swapIcons("file.tsx", source)).toBe(`import { Icon } from "../lib/icons";
import { CheckIcon, CloseIcon as X } from "@solar-icons/react/linear";
import { MenuDotsIcon } from "@solar-icons/react/bold";
import { Heading1Icon } from "../lib/icons";
<Icon icon={CheckIcon} /><X /><Icon icon={MenuDotsIcon} /><Icon icon={Heading1Icon} />`)
})

test("keeps names apart that swap places or are taken in the file", () => {
  expect(swapIcons("file.tsx", `${from("File02Icon, FileTextIcon, Folder01Icon")}<FolderIcon /><Folder01Icon />`)).toBe(
    `import { FileTextIcon, FolderIcon as SolarFolderIcon } from "@solar-icons/react/linear";
<FolderIcon /><SolarFolderIcon />`
  )
})

test("stops at an icon that isn't on the list", () => {
  expect(() => swapIcons("file.tsx", from("RocketIcon"))).toThrow("file.tsx uses RocketIcon")
})
