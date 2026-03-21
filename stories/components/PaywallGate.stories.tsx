import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { PaywallGate } from "../../components/paywall/PaywallGate"

const meta: Meta<typeof PaywallGate> = {
  title: "Components/PaywallGate",
  component: PaywallGate,
  parameters: {
    layout: "centered",
  },
}

export default meta

type Story = StoryObj<typeof PaywallGate>

const MockContent = () => (
  <div className="p-6 bg-muted rounded-xl w-80">
    <h3 className="font-bold mb-2">Filtros Avançados</h3>
    <p className="text-muted-foreground text-sm">
      Filtre por nota, seguro incluso, tipo de caminhão...
    </p>
    <div className="mt-4 space-y-2">
      {["Nota mínima: 4.0", "Seguro incluso", "Tipo: Baú"].map((filter) => (
        <div key={filter} className="flex items-center gap-2 text-sm">
          <div className="w-4 h-4 bg-primary rounded" />
          <span>{filter}</span>
        </div>
      ))}
    </div>
  </div>
)

export const Locked: Story = {
  args: {
    feature: "Filtros Avançados",
    description: "Filtre transportadoras por nota, seguro e tipo de caminhão.",
    hasAccess: false,
    children: <MockContent />,
  },
}

export const Unlocked: Story = {
  args: {
    feature: "Filtros Avançados",
    description: "Filtre transportadoras por nota, seguro e tipo de caminhão.",
    hasAccess: true,
    children: <MockContent />,
  },
}
