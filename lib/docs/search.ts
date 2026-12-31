import { defaultFilter } from "cmdk"

/**
 * How well a page fits what was typed, from 0 (hidden) to 1 (its name). The
 * name counts most, then its other words (search-words.ts), then letters of the
 * name in the right order: "dtpckr" finds Date Picker.
 */
export function pageScore(name: string, query: string, words = "") {
  const typed = query.trim().toLowerCase()
  const title = name.toLowerCase()
  const others = words.toLowerCase()

  if (!typed || title === typed) {
    return 1
  }
  if (title.startsWith(typed)) {
    return 0.9
  }
  if (title.includes(` ${typed}`)) {
    return 0.8
  }
  if (title.includes(typed)) {
    return 0.7
  }
  if (` ${others} `.includes(` ${typed} `)) {
    return 0.6
  }
  if (` ${others}`.includes(` ${typed}`)) {
    return 0.55
  }
  if (others.includes(typed)) {
    return 0.5
  }
  if (typed.split(/\s+/).every((word) => `${title} ${others}`.includes(word))) {
    return 0.4
  }
  return 0.3 * defaultFilter(name, typed)
}

/**
 * pageScore for a `Command` whose items have a page's name and words as their
 * keywords. It scores the headings of its groups as well, which have neither.
 */
export function pageFilter(value: string, query: string, [name = value, words]: string[] = []) {
  return pageScore(name, query, words)
}

/**
 * Whether a name or its other words contain what was typed, ignoring case and
 * the spaces around it. For the lists of components, which keep their order.
 */
export function matches(name: string, query: string, words = "") {
  return `${name} ${words}`.toLowerCase().includes(query.trim().toLowerCase())
}
