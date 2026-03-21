import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { tokens } from "../../design-system/tokens"

const meta: Meta = {
  title: "Design System/Typography",
  parameters: {
    layout: "padded",
  },
}

export default meta

type Story = StoryObj

export const TypeScale: Story = {
  render: () => (
    <div className="space-y-6 p-4">
      <h2 className="text-2xl font-bold mb-8">Tipografia — Transporte FCRS</h2>

      <div className="space-y-4">
        {Object.entries(tokens.typography).map(([name, size]) => (
          <div key={name} className="flex items-baseline gap-4 py-2 border-b border-border">
            <span className="text-muted-foreground font-mono text-xs w-12">{name}</span>
            <span className="text-muted-foreground font-mono text-xs w-16">{size}</span>
            <span style={{ fontSize: size }} className="font-medium text-foreground">
              Melhor e mais rápida — Transporte FCRS
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-4 pt-6">
        <h3 className="text-lg font-semibold">Font Weights</h3>
        {[
          { weight: "font-normal", label: "Normal (400)" },
          { weight: "font-medium", label: "Medium (500)" },
          { weight: "font-semibold", label: "Semibold (600)" },
          { weight: "font-bold", label: "Bold (700)" },
          { weight: "font-extrabold", label: "Extra Bold (800)" },
        ].map(({ weight, label }) => (
          <div key={weight} className="py-2 border-b border-border">
            <span className={`text-xl text-foreground ${weight}`}>
              Transporte FCRS — Melhor e mais rápida
            </span>
            <span className="text-xs text-muted-foreground ml-2 font-mono">{label}</span>
          </div>
        ))}
      </div>
    </div>
  ),
}
