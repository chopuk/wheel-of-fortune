import { WheelEntry, WheelSegment } from '../types'

export const calculateSegmentAngles = (entries: WheelEntry[]): WheelSegment[] => {
  const segmentAngle = 360 / entries.length
  
  return entries.map((entry, index) => ({
    startAngle: (index * segmentAngle) * Math.PI / 180,
    endAngle: ((index + 1) * segmentAngle) * Math.PI / 180,
    color: entry.color,
    label: entry.label,
    index
  }))
};

export const calculateTopEntry = (
  rotation: number,
  entries: WheelEntry[]
): string => {
  if (entries.length === 0) return ''
  
  const segmentAngle = 360 / entries.length
  const normalizedRotation = ((rotation % 360) + 360) % 360
  
  // The top of the wheel is at -90 degrees in SVG coordinates (or 270 degrees)
  // We need to account for the rotation and find which segment contains the top position
  const topAngle = 270 // 270 degrees is the top in SVG coordinate system (0 is at 3 o'clock)
  
  // Calculate which segment is at the top
  let effectiveAngle = (topAngle - normalizedRotation) % 360
  if (effectiveAngle < 0) effectiveAngle += 360
  
  const index = Math.floor(effectiveAngle / segmentAngle)
  
  // Ensure index is within bounds
  const safeIndex = index % entries.length
  
  return entries[safeIndex]?.label || ''
};

export const calculateSegmentAtAngle = (
  angle: number,
  entries: WheelEntry[]
): number => {
  if (entries.length === 0) return -1
  
  const segmentAngle = 360 / entries.length
  const normalizedAngle = ((angle % 360) + 360) % 360
  
  return Math.floor(normalizedAngle / segmentAngle)
};

export const calculateSpinResult = (
  entries: WheelEntry[],
  spins: number = 5
): { targetRotation: number; winningIndex: number } => {
  if (entries.length === 0) {
    return { targetRotation: 0, winningIndex: -1 }
  }
  
  const winningIndex = Math.floor(Math.random() * entries.length)
  const segmentAngle = 360 / entries.length
  
  // Ensure the winning segment ends up at the top
  // We want the winning segment to be centered at the top pointer
  // const targetRotation = spins * 360 + (winningIndex * segmentAngle) + (segmentAngle / 2)
  const targetRotation = spins * 360 + (winningIndex * segmentAngle)
  
  return { targetRotation, winningIndex }
};

// Helper function to get entry at pointer position
export const getEntryAtPointer = (
  rotation: number,
  entries: WheelEntry[],
  pointerAngle: number = 270 // Default pointer is at top (270 degrees)
): { entry: string; index: number } => {
  if (entries.length === 0) {
    return { entry: '', index: -1 }
  }
  
  const segmentAngle = 360 / entries.length;
  
  // Adjust for the fact that segments start at different angles
  // We need to offset by half a segment to get the center
  const offsetRotation = rotation + (segmentAngle / 2)
  
  // Calculate which segment is at the pointer
  const normalizedAngle = ((pointerAngle - offsetRotation) % 360 + 360) % 360
  let index = Math.floor(normalizedAngle / segmentAngle)
  
  // Adjust for the way segments are indexed
  index = (entries.length - index) % entries.length
  
  return {
    entry: entries[index]?.label || '',
    index: index
  };
};