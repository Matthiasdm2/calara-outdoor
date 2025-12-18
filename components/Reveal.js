import { useRef, useEffect, useState } from 'react'

export default function Reveal({ children, className = '', rootMargin = '0px 0px -10% 0px' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return (
    <div ref={ref} className={`reveal ${visible ? 'reveal-active' : ''} ${className}`}>
      {children}
    </div>
  )
}
