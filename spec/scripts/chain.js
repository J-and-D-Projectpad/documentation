// Chain matcher prototype for the Toolchain Dashboard.
//
// Mirrors the TTM scoring model (see Toolchain-Family/toolmanager README):
// - field-name similarity on stemmed, normalised words
// - field-type compatibility via the TTM TYPE_COMPATIBILITY table
// - reference boost when a manifest field declares `reference`
// - name fallback for roles without structure
// A role match >= SUGGESTION_THRESHOLD (0.35) is a candidate chain edge.
//
// Usage: node scripts/chain.js [examples-dir]
import { readFileSync, readdirSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dir = process.argv[2] ?? join(__dirname, '..', 'examples')
const SUGGESTION_THRESHOLD = 0.35

// ---------------------------------------------------------------- stem/synonyms
const STRUCTURE_SYNONYMS = {
    criterion: 'criteria', criteria: 'criterion', critere: 'criterion',
    desc: 'description', description: 'desc', details: 'desc',
    set: 'collection', collection: 'set', container: 'set', group: 'set', list: 'set',
    name: 'title', title: 'name', label: 'name',
    problem: 'issue', issue: 'problem', goals: 'goal', goal: 'goals',
    values: 'value', value: 'values', votes: 'vote',
}
function normalizeWord(w) {
    return String(w).toLowerCase().replace(/[^a-z0-9]/g, '')
}
function stem(w) {
    w = normalizeWord(w)
    if (w.length > 4) {
        for (const suf of ['ities', 'ains', 'ations', 'ments', 'hips', 'ends', 'ures', 'iness', 'ility', 'ical', 'ance', 'ence', 'ment', 'ation', 'ies', 'ing', 'ers', 'ess']) {
            if (w.endsWith(suf) && w.length - suf.length >= 3) return w.slice(0, -suf.length)
        }
    }
    if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1)
    return w
}
const stemCache = new Map()
const stemC = (w) => {
    let v = stemCache.get(w)
    if (!v) { v = stem(w); stemCache.set(w, v) }
    return v
}

// ---------------------------------------------------------------- type compat
const TYPE_COMPATIBILITY = {
    string: ['string', 'text', 'name', 'desc', 'description'],
    text: ['string'],
    number: ['number', 'integer', 'float', 'double', 'numeric', 'amount', 'value', 'score'],
    integer: ['number'],
    float: ['number'],
    double: ['number'],
    boolean: ['boolean', 'bool', 'flag'],
    bool: ['boolean'],
    array: ['array', 'list', 'set', 'collection'],
    list: ['array'],
    object: ['object', 'struct', 'document', 'record'],
    struct: ['object'],
    document: ['object'],
    record: ['object'],
}
function typeSim(a, b) {
    if (a === b) return 1
    const ca = TYPE_COMPATIBILITY[a] ?? ['string']
    const cb = TYPE_COMPATIBILITY[b] ?? ['string']
    return ca.includes(b) || cb.includes(a) ? 1 : 0
}
function refSim(a, b) {
    if (stemC(a) === stemC(b)) return 1
    if (stemC(b) === stemC(STRUCTURE_SYNONYMS[stemC(a)] ?? '')) return 1
    return 0
}

// ---------------------------------------------------------------- provenance filter
// Provenance fields (sourceDocs/inheritedData) exist in every tool's main role.
// They document data lineage, not what a tool produces or consumes, so they
// must not influence structure matching (D11). Mirrors
// toolchain-dashboard/src/utils/provenanceFields.js (toolSpecificFields).
const PROVENANCE_FIELDS = new Set(['sourcedocs', 'inheriteddata'])
const fieldKeyOf = (field) => (field?.key ?? field?.name ?? '').toString().trim()
const toolSpecificFields = (fields) =>
    Array.isArray(fields)
        ? fields.filter((f) => {
              const key = fieldKeyOf(f).toLowerCase()
              return key !== '' && !PROVENANCE_FIELDS.has(key)
          })
        : []

