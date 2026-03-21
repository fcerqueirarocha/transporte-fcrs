import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { TrialBanner } from "../../components/paywall/TrialBanner"

const meta: Meta<typeof TrialBanner> = {
  title: "Components/TrialBanner",
  component: TrialBanner,
  parameters: {
    layout: "fullscreen",
  },
}

export default meta

type Story = StoryObj<typeof TrialBanner>

export const FiveDaysLeft: Story = {
  args: {
    user: {
      plan: "TRIAL",
      trialEndsAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      stripeCurrentPeriodEnd: null,
    },
  },
}

export const OneDayLeft: Story = {
  args: {
    user: {
      plan: "TRIAL",
      trialEndsAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      stripeCurrentPeriodEnd: null,
    },
  },
}

export const MoreThanTenDays: Story = {
  args: {
    user: {
      plan: "TRIAL",
      trialEndsAt: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000),
      stripeCurrentPeriodEnd: null,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "When more than 10 days remain, the banner is not shown.",
      },
    },
  },
}

export const FreePlan: Story = {
  args: {
    user: {
      plan: "FREE",
      trialEndsAt: null,
      stripeCurrentPeriodEnd: null,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "For FREE plan users, the banner is not shown.",
      },
    },
  },
}
