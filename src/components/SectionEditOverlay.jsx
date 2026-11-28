import { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import SectionEditorPopup from './SectionEditorPopup'
import { getSectionLabel, getSectionSchema } from '../utils/sectionSchema'
import { builder } from '../i18n/builder'

// Every Showcase already tags its section wrappers with
// data-export-section (and its header with data-export-header) for the
// PDF exporter. Reusing those as the hover target is what lets this
// overlay reach all 18 templates without touching a single template file.
const SECTION_SELECTOR = '[data-export-section], [data-export-header]'

// One entry of a record-array section. Unlike the section attributes this
// one exists only for Direct Edit, and its value is always a formData
// index (templates map snapshot-relative indices through
// snapshot.sourceIndices), so it can go straight to the popup.
const ENTRY_SELECTOR = '[data-direct-edit-index]'

function resolveSectionKey(target) {
  const match = target.closest?.(SECTION_SELECTOR)

  if (!match) {
    return null
  }

  if (match.hasAttribute('data-export-section')) {
    return match.getAttribute('data-export-section')
  }

  // The header block is not a sectionOrder section; the schema models it
  // under the synthetic key "identity".
  return 'identity'
}

function sectionSelectorFor(sectionKey) {
  // identity is synthetic — it is the header block, which carries
  // data-export-header rather than a data-export-section of its own.
  return sectionKey === 'identity'
    ? '[data-export-header]'
    : `[data-export-section="${sectionKey}"]`
}

// Where each section's pencil goes (1.6.53). Inside the section's
// top-right corner it covered whatever the template puts there (the About
// heading's "Profile" pill, a date), so it now hangs just outside that
// corner when the spot is free: inside the preview, and clear of every
// other section (a main-column section's outside spot can be the
// sidebar). Otherwise it stays inside the corner. The gap and size match
// .direct-edit-pencil--outside in direct-edit-popup.css.
const PENCIL_GAP = 6
const PENCIL_SIZE = 28

// The box of a section's first line of text: its heading, wherever the
// template puts it inside the section and whatever element it is (an
// <h2>, a sidebar <p>, a title after an icon). Buttons and screen-reader
// text are skipped.
function firstTextLineRect(section) {
  const walker = section.ownerDocument.createTreeWalker(section, NodeFilter.SHOW_TEXT)
  const range = section.ownerDocument.createRange()

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent.trim() || node.parentElement.closest('button, .sr-only')) {
      continue
    }

    range.selectNodeContents(node)
    const line = [...range.getClientRects()].find((rect) => rect.width > 0 && rect.height > 0)

    if (line) {
      return line
    }
  }

  return null
}

function placePencils(container, sectionKeys) {
  const parent = container?.parentElement

  if (!parent) {
    return []
  }

  const base = container.getBoundingClientRect()
  const found = sectionKeys
    .map((sectionKey) => {
      const section = parent.querySelector(sectionSelectorFor(sectionKey))
      return [sectionKey, section?.getBoundingClientRect(), section]
    })
    .filter(([, rect]) => rect)

  return found.map(([sectionKey, rect, section]) => {
    // Level with the section's heading (1.6.64): centred on its first line
    // of text, which sits at a different depth in every template, rather
    // than at the section box's top. A heading on the section's top edge
    // puts it a few px above the box, never above the preview. The
    // header's pencil keeps to its corner, beside the name and contact
    // block as a whole.
    const line = sectionKey === 'identity' ? null : firstTextLineRect(section)
    const top = line
      ? Math.max(base.top, line.top + line.height / 2 - PENCIL_SIZE / 2)
      : rect.top
    const spot = {
      left: rect.right + PENCIL_GAP,
      right: rect.right + PENCIL_GAP + PENCIL_SIZE,
      top,
      bottom: top + PENCIL_SIZE,
    }
    const outside = spot.right <= base.right && !found.some(([otherKey, other]) => (
      otherKey !== sectionKey
      && other.left < spot.right && other.right > spot.left
      && other.top < spot.bottom && other.bottom > spot.top
    ))

    return { sectionKey, top: top - base.top, right: rect.right - base.left, outside }
  })
}