// ---------------------------------------------------------------- scoring (TTM)
function roleSim(manifestRole, structureRole) {
    const mf = toolSpecificFields(manifestRole.structure)
    const sf = toolSpecificFields(structureRole.structure)
    if (mf.length === 0 || sf.length === 0) {
        // name fallback
        const a = stemC(manifestRole.name ?? manifestRole.key)
        const b = stemC(structureRole.name ?? structureRole.key)
        if (a === b) return 1.0
        if ((STRUCTURE_SYNONYMS[a] ?? '') === b || (STRUCTURE_SYNONYMS[b] ?? '') === a) return 0.85
        const ta = new Set([a]), tb = new Set([b])
        const inter = [...ta].filter(x => tb.has(x)).length
        const overlap = inter / (ta.size + tb.size - inter)
        return overlap >= 0.5 ? Math.max(0.4, overlap) : 0
    }
    let nameSum = 0, typeSum = 0, matched = 0
    for (const f of mf) {
        const fk = stemC(f.key ?? f.name ?? '')
        let bestName = 0, bestType = 0
        for (const g of sf) {
            const gk = stemC(g.key ?? g.name ?? '')
            const ns = fk !== '' && fk === stemC(g.key ?? g.name ?? '') ? 1 : refSim(f.display ?? f.key, g.display ?? g.key)
            if (ns > bestName) { bestName = ns; bestType = typeSim(f.type, g.type) }
            else if (ns === bestName && ns > 0) bestType = Math.max(bestType, typeSim(f.type, g.type))
        }
        if (bestName > 0) { nameSum += bestName; typeSum += bestType; matched++ }
    }
    if (matched === 0) return 0
    // coverage penalty: a role that only matches few of its own (or the other's)
    // fields is a weak chain candidate
    const coverage = matched / Math.max(mf.length, sf.length)
    const fieldScore = 0.7 * (nameSum / matched) + 0.3 * (typeSum / matched)
    let refBoost = 0
    for (const f of mf) {
        if (f.reference && stemC(f.reference) === stemC(structureRole.name ?? structureRole.key)) refBoost = Math.max(refBoost, 0.3)
        else if (f.reference && stemC(structureRole.name ?? structureRole.key) === stemC(STRUCTURE_SYNONYMS[stemC(f.reference)] ?? '')) refBoost = Math.max(refBoost, 0.2)
    }
    return Math.min(1, fieldScore * coverage + refBoost)
}

// ---------------------------------------------------------------- main
const manifests = {}
for (const file of readdirSync(dir).filter(f => f.endsWith('.manifest.json'))) {
    const key = file.replace(/\.manifest\.json$/, '')
    manifests[key] = JSON.parse(readFileSync(join(dir, file), 'utf-8'))
}

const edges = []
const tools = Object.entries(manifests)
for (const [srcTool, srcM] of tools) {
    for (const [dstTool, dstM] of tools) {
        if (srcTool === dstTool) continue
        for (const provide of srcM.roles) {
            for (const consume of dstM.roles) {
                const score = roleSim(consume, provide)
                if (score >= SUGGESTION_THRESHOLD) {
                    edges.push({
                        provider: `${srcTool}:${provide.key}`,
                        consumer: `${dstTool}:${consume.key}`,
                        score: Number(score.toFixed(2)),
                        rule: (provide.structure ?? []).length === 0 ? 'name-fallback' : 'structure',
                    })
                }
            }
        }
    }
}
edges.sort((a, b) => b.score - a.score)
for (const e of edges) console.log(`${e.score >= 0.7 ? '◆' : '◇'} ${e.score.toFixed(2)}  ${e.provider}  ->  ${e.consumer}   (${e.rule})`)
console.log(`\n${edges.length} candidate edges (>= ${SUGGESTION_THRESHOLD})`)

writeFileSync(join(__dirname, '..', 'tools-ports.json'), JSON.stringify({
    generated: 'node scripts/chain.js',
    tools: Object.fromEntries(Object.entries(manifests).map(([t, m]) => [t, {
        provides: m.roles.map(r => r.key),
        icon: m.icon ?? null,
    }])),
    edges,
}, null, 2))
console.log('wrote tools-ports.json')
