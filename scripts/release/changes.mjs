import { isDeepStrictEqual } from 'node:util'
import { resolveDerived } from '../derive.mjs'
import { LIBRARIES } from '../libraries.mjs'

export function versionOf(value) {
  if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(value)) throw new Error('Expected a version like 0.2.1')
  return value
}

export function catalog(groups) {
  const entries = new Map()
  for (const [lib, raw] of Object.entries(groups)) {
    for (const def of resolveDerived(raw, lib)) {
      const { credit, derivedFrom, ...icon } = def
      const key = lib + '/' + icon.name
      if (entries.has(key)) throw new Error('Duplicate icon ' + key)
      entries.set(key, {
        key, lib, credit, component: LIBRARIES[lib].exportName(icon.name),
        icon: { strokeWidth: LIBRARIES[lib].strokeWidth, ...icon }
      })
    }
  }
  return entries
}

// Compare what the runtime actually plays. The first npm version predates credit
// metadata. Changing a base motion also changes every derived direction.
export function changes(before, after) {
  const rows = []
  for (const [key, item] of after) {
    const prev = before.get(key)
    if (!item.credit?.github) throw new Error('Missing contributor for ' + key)
    if (!prev || !isDeepStrictEqual(prev.icon, item.icon))
      rows.push({ ...item, status: prev ? 'changed' : 'added' })
  }
  for (const [key, item] of before) if (!after.has(key)) rows.push({ ...item, status: 'removed' })
  return rows
}

export function validateVersions(pkgs, version) {
  for (const p of pkgs) {
    if (p.version !== version) throw new Error(p.name + ' is still at ' + p.version)
    if (p.name !== 'vulpes-icons' && ![version, '^' + version].includes(p.dependencies?.['vulpes-icons']))
      throw new Error(p.name + ' must depend on vulpes-icons ' + version)
  }
}
