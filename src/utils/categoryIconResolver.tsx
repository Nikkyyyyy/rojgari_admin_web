import { createElement, useEffect, useState } from 'react'
import { MdCategory } from 'react-icons/md'
import { normalizeFlutterIconName } from '../constants/categoryIconOptions'
import type { CategoryIconKey } from '../types/dashboard'
import { resolveKnownCategoryIconComponent } from './categoryIconRegistry'

// BACKEND INTEGRATION TODO:
// Confirm the shared category icon-key contract with the Flutter
// and Django teams.
//
// The backend should provide a stable semantic icon key.
// Flutter and React should each map that same key to their
// own framework-specific icon implementation.
//
// Do not store React components or Flutter IconData in backend data.
export function CategoryIcon({ iconKey }: { iconKey: CategoryIconKey }) {
  const Icon = resolveKnownCategoryIconComponent(iconKey)
  const normalizedIconName = normalizeFlutterIconName(iconKey)
  const [resolvedIcon, setResolvedIcon] = useState<{ name: string; codepoint: number | null } | null>(null)

  useEffect(() => {
    if (Icon) return
    let isCurrent = true

    import('../constants/flutterMaterialIconCodepoints').then(({ flutterMaterialIconCodepoints }) => {
      if (isCurrent) {
        setResolvedIcon({
          name: normalizedIconName,
          codepoint: flutterMaterialIconCodepoints[normalizedIconName] ?? null,
        })
      }
    })

    return () => {
      isCurrent = false
    }
  }, [Icon, normalizedIconName])

  if (Icon) return createElement(Icon, { 'aria-hidden': true })
  const codepoint = resolvedIcon?.name === normalizedIconName ? resolvedIcon.codepoint : null
  if (codepoint === null || codepoint === undefined) return <MdCategory aria-hidden="true" />

  return (
    <span className="category-material-icon" aria-hidden="true">
      {String.fromCodePoint(codepoint)}
    </span>
  )
}
