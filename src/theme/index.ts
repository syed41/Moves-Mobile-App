export const colors = {
  ink: '#0A1721',
  ink2: '#17242E',
  ink3: '#1F2B38',
  sand: '#EDE8E3',
  white: '#FFFFFF',
  red: '#ED3B45',
  key: '#D1D4DB',
  ink72: 'rgba(10,23,33,0.72)',
  ink60: 'rgba(10,23,33,0.6)',
  ink55: 'rgba(10,23,33,0.55)',
  ink45: 'rgba(10,23,33,0.45)',
  ink15: 'rgba(10,23,33,0.15)',
  ink08: 'rgba(10,23,33,0.08)',
  ink07: 'rgba(10,23,33,0.07)',
  ink05: 'rgba(10,23,33,0.05)',
  onDark70: 'rgba(255,255,255,0.7)',
  onDark15: 'rgba(255,255,255,0.15)',
  onDark12: 'rgba(255,255,255,0.12)',
  onDark08: 'rgba(255,255,255,0.08)',
} as const;

export const radii = { xs: 6, sm: 14, md: 16, lg: 20, xl: 24, xxl: 28, pill: 999 } as const;

export const spacing = { screen: 20, gap: 12, gapLg: 16 } as const;

export const fonts = {
  display: 'Questrial_400Regular',
  regular: 'PublicSans_400Regular',
  medium: 'PublicSans_500Medium',
  semibold: 'PublicSans_600SemiBold',
} as const;

export const typeStyles = {
  displayXL: { fontFamily: fonts.display, fontSize: 104, lineHeight: 104 },
  display: { fontFamily: fonts.display, fontSize: 72, lineHeight: 72 },
  title: { fontFamily: fonts.display, fontSize: 32, lineHeight: 38 },
  heading: { fontFamily: fonts.display, fontSize: 24, lineHeight: 30 },
  button: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 22 },
  rowTitle: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 20 },
  caption: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 18 },
  badge: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 16 },
} as const;

export type TypeVariant = keyof typeof typeStyles;
