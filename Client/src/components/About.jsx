import { HiAcademicCap, HiArrowUpRight } from 'react-icons/hi2'
import { Reveal, SectionHeading } from './ui'

const certificates = [
    { title: 'JS Back-End', date: 'Jan 2025', grade: '6.00', image: '/JS-Back-End.jpeg' },
    { title: 'JS Applications', date: 'Oct 2024', grade: '6.00', image: '/JS-Applications.jpeg' },
    { title: 'JS Advanced', date: 'Sep 2024', grade: '6.00', image: '/JS-Advanced.jpeg' },
    { title: 'Angular', date: 'Jun 2024', image: '/Angular.jpeg' },
    { title: 'Programming Fundamentals', date: 'May 2024', image: '/Fundamentals.jpeg' },
    { title: 'Programming Basics', date: 'Mar 2024', image: '/Basics.jpeg' },
]

const facts = ['Bulgarian · native', 'English · conversational', 'On-site or remote', 'Veliko Tarnovo, Bulgaria']

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32 bg-ink-2 border-y border-line">
            <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.2fr_1fr] gap-16">
                <div>
                    <SectionHeading eyebrow="About" title="Hi, I'm Milen" />
                    <Reveal className="space-y-5 text-lg text-gray-300 leading-relaxed -mt-4">
                        <p>
                            I'm a full-stack developer from Veliko Tarnovo. I trained at SoftUni and now build complete web
                            applications, from the screen your customers see to the server and database behind it.
                        </p>
                        <p className="text-gray-400">
                            I like working directly with business owners: understanding what slows them down and building
                            something that actually gets used every day. Clean code, clear communication and fast replies.
                        </p>
                    </Reveal>
                    <Reveal delay={150} className="mt-8 flex flex-wrap gap-2">
                        {facts.map((fact) => (
                            <span key={fact} className="rounded-full border border-line bg-panel px-4 py-2 text-sm text-gray-300">
                                {fact}
                            </span>
                        ))}
                    </Reveal>
                    <Reveal delay={250} className="mt-10 flex items-center gap-4 rounded-3xl border border-line bg-panel p-5">
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint-deep text-mint">
                            <HiAcademicCap className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="font-medium">Software University (SoftUni)</p>
                            <p className="text-sm text-gray-400">JavaScript Development Program · 2024 – 2025</p>
                        </div>
                    </Reveal>
                </div>

                <div>
                    <Reveal>
                        <p className="text-mint text-sm font-medium mb-3 flex items-center gap-3">
                            <span className="h-px w-8 bg-mint" />
                            Certificates
                        </p>
                        <h3 className="text-2xl font-semibold tracking-tight mb-6">SoftUni courses</h3>
                    </Reveal>
                    <ul className="border-t border-line">
                        {certificates.map((cert, index) => (
                            <Reveal as="li" key={cert.title} delay={index * 80}>
                                <a
                                    href={cert.image}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-4 border-b border-line py-4 transition-all duration-300 hover:pl-3"
                                >
                                    <div>
                                        <p className="font-medium group-hover:text-mint transition-colors">{cert.title}</p>
                                        <p className="text-sm text-gray-500">{cert.date}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        {cert.grade && <span className="font-semibold text-mint">{cert.grade}</span>}
                                        <HiArrowUpRight className="h-4 w-4 text-gray-500 transition-all group-hover:text-mint group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    </div>
                                </a>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
