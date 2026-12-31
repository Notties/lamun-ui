import type { SoundName } from "@/lib/interface-sounds"

// The Sound page: every sound with what it's for. Which component plays what is
// in component-sounds.ts.

export type DocSound = { name: SoundName; usage: string }

export const soundGroups: { heading: string; sounds: DocSound[] }[] = [
  {
    heading: "Presses and choices",
    sounds: [
      { name: "tap", usage: "A light press, or unchecking" },
      { name: "press", usage: "A solid press, for one main button" },
      { name: "select", usage: "Picking a tab, an option or a menu item" },
      { name: "toggleOn", usage: "Switching something on" },
      { name: "toggleOff", usage: "Switching something off" },
      { name: "switch", usage: "A shorter switch that sounds the same both ways" },
      { name: "check", usage: "Checking something off" },
      { name: "tick", usage: "One step of a counter, a slider or a picker" },
      { name: "type", usage: "A key on an on-screen keyboard" },
      { name: "whisper", usage: "The quietest one, for a hint" },
    ],
  },
  {
    heading: "Opening and moving",
    sounds: [
      { name: "open", usage: "A menu, a popover or a dialog opens" },
      { name: "close", usage: "It closes" },
      { name: "expand", usage: "A card or an accordion opens out" },
      { name: "collapse", usage: "It folds back" },
      { name: "reveal", usage: "Showing what was hidden, such as a password" },
      { name: "navigate", usage: "On to the next page or step" },
      { name: "swipe", usage: "A swipe or a carousel's slide" },
      { name: "dismiss", usage: "Throwing a message away" },
    ],
  },
  {
    heading: "Results",
    sounds: [
      { name: "success", usage: "Saved or done" },
      { name: "error", usage: "It didn't work" },
      { name: "warning", usage: "Something to look at before going on" },
      { name: "buzz", usage: "What was typed isn't accepted" },
      { name: "chime", usage: "A whole set of steps is finished" },
      { name: "burst", usage: "A celebration, with confetti" },
      { name: "coin", usage: "Money or points come in" },
      { name: "star", usage: "A favorite or a rating" },
      { name: "heart", usage: "A like" },
    ],
  },
  {
    heading: "Messages and alerts",
    sounds: [
      { name: "send", usage: "A message goes out" },
      { name: "receive", usage: "A reply comes in" },
      { name: "bubble", usage: "A chat bubble or a comment appears" },
      { name: "notify", usage: "Something new to know" },
      { name: "ping", usage: "Someone mentioned you" },
      { name: "bell", usage: "An alarm or a reminder" },
      { name: "pop", usage: "A small thing appears, such as a chip or a badge" },
      { name: "timer", usage: "Each second of a countdown" },
    ],
  },
  {
    heading: "Things in hand",
    sounds: [
      { name: "copy", usage: "Copied to the clipboard" },
      { name: "delete", usage: "Removed" },
      { name: "trash", usage: "Dropped in the bin" },
      { name: "lift", usage: "Picked up to be dragged" },
      { name: "drop", usage: "Put down" },
      { name: "snap", usage: "Clicked into place" },
      { name: "dock", usage: "A panel is pinned to the side" },
      { name: "refresh", usage: "The latest is here" },
      { name: "lock", usage: "Locked" },
      { name: "unlock", usage: "Unlocked" },
      { name: "connect", usage: "A device or an account is connected" },
      { name: "disconnect", usage: "It's disconnected" },
      { name: "camera", usage: "A photo is taken" },
      { name: "shutter", usage: "A quick shot, such as a screenshot" },
    ],
  },
]

export const soundRules = [
  "On until the person turns it off, with `SoundToggle` where they can find it. A page never makes a sound before it's used.",
  "Never the only sign. Whatever makes a sound also shows, because many people have theirs off or can't hear it.",
  "Sound is for what changed, not for every click. That's why a plain Button is silent; give the few that matter a `data-sound`.",
  "One sound for one meaning everywhere: `success` for done, `error` for not done.",
  "Don't put a sound on hover, on scrolling, or on anything that happens without the person, except a message meant for them.",
]
