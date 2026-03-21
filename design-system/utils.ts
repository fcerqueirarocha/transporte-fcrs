import { tokens } from './tokens'

export function hexToHsl(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return '0 0% 0%'

  let r = parseInt(result[1], 16) / 255
  let g = parseInt(result[2], 16) / 255
  let b = parseInt(result[3], 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6
        break
      case g:
        h = ((b - r) / d + 2) / 6
        break
      case b:
        h = ((r - g) / d + 4) / 6
        break
    }
  }

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`
}

export function generateCssVariables(): string {
  const { colors, sidebar, radius } = tokens

  const lines: string[] = [':root {']

  lines.push(`  --background: ${hexToHsl(colors.background)};`)
  lines.push(`  --foreground: ${hexToHsl(colors.foreground)};`)
  lines.push(`  --card: ${hexToHsl(colors.card)};`)
  lines.push(`  --card-foreground: ${hexToHsl(colors.cardForeground)};`)
  lines.push(`  --popover: ${hexToHsl(colors.popover)};`)
  lines.push(`  --popover-foreground: ${hexToHsl(colors.popoverForeground)};`)
  lines.push(`  --primary: ${hexToHsl(colors.primary)};`)
  lines.push(`  --primary-foreground: ${hexToHsl(colors.primaryForeground)};`)
  lines.push(`  --secondary: ${hexToHsl(colors.secondary)};`)
  lines.push(`  --secondary-foreground: ${hexToHsl(colors.secondaryForeground)};`)
  lines.push(`  --muted: ${hexToHsl(colors.muted)};`)
  lines.push(`  --muted-foreground: ${hexToHsl(colors.mutedForeground)};`)
  lines.push(`  --accent: ${hexToHsl(colors.accent)};`)
  lines.push(`  --accent-foreground: ${hexToHsl(colors.accentForeground)};`)
  lines.push(`  --destructive: ${hexToHsl(colors.destructive)};`)
  lines.push(`  --destructive-foreground: ${hexToHsl(colors.destructiveForeground)};`)
  lines.push(`  --border: ${hexToHsl(colors.border)};`)
  lines.push(`  --input: ${hexToHsl(colors.input)};`)
  lines.push(`  --ring: ${hexToHsl(colors.ring)};`)
  lines.push(`  --radius: ${radius.lg};`)
  lines.push(`  --sidebar-background: ${hexToHsl(sidebar.background)};`)
  lines.push(`  --sidebar-foreground: ${hexToHsl(sidebar.foreground)};`)
  lines.push(`  --sidebar-primary: ${hexToHsl(sidebar.primary)};`)
  lines.push(`  --sidebar-primary-foreground: ${hexToHsl(sidebar.primaryForeground)};`)
  lines.push(`  --sidebar-accent: ${hexToHsl(sidebar.accent)};`)
  lines.push(`  --sidebar-accent-foreground: ${hexToHsl(sidebar.accentForeground)};`)
  lines.push(`  --sidebar-border: ${hexToHsl(sidebar.border)};`)
  lines.push(`  --sidebar-ring: ${hexToHsl(sidebar.ring)};`)

  lines.push('}')

  return lines.join('\n')
}
