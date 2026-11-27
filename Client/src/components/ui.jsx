import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

// Fades and slides its children in once they scroll into view.
export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
    const Tag = as
    const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })
    return (
        <Tag
            ref={ref}
            className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </Tag>
    )
}

// Small label + heading used at the top of every section.
export function SectionHeading({ eyebrow, title, subtitle }) {
    return (
        <Reveal className="mb-12 max-w-2xl">
            <p className="text-mint text-sm font-medium mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-mint" />
                {eyebrow}
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">{title}</h2>
            {subtitle && <p className="mt-4 text-gray-400 text-lg leading-relaxed">{subtitle}</p>}
        </Reveal>
    )
}

// Counts from 0 up to `value` the first time it becomes visible.
export function CountUp({ value, decimals = 0, duration = 1400 }) {
    const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        if (!inView) return
        let frame
        const start = performance.now()
        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCurrent(value * eased)
            if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [inView, value, duration])

    return <span ref={ref}>{current.toFixed(decimals)}</span>
}