export default function SectionEditOverlay({
  formData,
  dispatchFormData,
  templateConfig,
  locale,
  // Filled with { openSectionFromNav(sectionKey) → boolean } for the builder's nav
  // rail, which lives outside this component.
  apiRef = null,
  // Passed through to the popup, which hides its column control in ATS
  // mode (the ATS layout is a single column).
  atsFriendlyMode = false,
}) {
  const containerRef = useRef(null)
  const popupAnchorRef = useRef(null)
  const [hovered, setHovered] = useState(null)
  const [hoveredEntry, setHoveredEntry] = useState(null)
  const [openSectionKey, setOpenSectionKey] = useState(null)
  // The entry an entry pencil opened the popup on, or null when it was
  // opened for the whole section. Its top is captured at click time so the
  // popup opens beside that entry rather than at the section's top, which
  // on a long Experience list can be a whole screen above it.
  const [focusEntry, setFocusEntry] = useState(null)
  const [popupPosition, setPopupPosition] = useState(null)
  // Editable sections in DOM order, used only to render the keyboard
  // triggers below. Derived from the same attributes the pointer path
  // uses, so it stays template-agnostic.
  const [sections, setSections] = useState([])
  // Where every section's always-visible pencil sits, in the same
  // container coordinates as `hovered` (see measure below).
  const [pencils, setPencils] = useState([])

  // Measured in container coordinates (sectionRect - containerRect), not
  // viewport coordinates: the overlay and the preview scroll together, so
  // this offset is scroll-invariant and needs no scroll listener.
  const measure = useCallback((element, sectionKey) => {
    const container = containerRef.current

    if (!container || !element) {
      return null
    }

    const base = container.getBoundingClientRect()
    const rect = element.getBoundingClientRect()

    return {
      sectionKey,
      top: rect.top - base.top,
      left: rect.left - base.left,
      right: rect.right - base.left,
      width: rect.width,
    }
  }, [])

  // The lookup goes through the HOST's parent: containerRef points at
  // .direct-edit-overlay-host, which only ever contains the overlay's own
  // chrome, never a [data-export-section].
  const findSectionElement = useCallback(
    (sectionKey) =>
      containerRef.current?.parentElement?.querySelector(sectionSelectorFor(sectionKey)) ?? null,
    [],
  )

  // Shared by the keyboard triggers: point the pencil at a section
  // without a pointer ever touching it.
  const focusSection = useCallback(
    (sectionKey) => {
      const measured = measure(findSectionElement(sectionKey), sectionKey)

      if (measured) {
        setHovered(measured)
      }

      return measured
    },
    [findSectionElement, measure],
  )

  // The listener goes on the PARENT (.direct-edit-preview), not on this
  // overlay host. Two reasons, both fatal to the obvious approach:
  //   1. The host is `pointer-events: none` so inline contentEditable
  //      editing keeps working underneath it — a pointer-events:none
  //      element never becomes an event target at all.
  //   2. The host is a SIBLING of <CVPreview>, not its ancestor, so
  //      events from the CV's sections would never bubble to it anyway.
  // The shared parent is the nearest node that actually sees both.
  useEffect(() => {
    const host = containerRef.current
    const parent = host?.parentElement

    if (!parent) {
      return undefined
    }

    const handlePointerOver = (event) => {
      if (openSectionKey) {
        return
      }

      // Ignore our own chrome — it lives inside the host, whose children
      // do take pointer events.
      if (event.target.closest?.('.direct-edit-overlay-host')) {
        return
      }

      const element = event.target.closest?.(SECTION_SELECTOR)

      if (!element) {
        return
      }

      const sectionKey = resolveSectionKey(event.target)

      if (!sectionKey || !getSectionSchema(sectionKey)) {
        return
      }

      setHovered(measure(element, sectionKey))

      // The entry must belong to THIS section: a section nested inside
      // another's wrapper would otherwise pick up its parent's entries.
      const entryElement = event.target.closest?.(ENTRY_SELECTOR)
      const entryIndex = Number(entryElement?.getAttribute('data-direct-edit-index'))

      if (
        entryElement &&
        element.contains(entryElement) &&
        entryElement.closest(SECTION_SELECTOR) === element &&
        Number.isInteger(entryIndex)
      ) {
        const measured = measure(entryElement, sectionKey)
        setHoveredEntry((prev) =>
          prev && prev.index === entryIndex && prev.top === measured.top && prev.right === measured.right
            ? prev
            : { ...measured, index: entryIndex },
        )
      } else {
        setHoveredEntry(null)
      }
    }

    const handlePointerLeave = () => {
      if (!openSectionKey) {
        setHovered(null)
        setHoveredEntry(null)
      }
    }

    const handlePointerDown = (event) => {
      if (!openSectionKey) {
        return
      }

      // Click-outside closes; clicks on the popup or pencil do not.
      if (event.target.closest?.('.direct-edit-popup, .direct-edit-pencil')) {
        return
      }

      setOpenSectionKey(null)
      setHovered(null)
      setHoveredEntry(null)
    }

    parent.addEventListener('pointerover', handlePointerOver)
    parent.addEventListener('pointerleave', handlePointerLeave)
    parent.addEventListener('pointerdown', handlePointerDown)

    return () => {
      parent.removeEventListener('pointerover', handlePointerOver)
      parent.removeEventListener('pointerleave', handlePointerLeave)
      parent.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [measure, openSectionKey])

  // Content reflows as the user types, so re-measure the active section
  // after every formData change to keep the pencil attached to it.
  //
  // The lookup must go through the HOST's parent, not the host itself:
  // containerRef points at .direct-edit-overlay-host, which only ever
  // contains the pencil and popup anchor, never a [data-export-section] —
  // the same reason the pointer listeners above are attached to
  // parentElement (.direct-edit-preview) rather than the host.
  // querySelector on the host itself always returns null here, silently
  // turning this whole effect into a no-op.
  useLayoutEffect(() => {
    if (!hovered) {
      return
    }

    const container = containerRef.current?.parentElement
    const element = container?.querySelector(sectionSelectorFor(hovered.sectionKey))
    const next = measure(element, hovered.sectionKey)

    if (next && (next.top !== hovered.top || next.left !== hovered.left || next.right !== hovered.right)) {
      setHovered(next)
    }
  }, [formData, hovered, measure])

  // Same for the entry an entry pencil opened the popup on: the popup is
  // anchored to its top, so when the entry moves (the section changed
  // column, or content above it reflowed) the anchor has to move with it.
  // The lookup is inline for the same reason as above.
  useLayoutEffect(() => {
    if (!focusEntry || !openSectionKey) {
      return
    }

    const element = containerRef.current?.parentElement?.querySelector(
      `${sectionSelectorFor(openSectionKey)} [data-direct-edit-index="${focusEntry.index}"]`,
    )
    const next = measure(element, openSectionKey)

    if (next && next.top !== focusEntry.top) {
      setFocusEntry({ index: focusEntry.index, top: next.top })
    }
  }, [formData, focusEntry, openSectionKey, measure])

  // Enumerate the editable sections so each can get a real focusable
  // trigger. Re-runs on content and template changes because a template
  // swap renders a different set of sections entirely.
  useLayoutEffect(() => {
    const parent = containerRef.current?.parentElement

    if (!parent) {
      return
    }

    const found = []
    const seen = new Set()

    for (const element of parent.querySelectorAll(SECTION_SELECTOR)) {
      const sectionKey = element.hasAttribute('data-export-section')
        ? element.getAttribute('data-export-section')
        : 'identity'

      if (!sectionKey || seen.has(sectionKey) || !getSectionSchema(sectionKey)) {
        continue
      }

      seen.add(sectionKey)
      found.push(sectionKey)
    }

    setSections((prev) =>
      prev.length === found.length && prev.every((key, index) => key === found[index])
        ? prev
        : found,
    )
  }, [formData, templateConfig])

  // Every section shows its pencil all the time, not only while hovered —
  // a hover-only pencil was easy to miss and near-unreachable on touch.
  // Re-measured after every content change, whenever the preview
  // resizes (a template's Showcase chunk loading, an edit reflowing the
  // page, a window resize) and when an entrance animation in it ends, so
  // the pencils follow their sections.
  //
  // Keeps the same array when nothing moved, so a re-measure that changes
  // nothing doesn't re-render every pencil.
  const keepIfUnchanged = (next) => (prev) => (
    prev.length === next.length
      && prev.every((pencil, index) => (
        pencil.sectionKey === next[index].sectionKey
        && pencil.top === next[index].top
        && pencil.right === next[index].right
        && pencil.outside === next[index].outside
      ))
      ? prev
      : next
  )

  useLayoutEffect(() => {
    setPencils(keepIfUnchanged(placePencils(containerRef.current, sections)))
  }, [sections, formData])

  useEffect(() => {
    const container = containerRef.current
    const parent = container?.parentElement

    if (!parent) {
      return undefined
    }

    const measure = () => setPencils(keepIfUnchanged(placePencils(container, sections)))
    const observer = new ResizeObserver(measure)
    observer.observe(parent)
    // Developer, Creative and Colorful Compact slide their sections up a few
    // px as they appear: moved, not resized, so measured mid-slide the
    // pencils stayed that far below their headings (1.6.64).
    parent.addEventListener('animationend', measure)
    return () => {
      observer.disconnect()
      parent.removeEventListener('animationend', measure)
    }
  }, [sections])

  const openSection = useCallback(
    (sectionKey) => {
      // The popup renders only while `hovered` describes its section, so
      // measure before opening rather than relying on a pointer having
      // already done it.
      if (focusSection(sectionKey)) {
        setFocusEntry(null)
        setOpenSectionKey(sectionKey)
      }
    },
    [focusSection],
  )

  // Return focus to the trigger that opened the popup, so a keyboard user
  // lands back where they were instead of at the top of the document.
  // Only this path restores focus: the click-outside handler closes by
  // setting state directly, and yanking focus out from under a mouse user
  // who just clicked elsewhere would be wrong.
  const handleClose = useCallback(() => {
    const previousKey = openSectionKey

    setOpenSectionKey(null)
    setHovered(null)
    setHoveredEntry(null)

    if (previousKey) {
      containerRef.current
        ?.querySelector(`[data-direct-edit-trigger="${previousKey}"]`)
        ?.focus()
    }
  }, [openSectionKey])

  // Place the popup beside the section it edits, on whichever side has
  // room, and keep it inside the container.
  //
  // `top` is a plain CSS value here (no transform), so it clamps
  // directly. `left` is the anchor's CSS "left", which the stylesheet
  // shifts by translate(-100%, 0) to make it the popup's *right* edge —
  // so every `left` below reads as "where the popup's RIGHT edge goes",
  // and keeping its visual left edge >= 0 means keeping this value >= the
  // popup's own measured width, not >= 0.
  //
  // Right first, then left, then overlap. The overlap fallback is not
  // dead code: on a full-width template the section nearly fills the
  // container (~765px of 1088 with a 380px popup), so neither side fits
  // and covering part of the section is the only option left.
  useLayoutEffect(() => {
    // No reset-to-null branch here: a position is stored with the section
    // it was measured for (`key`), and the render below ignores one that
    // belongs to another section. Before 1.6.88 it didn't, so the second
    // popup of a session was first drawn where the previous one had been,
    // the scroll-into-view effect below scrolled to that stale spot, and
    // the popup then moved to its own section, sometimes off-screen.
    if (!openSectionKey || !hovered) {
      return
    }

    const container = containerRef.current
    const anchor = popupAnchorRef.current

    if (!container || !anchor) {
      return
    }

    const containerWidth = container.clientWidth
    const containerHeight = container.clientHeight
    const popupWidth = anchor.offsetWidth
    const popupHeight = anchor.offsetHeight

    const anchorTop = focusEntry ? focusEntry.top : hovered.top
    const top = Math.max(0, Math.min(anchorTop, containerHeight - popupHeight))

    // hovered.left/right are already container-relative, so these are the
    // gaps between the section and the container's own edges.
    const roomRight = containerWidth - hovered.right
    const roomLeft = hovered.left

    let left

    if (roomRight >= popupWidth) {
      // Popup's left edge sits on the section's right edge.
      left = hovered.right + popupWidth
    } else if (roomLeft >= popupWidth) {
      // Popup's right edge sits on the section's left edge. This is the
      // case that matters most: a narrow sidebar section (Creative's rail
      // is ~248px) used to be covered outright by the popup editing it,
      // with the whole main column sitting free to its left.
      left = hovered.left
    } else {
      left = Math.max(hovered.right, popupWidth)
    }

    setPopupPosition((prev) => (
      prev && prev.key === openSectionKey && prev.top === top && prev.left === left
        ? prev
        : { key: openSectionKey, top, left }
    ))
  }, [openSectionKey, hovered, focusEntry])

  useImperativeHandle(apiRef, () => ({
    // Returns whether the section was there to open: the builder's ?open=
    // start (1.7.16) retries until the lazy Showcase has drawn it.
    openSectionFromNav(sectionKey) {
      const element = findSectionElement(sectionKey)

      if (!element) {
        return false
      }

      // Instant rather than smooth: the popup-into-view scroll below runs
      // as soon as the popup opens and would cut a smooth scroll short.
      // scroll-margin-top (direct-edit.css) keeps the section clear of the
      // sticky toolbar.
      element.scrollIntoView({ block: 'start', behavior: 'auto' })
      openSection(sectionKey)
      return true
    },
  }), [findSectionElement, openSection])

  // Bring the popup fully into view once it opens (e.g. a section near
  // the bottom of a long, scrollable preview) — complements the clamp
  // above, which only keeps it inside the container's own bounds. It
  // waits for this section's own position: scrolling any earlier would
  // aim at wherever the popup was drawn before it was placed.
  useEffect(() => {
    if (!openSectionKey || popupPosition?.key !== openSectionKey) {
      return
    }

    const popupEl = popupAnchorRef.current?.querySelector('.direct-edit-popup')
    popupEl?.scrollIntoView({ block: 'nearest' })
  }, [openSectionKey, popupPosition])

  const placedPosition = popupPosition?.key === openSectionKey ? popupPosition : null

  return (
    <div ref={containerRef} className="direct-edit-overlay-host">
      {/* The pencil below reveals on pointerover only, which left the whole
          editor unreachable without a pointer. These are real buttons,
          visually hidden until focused (the skip-link pattern), so Tab
          walks the editable sections on every template with no
          per-template code. Focusing one also points the pencil at its
          section, so a sighted keyboard user sees where they are. */}
      {sections.length ? (
        <div className="direct-edit-keyboard-triggers">
          {sections.map((sectionKey) => {
            const label = getSectionLabel(sectionKey, locale)

            return (
              <button
                key={sectionKey}
                type="button"
                className="direct-edit-keyboard-trigger"
                data-direct-edit-trigger={sectionKey}
                // Shown beside its own section while focused. It used to
                // appear at the canvas's top-left corner, far from the
                // section it edits (1.6.77). Focus sets `hovered` first.
                style={hovered?.sectionKey === sectionKey
                  ? { top: `${hovered.top}px`, left: `${hovered.left}px` }
                  : undefined}
                onFocus={() => focusSection(sectionKey)}
                onClick={() => openSection(sectionKey)}
              >
                {builder.t(locale, 'directEdit.editSectionNamed', { section: label })}
              </button>
            )
          })}
        </div>
      ) : null}

      {/* Pointer targets only (tabIndex -1): the keyboard triggers above
          already give every section one tab stop. The hovered section's
          pencil is marked active and drawn a little stronger. */}
      {!openSectionKey
        ? pencils.map((pencil) => (
          <button
            key={pencil.sectionKey}
            type="button"
            tabIndex={-1}
            className={`direct-edit-pencil${pencil.outside ? ' direct-edit-pencil--outside' : ''}${hovered?.sectionKey === pencil.sectionKey ? ' direct-edit-pencil--active' : ''}`}
            data-direct-edit-pencil={pencil.sectionKey}
            style={{ top: `${pencil.top}px`, left: `${pencil.right}px` }}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => openSection(pencil.sectionKey)}
            aria-label={builder.t(locale, 'directEdit.editSection')}
          >
            &#9998;
          </button>
        ))
        : null}

      {/* Pointer-only on purpose: the section's keyboard trigger already
          reaches every entry, and one extra tab stop per entry would bury
          the section triggers on a long CV. */}
      {hovered && hoveredEntry && !openSectionKey ? (
        <button
          type="button"
          className="direct-edit-entry-pencil"
          style={{ top: `${hoveredEntry.top}px`, left: `${hoveredEntry.right}px` }}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => {
            setFocusEntry({ index: hoveredEntry.index, top: hoveredEntry.top })
            setOpenSectionKey(hoveredEntry.sectionKey)
          }}
          aria-label={
            builder.t(locale, 'directEdit.editEntry', { number: hoveredEntry.index + 1 })
          }
        >
          &#9998;
        </button>
      ) : null}

      {openSectionKey && hovered ? (
        <div
          ref={popupAnchorRef}
          className="direct-edit-popup-anchor"
          style={{
            top: `${placedPosition ? placedPosition.top : (focusEntry ? focusEntry.top : hovered.top)}px`,
            left: `${placedPosition ? placedPosition.left : hovered.right}px`,
          }}
        >
          <SectionEditorPopup
            sectionKey={openSectionKey}
            formData={formData}
            dispatchFormData={dispatchFormData}
            templateConfig={templateConfig}
            locale={locale}
            focusEntryIndex={focusEntry ? focusEntry.index : null}
            atsFriendlyMode={atsFriendlyMode}
            onClose={handleClose}
          />
        </div>
      ) : null}
    </div>
  )
}
