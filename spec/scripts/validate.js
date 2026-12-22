// Validates example manifests against toolchain-manifest.schema.json using Ajv.
// Usage: node scripts/validate.js [examples-dir]
import Ajv from 'ajv'
import { readFileSync, readdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const schemaPath = join(__dirname, '..', 'schema', 'toolchain-manifest.schema.json')
const examplesDir = process.argv[2] ?? join(__dirname, '..', 'examples')

const schema = JSON.parse(readFileSync(schemaPath, 'utf-8'))
const ajv = new Ajv({ allErrors: true })
const validate = ajv.compile(schema)

let failures = 0
for (const file of readdirSync(examplesDir).filter(f => f.endsWith('.json'))) {
    const manifest = JSON.parse(readFileSync(join(examplesDir, file), 'utf-8'))
    const ok = validate(manifest)
    if (ok) {
        console.log(`✅ ${file}`)
    } else {
        failures++
        console.log(`❌ ${file}`)
        for (const err of validate.errors) {
            console.log(`   ${err.instancePath} ${err.message}`)
        }
    }
}
process.exit(failures ? 1 : 0)
