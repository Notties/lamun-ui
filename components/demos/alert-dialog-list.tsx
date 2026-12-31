import { FileTextIcon, TrashBinTrashIcon } from "@solar-icons/react/linear"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

const files = ["Stock count, August", "Stock count, September", "Old price list"]

export default function AlertDialogListDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">
          <TrashBinTrashIcon data-icon="inline-start" />
          Delete 3 files
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete these 3 files?</AlertDialogTitle>
          <AlertDialogDescription>
            They stay in the bin for 30 days.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <ul className="divide-y rounded-lg text-sm ring-1 ring-border">
          {files.map((file) => (
            <li key={file} className="flex items-center gap-2 px-3 py-2.5">
              <FileTextIcon className="size-4 text-icon" />
              {file}
            </li>
          ))}
        </ul>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
