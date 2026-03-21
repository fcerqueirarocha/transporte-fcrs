import { writeFileSync, readFileSync } from 'fs'
import { join } from 'path'
import { generateCssVariables } from './utils'

const cssVars = generateCssVariables()

const globalsPath = join(process.cwd(), 'app', 'globals.css')
let globalsContent = readFileSync(globalsPath, 'utf-8')

// Replace or inject :root block
// Using [\s\S] instead of /s flag for broader compatibility
const rootRegex = /:root\s*\{[\s\S]*?\}/
if (rootRegex.test(globalsContent)) {
  globalsContent = globalsContent.replace(rootRegex, cssVars)
} else {
  globalsContent = cssVars + '\n' + globalsContent
}

writeFileSync(globalsPath, globalsContent)
console.log('CSS variables generated successfully from tokens.ts')
