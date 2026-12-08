// Wallet colors the admin can tick. Add a line here to offer a new one.
export const palette: Record<string, string> = {
  Black: '#141210',
  Brown: '#6b3f1f',
  'Dark Brown': '#3d2314',
  Tan: '#b57f4a',
  'Vintage Tan': '#a8672f',
  Cognac: '#8f3d17',
  Maroon: '#5c1620',
  Red: '#b3202c',
  Navy: '#1b2a4a',
  Blue: '#2457a6',
  Green: '#2f5d3a',
  Grey: '#7d7a76',
  Beige: '#d6c3a1',
  Pink: '#d98ca0',
  White: '#ffffff',
}

// A color typed by hand has no known shade, so it gets a mixed circle.
export const swatch = (name: string) => palette[name] ?? 'conic-gradient(#b3202c, #b57f4a, #2f5d3a, #2457a6, #b3202c)'
