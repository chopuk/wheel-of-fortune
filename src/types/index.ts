export interface WheelEntry {
  id: string
  label: string
  color: string
}

export interface WheelSet {
  id: string
  name: string
  description?: string
  entries: WheelEntry[]
  createdAt: Date
  updatedAt: Date
  isDefault?: boolean
}

export interface WheelSegment {
  startAngle: number
  endAngle: number
  color: string
  label: string
  index: number
}

export interface SpinAnimationConfig {
  duration: number
  spins: number
  easing: (t: number) => number
}

export type SoundType = 'spin' | 'win' | 'click'

export interface AppState {
  entries: WheelEntry[]
  lastWinner?: string
  spinCount: number
}

export interface NavigationParams {
  screen?: string
  entries?: WheelEntry[]
}

export interface Sound {
  id: string
  name: string
  uri: any
  description: string
}

export enum Origin {
  SpinWheelSpin,
  SpinWheelResult,
  SpinSound,
  ResultSound
}