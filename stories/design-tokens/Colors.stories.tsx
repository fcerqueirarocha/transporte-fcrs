import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { tokens } from "../../design-system/tokens"

const meta: Meta = {
  title: "Design System/Colors",
  parameters: {
    layout: "padded",
  },
}

export default meta

type Story = StoryObj

export const ColorPalette: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h2 className="text-2xl font-bold mb-6">Paleta de Cores — Transporte FCRS</h2>

        <h3 className="text-lg font-semibold mb-3">Cores principais</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {Object.entries(tokens.colors).map(([name, value]) => (
            <div key={name} className="rounded-xl overflow-hidden border border-border shadow-sm">
              <div
                className="h-20 w-full"
                style={{ backgroundColor: value }}
              />
              <div className="p-2.5 bg-background">
                <p className="text-xs font-semibold capitalize text-foreground">{name}</p>
                <p className="text-xs text-muted-foreground font-mono">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-semibold mb-3">Sidebar</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Object.entries(tokens.sidebar).map(([name, value]) => (
            <div key={name} className="rounded-xl overflow-hidden border border-border shadow-sm">
              <div
                className="h-16 w-full"
                style={{ backgroundColor: value }}
              />
              <div className="p-2.5 bg-background">
                <p className="text-xs font-semibold capitalize text-foreground">{name}</p>
                <p className="text-xs text-muted-foreground font-mono">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Tailwind Semantic Tokens</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { class: "bg-primary", label: "primary" },
            { class: "bg-accent", label: "accent" },
            { class: "bg-secondary", label: "secondary" },
            { class: "bg-muted", label: "muted" },
            { class: "bg-destructive", label: "destructive" },
            { class: "bg-border", label: "border" },
          ].map(({ class: cls, label }) => (
            <div key={label} className="rounded-xl overflow-hidden border border-border">
              <div className={`h-14 w-full ${cls}`} />
              <div className="p-2 bg-background">
                <p className="text-xs font-mono text-muted-foreground">{cls}</p>
                <p className="text-xs font-medium">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
}
