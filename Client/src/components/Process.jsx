import { HiChatAlt2, HiTemplate, HiCode, HiLightningBolt } from 'react-icons/hi'
import { Reveal, SectionHeading } from './ui'

const steps = [
    { icon: HiChatAlt2, title: 'Call', text: 'We talk about your business, your customers and what the site needs to do.' },
    { icon: HiTemplate, title: 'Design', text: 'You see how it will look before any code is written, and we adjust it together.' },
    { icon: HiCode, title: 'Build', text: 'I build it and send you previews along the way, so there are no surprises.' },
    { icon: HiLightningBolt, title: 'Launch', text: 'It goes live on your own domain, and I stay around for changes and support.' },
]

export default function Process() {
    return (
        <section id="process" className="py-24 md:py-32">
            <div className="max-w-6xl mx-auto px-6">
                <SectionHeading eyebrow="Process" title="How we'd work together" />

                <div className="relative grid gap-10 md:grid-cols-4 md:gap-6">
                    {/* Connecting line behind the step icons */}
                    <Reveal className="pointer-events-none absolute left-6 right-6 top-6 hidden md:block">
                        <div className="h-px bg-gradient-to-r from-mint/60 via-line to-line" />
                    </Reveal>

                    {steps.map((step, index) => {
                        const Icon = step.icon
                        return (
                            <Reveal key={step.title} delay={index * 150} className="relative">
                                <div className="group">
                                    <div className="relative grid h-12 w-12 place-items-center rounded-2xl border border-line bg-ink text-mint transition-all duration-300 group-hover:bg-mint group-hover:text-mint-ink group-hover:border-mint">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <p className="mt-6 text-sm text-mint">0{index + 1}</p>
                                    <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
                                    <p className="mt-2 text-gray-400 leading-relaxed">{step.text}</p>
                                </div>
                            </Reveal>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
