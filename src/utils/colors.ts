export const generateRandomColor = (index?: number): string => {
  // Use index to generate consistent colors or random if no index
  // const hue = index !== undefined 
  //   ? (index * 137.5) % 360  // Golden angle for good distribution
  //   : Math.floor(Math.random() * 360);

  const hue = Math.floor(Math.random() * 360)

  return `hsl(${hue}, 70%, 65%)`
}

export const generateColorsForEntries = (count: number): string[] => {
  return Array.from({ length: count }, (_, i) => generateRandomColor(i))
}