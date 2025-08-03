// LYRIQ Design System Tokens - Premium Dark Theme
// Use these values consistently across all components

export const COLORS = {
  // Primary colors - Dark theme focused
  primaryDark: '#0a0a0f',      // Deep space black
  primaryLight: '#ffffff', 
  secondary: '#8b8ba7',        // Soft purple-gray
  
  // LYRIQ Brand colors
  lyriqPurple: '#6366f1',      // Primary brand
  lyriqPink: '#ec4899',        // Secondary accent
  lyriqCyan: '#06b6d4',        // Tertiary accent
  
  // Accent colors - More vibrant for dark theme
  accentBlue: '#3b82f6',
  accentGreen: '#10b981',
  accentPurple: '#8b5cf6',
  accentPink: '#ec4899',
  accentCyan: '#06b6d4',
  
  // Background colors - Dark theme
  bgPrimary: '#0a0a0f',        // Main background
  bgSecondary: '#1a1a2e',      // Cards/containers
  bgTertiary: '#16213e',       // Elevated surfaces
  bgQuaternary: '#1e2a4a',     // Highest elevation
  
  // Text colors - High contrast for dark
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textTertiary: '#8b8ba7',
  textMuted: '#64748b',
  
  // Status colors - Dark theme friendly
  success: '#10b981',
  warning: '#f59e0b', 
  error: '#ef4444',
  info: '#3b82f6',
  
  // Glass/transparency effects
  glass: {
    light: 'rgba(255, 255, 255, 0.1)',
    medium: 'rgba(255, 255, 255, 0.15)',
    dark: 'rgba(0, 0, 0, 0.2)',
  },
  
  // Gradient colors
  gradients: {
    primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
    secondary: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    accent: 'linear-gradient(135deg, #ec4899 0%, #f97316 100%)',
    dark: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    glow: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3) 0%, rgba(236, 72, 153, 0.3) 100%)',
  }
} as const;

export const SPACING = {
  xs: '4px',    // 0.25rem
  sm: '8px',    // 0.5rem
  md: '16px',   // 1rem
  lg: '24px',   // 1.5rem
  xl: '32px',   // 2rem
  xxl: '48px',  // 3rem
  xxxl: '64px', // 4rem
} as const;

export const TYPOGRAPHY = {
  // Typography classes for Tailwind
  display: 'text-3xl font-bold',      // Project titles, hero text
  title: 'text-2xl font-bold',        // Screen headers  
  heading: 'text-lg font-semibold',   // Section headers
  body: 'text-base',                  // Main content
  caption: 'text-sm',                 // Metadata, descriptions
  small: 'text-xs',                   // Timestamps, fine print
} as const;

export const BORDER_RADIUS = {
  sm: '4px',     // Small elements
  md: '8px',     // Default
  lg: '12px',    // Cards, inputs
  xl: '16px',    // Buttons
  xxl: '20px',   // Large cards
  full: '9999px', // Pills, circular
} as const;

export const SHADOWS = {
  // Standard shadows for dark theme
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.3)',
  md: '0 4px 12px 0 rgba(0, 0, 0, 0.4)',
  lg: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
  xl: '0 16px 64px 0 rgba(0, 0, 0, 0.6)',
  
  // Premium glow effects
  glow: {
    sm: '0 0 8px rgba(99, 102, 241, 0.3)',
    md: '0 0 16px rgba(99, 102, 241, 0.4)',
    lg: '0 0 32px rgba(99, 102, 241, 0.5)',
    purple: '0 0 20px rgba(139, 92, 246, 0.4)',
    pink: '0 0 20px rgba(236, 72, 153, 0.4)',
    cyan: '0 0 20px rgba(6, 182, 212, 0.4)',
  },
  
  // Inner shadows for depth
  inset: {
    sm: 'inset 0 1px 2px rgba(0, 0, 0, 0.3)',
    md: 'inset 0 2px 4px rgba(0, 0, 0, 0.4)',
  },
  
  // Combined shadows for premium look
  premium: {
    card: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05)',
    floating: '0 16px 64px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)',
    elevated: '0 4px 16px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08)',
  }
} as const;

// Mobile-first breakpoints (matches Tailwind defaults)
export const BREAKPOINTS = {
  sm: '640px',   // Tablet
  md: '768px',   // Desktop
  lg: '1024px',  // Large desktop
  xl: '1280px',  // Extra large
} as const;

// Touch target standards for mobile
export const TOUCH_TARGETS = {
  minimum: '44px',    // WCAG AAA standard
  comfortable: '48px', // More comfortable on mobile
  large: '56px',      // For primary actions
} as const;

// Animation durations and easing for premium feel
export const ANIMATION = {
  // Durations
  instant: '100ms',
  fast: '150ms',
  normal: '250ms',
  slow: '400ms',
  slower: '600ms',
  
  // Easing curves for smooth, premium animations
  easing: {
    smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    sharp: 'cubic-bezier(0.4, 0, 0.2, 1)',
    standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  
  // Spring animations for micro-interactions
  spring: {
    gentle: { tension: 300, friction: 30 },
    medium: { tension: 400, friction: 25 },
    firm: { tension: 500, friction: 20 },
  }
} as const;

// Visual effects for premium UI
export const EFFECTS = {
  // Backdrop blur for glassmorphism
  blur: {
    sm: 'blur(4px)',
    md: 'blur(8px)',
    lg: 'blur(16px)',
    xl: 'blur(24px)',
  },
  
  // Transform scales for hover/active states
  scale: {
    hover: 1.02,
    active: 0.98,
    focus: 1.05,
  },
  
  // Opacity levels
  opacity: {
    disabled: 0.5,
    muted: 0.6,
    visible: 0.8,
    full: 1,
  }
} as const;