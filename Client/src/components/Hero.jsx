import { HiArrowRight, HiArrowDown } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { CountUp } from './ui'

const stats = [
    { value: 6, label: 'projects live' },
    { value: 2, label: 'businesses using them' },
    { value: 6, decimals: 2, label: 'SoftUni grades' },
    { text: 'Full-stack', label: 'front to back end' },
]

// Staggered entrance for hero lines
const enter = (delay) => ({ className: 'animate-fade-up', style: { animationDelay: `${delay}ms` } })

export default function Hero() {
    return (
        <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
            {/* Background: faint grid and slowly drifting glow */}
            <div className="pointer-events-none absolute inset-0">
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage:
                            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                        backgroundSize: '64px 64px',
                        maskImage: 'radial-gradient(ellipse at 30% 20%, black 20%, transparent 70%)',
                    }}
                />
                <div className="absolute -top-32 left-[10%] h-[420px] w-[420px] rounded-full bg-mint/15 blur-3xl animate-glow" />
                <div
                    className="absolute top-40 right-[5%] h-[320px] w-[320px] rounded-full bg-teal-700/20 blur-3xl animate-glow"
                    style={{ animationDelay: '-4s' }}
                />
            </div>

            <div className="relative max-w-6xl mx-auto px-6">
                <div className="grid lg:grid-cols-[1.5fr_1fr] gap-14 items-center">
                    <div>
                        <p {...enter(0)}>
                            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-4 py-1.5 text-sm text-gray-300">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full rounded-full bg-mint animate-ping-slow" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
                                </span>
                                Available for new projects
                            </span>
                        </p>

                        <h1
                            className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.08] animate-fade-up"
                            style={{ animationDelay: '120ms' }}
                        >
                            Websites for businesses in <span className="text-mint">Veliko Tarnovo</span> and beyond.
                        </h1>

                        <p
                            className="mt-6 max-w-xl text-lg text-gray-400 leading-relaxed animate-fade-up"
                            style={{ animationDelay: '240ms' }}
                        >
                            I'm Milen, a full-stack developer. I build booking systems, online stores and web apps,
                            from the first design to launch on your own domain.
                        </p>

                        <div
                            className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up"
                            style={{ animationDelay: '360ms' }}
                        >
                            <a
                                href="#work"
                                className="group inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 font-medium text-mint-ink hover:bg-mint-soft transition-colors"
                            >
                                See my work
                                <HiArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                            </a>
                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium hover:border-mint transition-colors"
                            >
                                Get in touch
                                <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </a>
                            <div className="flex items-center gap-2 ml-1">
                                <a
                                    href="https://www.linkedin.com/in/milen-atanasov-774670321/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="grid h-11 w-11 place-items-center rounded-full border border-line text-gray-300 hover:text-mint hover:border-mint transition-colors"
                                >
                                    <FaLinkedinIn className="h-4 w-4" />
                                </a>
                                <a
                                    href="https://github.com/Milen03"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="grid h-11 w-11 place-items-center rounded-full border border-line text-gray-300 hover:text-mint hover:border-mint transition-colors"
                                >
                                    <FaGithub className="h-4 w-4" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Photo with rotating ring */}
                    <div className="flex justify-center animate-fade-up" style={{ animationDelay: '300ms' }}>
                        <div className="relative animate-float">
                            <div
                                className="absolute -inset-3 rounded-full animate-spin"
                                style={{
                                    animationDuration: '14s',
                                    background: 'conic-gradient(from 0deg, transparent 0%, #5DCAA5 25%, transparent 50%)',
                                }}
                            />
                            <div className="absolute -inset-3 rounded-full bg-ink m-[2px]" />
                            <img
                                src="/milen.JPG"
                                alt="Milen Atanasov"
                                className="relative h-56 w-56 md:h-72 md:w-72 rounded-full object-cover border border-line"
                                style={{ objectPosition: 'center 20%' }}
                            />
                            <div className="absolute -bottom-2 -left-6 rounded-2xl border border-line bg-panel/90 backdrop-blur px-4 py-2.5 text-sm shadow-xl">
                                <span className="text-mint font-medium">React</span>
                                <span className="text-gray-400"> · Node.js</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats bar */}
            <div className="relative mt-20 md:mt-24 border-y border-line">
                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-line">
                    {stats.map((stat, index) => (
                        <div key={stat.label} className="bg-ink px-6 py-6 md:py-8">
                            <div className="animate-fade-up" style={{ animationDelay: `${500 + index * 100}ms` }}>
                                <div className="text-3xl md:text-4xl font-semibold tracking-tight">
                                    {stat.text ?? <CountUp value={stat.value} decimals={stat.decimals} />}
                                </div>
                                <div className="mt-1 text-sm text-gray-400">{stat.label}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
