import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { tokens } from "../../design-system/tokens"

const meta: Meta = {
  title: "Design System/Spacing",
  parameters: {
    layout: "padded",
  },
}

export default meta

type Story = StoryObj

export const SpacingScale: Story = {
  render: () => (
    <div className="space-y-6 p-4">
      <h2 className="text-2xl font-bold mb-8">Espaçamento</h2>

      <div className="space-y-3">
        {Object.entries(tokens.spacing).map(([name, value]) => (
          <div key={name} className="flex items-center gap-4">
            <span className="text-muted-foreground font-mono text-xs w-12">{name}</span>
            <span className="text-muted-foreground font-mono text-xs w-16">{value}</span>
            <div
              className="bg-primary rounded"
              style={{ width: value, height: "20px" }}
            />
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Border Radius</h3>
        <div className="flex gap-4">
          {Object.entries(tokens.radius).map(([name, value]) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <div
                className="w-16 h-16 bg-primary"
                style={{ borderRadius: value }}
              />
              <span className="text-xs text-muted-foreground font-mono">{name}</span>
              <span className="text-xs text-muted-foreground">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
}
