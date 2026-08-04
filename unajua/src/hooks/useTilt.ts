import { useEffect, useRef } from 'react'

interface TiltHandlers {
  onCorrect: () => void
  onPass: () => void
}

const CORRECT_THRESHOLD = 25
const PASS_THRESHOLD = 25
const COOLDOWN_MS = 1200

export function useTilt({ onCorrect, onPass }: TiltHandlers) {
  const lastAction = useRef<number>(0)
  const hasRequestedPermission = useRef(false)

  const requestPermission = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      const permission = await (DeviceOrientationEvent as any).requestPermission()
      return permission === 'granted'
    }
    return true
  }

  useEffect(() => {
    let active = true

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (!active) return
      const now = Date.now()
      if (now - lastAction.current < COOLDOWN_MS) return

      const beta = e.beta ?? 0

      if (beta < -CORRECT_THRESHOLD) {
        lastAction.current = now
        onCorrect()
      } else if (beta > PASS_THRESHOLD) {
        lastAction.current = now
        onPass()
      }
    }

    if (!hasRequestedPermission.current) {
      hasRequestedPermission.current = true
      requestPermission().then((granted) => {
        if (granted && active) {
          window.addEventListener('deviceorientation', handleOrientation)
        }
      })
    } else {
      window.addEventListener('deviceorientation', handleOrientation)
    }

    return () => {
      active = false
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [onCorrect, onPass])

  return { requestPermission }
}
