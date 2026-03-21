import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { TruckSelector } from "../../components/canvas/TruckSelector"
import { useState } from "react"

const meta: Meta<typeof TruckSelector> = {
  title: "Components/TruckSelector",
  component: TruckSelector,
  parameters: {
    layout: "padded",
  },
}

export default meta

type Story = StoryObj<typeof TruckSelector>

function TruckSelectorDemo({ ocupacaoPercent, volumeTotal }: { ocupacaoPercent: number; volumeTotal: number }) {
  const [selectedId, setSelectedId] = useState("hr")
  return (
    <TruckSelector
      selectedId={selectedId}
      onSelect={setSelectedId}
      ocupacaoPercent={ocupacaoPercent}
      volumeTotal={volumeTotal}
    />
  )
}

export const Empty: Story = {
  render: () => <TruckSelectorDemo ocupacaoPercent={0} volumeTotal={0} />,
}

export const HalfFull: Story = {
  render: () => <TruckSelectorDemo ocupacaoPercent={50} volumeTotal={3} />,
}

export const AlmostFull: Story = {
  render: () => <TruckSelectorDemo ocupacaoPercent={85} volumeTotal={5.1} />,
}

export const Overloaded: Story = {
  render: () => <TruckSelectorDemo ocupacaoPercent={110} volumeTotal={6.6} />,
}
