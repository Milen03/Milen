import { HiCalendar, HiShoppingCart, HiDeviceMobile } from 'react-icons/hi'
import {
    SiReact, SiTypescript, SiAngular, SiTailwindcss, SiNodedotjs, SiExpress,
    SiLaravel, SiMongodb, SiMysql, SiPostgresql, SiJavascript, SiFirebase,
} from 'react-icons/si'
import { Reveal, SectionHeading } from './ui'

const services = [
    {
        icon: HiCalendar,
        title: 'Booking systems',
        text: 'Online appointments for salons, barbers and studios. Your customers book in a minute, you manage everything in one place.',
    },
    {
        icon: HiShoppingCart,
        title: 'Online stores',
        text: 'Products, stock, prices and orders, with an admin panel you control yourself.',
    },
    {
        icon: HiDeviceMobile,
        title: 'Custom web apps',
        text: 'User accounts, dashboards and mobile-first design, built around how your business works.',
    },
]

const stack = [
    { name: 'React', icon: SiReact },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'JavaScript', icon: SiJavascript },
    { name: 'Angular', icon: SiAngular },
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'Node.js', icon: SiNodedotjs },
    { name: 'Express', icon: SiExpress },
    { name: 'Laravel', icon: SiLaravel },
    { name: 'MongoDB', icon: SiMongodb },
    { name: 'MySQL', icon: SiMysql },
    { name: 'PostgreSQL', icon: SiPostgresql },
    { name: 'Firebase', icon: SiFirebase },
]

export default function Services() {
    return (
        <section id="services" className="py-24 md:py-32">
            <div className="max-w-6xl mx-auto px-6">
                <SectionHeading
                    eyebrow="Services"
                    title="What I can build for you"
                    subtitle="From a simple site to a full system with accounts and an admin panel. You get one person who handles everything, front end to database."
                />

                <div className="grid md:grid-cols-3 gap-5">
                    {services.map((service, index) => {
                        const Icon = service.icon
                        return (
                            <Reveal key={service.title} delay={index * 120}>
                                <div className="group h-full rounded-3xl border border-line bg-panel p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-mint/50">
                                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-mint-deep text-mint transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
                                    <p className="mt-3 text-gray-400 leading-relaxed">{service.text}</p>
                                </div>
                            </Reveal>
                        )
                    })}
                </div>
            </div>

            {/* Tech stack marquee */}
            <Reveal className="mt-16">
                <p className="max-w-6xl mx-auto px-6 mb-5 text-sm text-gray-500">Built with</p>
                <div className="marquee-mask overflow-hidden">
                    <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                        {[...stack, ...stack].map((tech, index) => {
                            const Icon = tech.icon
                            return (
                                <div
                                    key={`${tech.name}-${index}`}
                                    aria-hidden={index >= stack.length}
                                    className="mx-2 flex items-center gap-2.5 rounded-full border border-line bg-ink-2 px-5 py-2.5 text-gray-300 hover:text-mint hover:border-mint/50 transition-colors"
                                >
                                    <Icon className="h-4 w-4" />
                                    <span className="text-sm whitespace-nowrap">{tech.name}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </Reveal>
        </section>
    )
}
