export interface DesignTokens {
  colors: {
    primary: string
    primaryForeground: string
    background: string
    foreground: string
    card: string
    cardForeground: string
    popover: string
    popoverForeground: string
    secondary: string
    secondaryForeground: string
    muted: string
    mutedForeground: string
    accent: string
    accentForeground: string
    destructive: string
    destructiveForeground: string
    border: string
    input: string
    ring: string
  }
  sidebar: {
    background: string
    foreground: string
    primary: string
    primaryForeground: string
    accent: string
    accentForeground: string
    border: string
    ring: string
  }
  radius: {
    sm: string
    md: string
    lg: string
    xl: string
  }
  spacing: {
    xs: string
    sm: string
    md: string
    lg: string
    xl: string
    '2xl': string
  }
  typography: {
    xs: string
    sm: string
    base: string
    lg: string
    xl: string
    '2xl': string
    '3xl': string
    '4xl': string
  }
}

export const tokens: DesignTokens = {
  colors: {
    primary: '#0000FF',
    primaryForeground: '#FFFFFF',
    background: '#FFFFFF',
    foreground: '#0A0A0A',
    card: '#FFFFFF',
    cardForeground: '#0A0A0A',
    popover: '#FFFFFF',
    popoverForeground: '#0A0A0A',
    secondary: '#F5F5F5',
    secondaryForeground: '#0A0A0A',
    muted: '#F5F5F5',
    mutedForeground: '#737373',
    accent: '#00FFFF',
    accentForeground: '#0A0A0A',
    destructive: '#EF4444',
    destructiveForeground: '#FFFFFF',
    border: '#E5E5E5',
    input: '#E5E5E5',
    ring: '#0000FF',
  },
  sidebar: {
    background: '#F8F8FF',
    foreground: '#0A0A0A',
    primary: '#0000FF',
    primaryForeground: '#FFFFFF',
    accent: '#00FFFF',
    accentForeground: '#0A0A0A',
    border: '#E5E5E5',
    ring: '#0000FF',
  },
  radius: {
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
  },
  typography: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
  },
}
