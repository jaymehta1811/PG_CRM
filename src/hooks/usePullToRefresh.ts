import { useCallback, useRef, useState } from 'react'

export function usePullToRefresh(onRefresh: () => Promise<void>) {
  const [refreshing, setRefreshing] = useState(false)
  const startY = useRef(0)
  const pulling = useRef(false)

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    if (window.scrollY === 0) {
      startY.current = e.touches[0].clientY
      pulling.current = true
    }
  }, [])

  const onTouchEnd = useCallback(
    async (e: React.TouchEvent) => {
      if (!pulling.current || refreshing) return
      const delta = e.changedTouches[0].clientY - startY.current
      pulling.current = false
      if (delta > 80 && window.scrollY === 0) {
        setRefreshing(true)
        try {
          await onRefresh()
        } finally {
          setRefreshing(false)
        }
      }
    },
    [onRefresh, refreshing],
  )

  return { refreshing, onTouchStart, onTouchEnd }
}
