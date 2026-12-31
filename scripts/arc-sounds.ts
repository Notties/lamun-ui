// What Arc's components say about their sounds where no state for screen
// readers does (lib/interface-sounds.ts reads those by itself): copying,
// dragging, swiping, and steps that end by themselves. arc-fixes.ts applies
// these with its own edits. What each comes to is on the Sound page, from
// lib/docs/component-sounds.ts.

type Edit = [from: string | RegExp, to: string]

/** Every slider, or none: these are cursors and dividers, without steps to hear. */
const QUIET_SLIDER: Edit = [/role="slider"/g, 'role="slider" data-sound="off"']

export const sounds: Record<string, Edit[]> = {
  // Actions
  "copy-button.tsx": [["data-copy-state={state}", 'data-copy-state={state} data-sound="copy"']],
  "action-swap.tsx": [
    ['<Button {...props} type={props.type ?? "button"}', '<Button data-sound="tap" {...props} data-sound-state={phase.kind === "failed" ? "error" : undefined} type={props.type ?? "button"}'],
  ],
  "confirm-morph.tsx": [
    ["data-tone={tone} data-mode={confirmMode}", 'data-tone={tone} data-mode={confirmMode} data-sound-state={state === "confirming" ? "tap" : state === "done" ? (tone === "danger" ? "delete" : "success") : state === "error" ? "error" : undefined}'],
  ],
  "hold-to-confirm.tsx": [["aria-disabled={done || undefined}", 'aria-disabled={done || undefined} data-sound-state={done ? "success" : undefined}']],
  "reactions.tsx": [
    ["aria-pressed={reacted.has(item.id)}", 'aria-pressed={reacted.has(item.id)} data-sound={reacted.has(item.id) ? "tap" : "pop"}'],
    ["aria-pressed={reaction.reacted}", 'aria-pressed={reaction.reacted} data-sound={reaction.reacted ? "tap" : "pop"}'],
  ],
  "swipe-actions.tsx": [
    ["<motion.li ref={rowRef}", '<motion.li ref={rowRef} data-sound-state={openId === id ? "swipe" : undefined}'],
    ['data-tone={action.tone ?? "neutral"}', 'data-tone={action.tone ?? "neutral"} data-sound={action.tone === "danger" ? "delete" : "select"}'],
  ],
  // Inputs
  "calendar.tsx": [
    ['role="gridcell"', 'role="gridcell" data-sound="select"'],
    ["className={styles.todayButton}", 'className={styles.todayButton} data-sound="tick"'],
    [/className=\{styles\.navButton\}/g, 'className={styles.navButton} data-sound="tick"'],
  ],
  "date-range-picker.tsx": [
    ["className={styles.day} data-date={key}", 'className={styles.day} data-sound="select" data-date={key}'],
    [/className=\{styles\.navButton\}/g, 'className={styles.navButton} data-sound="tick"'],
  ],
  "color-picker.tsx": [QUIET_SLIDER],
  "file-dropzone.tsx": [["className={styles.remove}", 'className={styles.remove} data-sound="delete"']],
  "inline-edit.tsx": [["data-phase={phase}", 'data-phase={phase} data-sound-state={phase === "saved" ? "success" : phase === "failed" ? "error" : undefined}']],
  "otp-input.tsx": [['data-invalid={error ? "true" : undefined}', 'data-invalid={error ? "true" : undefined} data-sound-state={error ? "buzz" : undefined}']],
  "password-field.tsx": [["aria-pressed={visible}", 'aria-pressed={visible} data-sound={visible ? "tap" : "reveal"}']],
  "password-strength.tsx": [["aria-pressed={revealed}", 'aria-pressed={revealed} data-sound={revealed ? "tap" : "reveal"}']],
  // It can be dragged across, so it's the rating that is heard, not the press.
  "rating.tsx": [
    ["aria-checked={currentValue === next}", 'aria-checked={currentValue === next} data-sound="off"'],
    ["data-rated={displayValue > 0 || undefined}", "data-rated={displayValue > 0 || undefined} data-sound-state={currentValue ? `star ${currentValue}` : undefined}"],
  ],
  // Tags come and go by typing too.
  "tag-input.tsx": [
    ["return <div className={styles.field}>", 'return <div className={styles.field} data-sound-state={/^(Added|Removed) /.test(notice) ? `${notice.startsWith("Added") ? "pop" : "delete"} ${notice}` : undefined}>'],
  ],
  // Display
  "card-stack.tsx": [['aria-roledescription="card stack"', 'aria-roledescription="card stack" data-sound-state={`swipe ${history.length}`}']],
  // What it announces is what somebody chose, not where it went by itself.
  "carousel.tsx": [
    ["<section ref={rootRef}", "<section ref={rootRef} data-sound-state={announcement ? `swipe ${announcement}` : undefined}"],
    ['role="tab" className={styles.tab}', 'role="tab" data-sound="off" className={styles.tab}'],
  ],
  "chat-thread.tsx": [
    ["data-ready={ready || undefined}", "data-ready={ready || undefined} data-sound-state={sent ? `send ${sent}` : undefined}"],
    ["aria-pressed={!!reaction.mine}", 'aria-pressed={!!reaction.mine} data-sound={reaction.mine ? "tap" : "pop"}'],
    ["aria-label={labels.addReaction}", 'aria-label={labels.addReaction} data-sound={open ? "off" : "open"}'],
    ["aria-label={labels.reactWith(emoji)}", 'aria-label={labels.reactWith(emoji)} data-sound="pop"'],
  ],
  "image-compare.tsx": [QUIET_SLIDER],
  "json-viewer.tsx": [
    ["onClick={event => { event.stopPropagation(); void run(); }}", 'data-sound="copy" onClick={event => { event.stopPropagation(); void run(); }}'],
    ["onClick={expandAll}", 'data-sound="expand" onClick={expandAll}'],
    ["onClick={collapseAll}", 'data-sound="collapse" onClick={collapseAll}'],
  ],
  "reorderable-list.tsx": [["data-lifted={raised || undefined}", 'data-lifted={raised || undefined} data-sound-state={raised ? "lift" : "drop"}']],
  // Charts: what the pointer reads is seen.
  "bar-chart.tsx": [QUIET_SLIDER],
  "brush-chart.tsx": [QUIET_SLIDER],
  "line-chart.tsx": [QUIET_SLIDER],
  "sparkline.tsx": [['role: "slider",', 'role: "slider", "data-sound": "off",']],
  // Navigation
  "pagination.tsx": [
    [/className=\{styles\.step\}/g, 'className={styles.step} data-sound="navigate"'],
    ['key={number}', 'key={number} data-sound={currentPage === number ? "off" : "navigate"}'],
  ],
  "stepper.tsx": [["data-clickable={clickable || undefined}", 'data-clickable={clickable || undefined} data-sound={isCurrent ? "off" : "navigate"}']],
  // Feedback
  "announcement-bar.tsx": [
    ['aria-label="Previous announcement"', 'aria-label="Previous announcement" data-sound="swipe"'],
    ['aria-label="Next announcement"', 'aria-label="Next announcement" data-sound="swipe"'],
    ['aria-label="Dismiss"', 'aria-label="Dismiss" data-sound="dismiss"'],
  ],
  "cookie-consent.tsx": [
    [/onClick=\{\(\) => openPanel\(true\)\}/g, 'data-sound="open" onClick={() => openPanel(true)}'],
    ["onClick={() => closePanel(true)}", 'data-sound="close" onClick={() => closePanel(true)}'],
    [/onClick=\{\(\) => choose\(/g, 'data-sound="select" onClick={() => choose('],
  ],
  "onboarding-checklist.tsx": [["data-complete={allDone || undefined}", 'data-complete={allDone || undefined} data-sound-state={allDone ? "chime" : undefined}']],
}
