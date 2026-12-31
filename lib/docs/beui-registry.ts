// The interactions vendored from beUI (components/beui): navigation, search and
// their pages come from these entries. Props, usage and accessibility notes are
// in beui-api.json. After `bun run sync:beui` brings a new one, add it here with
// a demo.

import {
  AltArrowUpIcon,
  ArrowUpIcon,
  BagIcon,
  BellRingIcon,
  BookmarkIcon,
  CheckCircleIcon,
  CheckReadIcon,
  CheckSquareIcon,
  ChecklistMinimalisticIcon,
  ConfettiIcon,
  CursorClickIcon,
  DownloadMinimalisticIcon,
  HandIcon,
  HeartIcon,
  LetterUnreadIcon,
  LockKeyholeIcon,
  PinIcon,
  PlaneIcon,
  RefreshIcon,
  ShareIcon,
  TrashBinTrashIcon,
  UserPlusRoundedIcon,
  VolumeCrossIcon,
} from "@solar-icons/react/linear"

import { INTERACTIONS, type ArcEntry } from "@/lib/docs/arc-registry"

const entry = (slug: string, title: string, icon: ArcEntry["icon"], description: string): ArcEntry => ({
  slug,
  title,
  icon,
  category: INTERACTIONS,
  description,
  demos: [{ name: `${slug}-demo`, title: "Example" }],
  source: `components/beui/${slug}.tsx`,
  page: `https://beui.dev/micro-interactions/${slug}`,
  status: "new",
})

export const beuiComponents: ArcEntry[] = [
  entry("add-to-cart", "Add to Cart", BagIcon, "An add button that turns into a quantity stepper once something is in the cart."),
  entry("back-to-top", "Back to Top", ArrowUpIcon, "A way back up that shows how far down the page you are."),
  entry("bookmark-button", "Bookmark Button", BookmarkIcon, "Save something for later: a ribbon drops into the bookmark and the label turns to Saved."),
  entry("clap-button", "Clap Button", HandIcon, "Applause people can give more than once, by pressing again or holding."),
  entry("click-burst", "Click Burst", CursorClickIcon, "A small burst of stars from the point of a click, around any control."),
  entry("confetti", "Confetti", ConfettiIcon, "A burst of paper for something worth celebrating, called like a toast."),
  entry("delete-button", "Delete Button", TrashBinTrashIcon, "A bin that asks once more in place, then shows the delete running and done."),
  entry("download-button", "Download Button", DownloadMinimalisticIcon, "A download button that is its own progress bar."),
  entry("follow-button", "Follow Button", UserPlusRoundedIcon, "Follow someone, and stop from the same button."),
  entry("like-button", "Like Button", HeartIcon, "A heart that fills with a small burst while its count rolls up."),
  entry("lock-toggle", "Lock Toggle", LockKeyholeIcon, "A padlock that closes and opens, for keeping something from being changed."),
  entry("message-status", "Message Status", CheckReadIcon, "Where a message is: sending, sent, delivered or read."),
  entry("mute-toggle", "Mute Toggle", VolumeCrossIcon, "A speaker that folds its waves away when it's muted."),
  entry("notification-bell", "Notification Bell", BellRingIcon, "A bell that swings when something new comes in, with the unread count on it."),
  entry("pin-button", "Pin Button", PinIcon, "Keep an item at the top: the pin lifts, then drops into place."),
  entry("poll-vote", "Poll Vote", ChecklistMinimalisticIcon, "A one-question poll whose options fill up with the result once you vote."),
  entry("refresh-button", "Refresh Button", RefreshIcon, "Fetch the latest: the arrow spins while it loads and lands on Updated."),
  entry("resend-button", "Resend Button", LetterUnreadIcon, "Send a code again, in a button that counts down until it can."),
  entry("send-button", "Send Button", PlaneIcon, "A paper plane takes off as the message goes, then it says Sent."),
  entry("share-button", "Share Button", ShareIcon, "One button that fans out into a few ways to share."),
  entry("status-icon", "Status Icon", CheckCircleIcon, "One icon that moves from working to done, needs a look or failed, without swapping."),
  entry("task-check", "Task Check", CheckSquareIcon, "A to-do row: the box fills and a pen strikes the text through."),
  entry("upvote-button", "Upvote Button", AltArrowUpIcon, "Vote for something: the button fills from below and the count rolls up."),
]

/** When something else fits better. beUI's pages don't say, so these are ours. */
export const beuiAvoid: Record<string, string[]> = {
  "add-to-cart": [
    "For a quantity in a form, where people type numbers, use Number Field.",
  ],
  "back-to-top": [
    "On a page that's only a screen or two long. It would cover something for nothing.",
  ],
  "bookmark-button": [
    "For keeping something at the top of its own list, use Pin Button.",
  ],
  "clap-button": [
    "In a tool people work in. When one answer per person counts, use Like Button or Upvote Button.",
  ],
  "click-burst": [
    "On something people press all day. A burst is for the few clicks that finish something.",
  ],
  "confetti": [
    "For everyday saves, use a toast. Confetti means something only while it's rare.",
  ],
  "delete-button": [
    "When people need to read what they're about to lose, use Alert Dialog.",
    "For a delete with a label, or one that can be undone from the button, use Confirm Morph.",
  ],
  "download-button": [
    "When nobody can tell how far along it is, use a Button with a Spinner.",
  ],
  "follow-button": [
    "For picking people in a form, use Multi Select.",
  ],
  "like-button": [
    "When there's more than one way to react, use Reactions.",
  ],
  "lock-toggle": [
    "For a setting that has nothing to do with locking, use Switch.",
  ],
  "message-status": [
    "For a job with a result, such as a sync or an upload, use Status Icon.",
  ],
  "mute-toggle": [
    "For turning off this system's own sounds, use `SoundToggle` from `components/ui/sound`: it remembers the choice.",
  ],
  "notification-bell": [
    "For the list that opens from it, use Notification Center.",
  ],
  "pin-button": [
    "For saving something to read later, use Bookmark Button.",
  ],
  "poll-vote": [
    "For an answer that's sent with a form, use Radio Group or Radio Cards.",
  ],
  "refresh-button": [
    "When the data keeps itself fresh. Say when it was last updated instead.",
  ],
  "resend-button": [
    "For an action that can always be repeated, use Button.",
  ],
  "send-button": [
    "For sending a form that can come back with errors, use a Button and show them at the fields. This one only goes back to Send when it fails, so tell people why in a toast.",
  ],
  "share-button": [
    "For more than four actions, or ones that need a description, use Dropdown Menu.",
  ],
  "status-icon": [
    "For a status that doesn't change while people look at it, use Badge.",
  ],
  "task-check": [
    "For options in a form, use Checkbox. A line through the text means done, not picked.",
  ],
  "upvote-button": [
    "When it's about liking something, not ranking it, use Like Button.",
  ],
}

export function getBeuiComponent(slug: string) {
  return beuiComponents.find((component) => component.slug === slug)
}
