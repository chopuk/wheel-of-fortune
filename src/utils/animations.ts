export const easingFunctions = {
  easeOutCubic: (t: number): number => 1 - Math.pow(1 - t, 3),
  easeOutExpo: (t: number): number => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  easeInOutBack: (t: number): number => {
    const c1 = 1.70158
    const c2 = c1 * 1.525
    
    return t < 0.5
      ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2
      : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2
  },
}

export const animateValue = (
  startValue: number,
  endValue: number,
  duration: number,
  easing: (t: number) => number,
  onUpdate: (value: number) => void,
  onComplete?: () => void
): (() => void) => {
  let animationFrameId: number
  let startTime: number
  
  const animate = (timestamp: number) => {
    if (!startTime) startTime = timestamp
    const elapsed = timestamp - startTime
    const progress = Math.min(elapsed / duration, 1)
    const easedProgress = easing(progress)
    
    const currentValue = startValue + (endValue - startValue) * easedProgress
    onUpdate(currentValue)
    
    if (progress < 1) {
      animationFrameId = requestAnimationFrame(animate)
    } else if (onComplete) {
      onComplete()
    }
  }
  
  animationFrameId = requestAnimationFrame(animate)
  
  return () => {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId)
    }
  }
}