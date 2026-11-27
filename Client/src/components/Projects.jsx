import { HiArrowUpRight } from 'react-icons/hi2'
import { Reveal, SectionHeading } from './ui'

// Live projects used by real businesses, shown as case studies
const caseStudies = [
    {
        title: 'TrapBlade Studio',
        client: 'Barbershop · Veliko Tarnovo',
        link: 'https://trapblade.com',
        linkLabel: 'trapblade.com',
        image: '/projects/trapblade.jpg',
        problem: 'Let customers book online, any time, and give every barber control over their own schedule.',
        solution:
            'An online booking platform: customers pick a barber, day and time slot. Each barber manages their own monthly schedule, and the owner oversees all barbers and bookings.',
        results: [
            { value: '<1 min', label: 'to book a visit' },
            { value: '3 roles', label: 'client · barber · owner' },
        ],
        stack: ['React', 'Tailwind', 'Node.js', 'Express', 'MongoDB'],
    },
    {
        title: 'Boyar Coffee',
        client: 'Coffee shop · Veliko Tarnovo',
        link: 'https://boyar-coffe-2026-app.web.app/',
        linkLabel: 'Open the app',
        image: '/projects/boyar-coffee.jpg',
        problem: 'A playful touch at the table that makes guests smile and come back.',
        solution:
            'Guests scan a QR code at the table and open a fortune cookie with a city-themed message. Mobile-first and fast.',
        results: [
            { value: 'Daily', label: 'in use on site' },
            { value: 'QR', label: 'no install needed' },
        ],
        stack: ['React', 'JavaScript', 'Firebase'],
    },
]

const moreProjects = [
    {
        title: 'Car Manager',
        description: 'Tracks oil, filters, brake pads and tires, and reminds you when your car needs a service.',
        link: 'https://www.carmanager.website',
        stack: 'React · Node.js · Express · MongoDB',
    },
    {
        title: 'Zarzavat',
        description: 'Online produce store with an admin panel for products, stock, prices and order statuses.',
        link: 'https://zarzavat.laravel.cloud/',
        stack: 'Laravel · PHP · MySQL',
    },
    {
        title: 'Phone-Shop',
        description: 'Marketplace for buying and selling phones, with user profiles and full product management.',
        link: 'https://phone-shop-458810.web.app',
        stack: 'React · REST API · Firebase',
    },
    {
        title: 'Auto-Mile',
        description: 'Vehicle listings with user accounts and advanced search filters.',
        link: 'https://auto-mile-455117.web.app',
        stack: 'React · Node.js',
    },
]

function CaseStudy({ project, reversed }) {
    return (
        <Reveal>
            <article className="group grid lg:grid-cols-2 gap-8 lg:gap-12 rounded-[2rem] border border-line bg-panel p-5 md:p-8 transition-colors duration-500 hover:border-mint/40">
                {/* Screenshot in a small browser frame */}
                <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-ink ${reversed ? 'lg:order-2' : ''}`}
                >
                    <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-line" />
                        <span className="h-2.5 w-2.5 rounded-full bg-line" />
                        <span className="h-2.5 w-2.5 rounded-full bg-line" />
                    </div>
                    <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 overflow-hidden">
                        <img
                            src={project.image}
                            alt={`${project.title} screenshot`}
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    </div>
                </a>

                <div className="flex flex-col justify-between py-2">
                    <div>
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-deep px-3 py-1 text-xs font-medium text-mint">
                                <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                                Live client
                            </span>
                            <span className="text-sm text-gray-500">{project.client}</span>
                        </div>
                        <h3 className="mt-4 text-3xl font-semibold tracking-tight">{project.title}</h3>

                        <dl className="mt-6 space-y-4">
                            <div>
                                <dt className="text-xs uppercase tracking-wider text-gray-500">Goal</dt>
                                <dd className="mt-1 text-gray-300 leading-relaxed">{project.problem}</dd>
                            </div>
                            <div>
                                <dt className="text-xs uppercase tracking-wider text-gray-500">Solution</dt>
                                <dd className="mt-1 text-gray-300 leading-relaxed">{project.solution}</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="mt-8">
                        <div className="flex gap-10 border-t border-line pt-6">
                            {project.results.map((result) => (
                                <div key={result.label}>
                                    <div className="text-2xl font-semibold text-mint">{result.value}</div>
                                    <div className="text-sm text-gray-400">{result.label}</div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-2">
                                {project.stack.map((tech) => (
                                    <span key={tech} className="rounded-full border border-line px-3 py-1 text-xs text-gray-400">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/link inline-flex items-center gap-2 font-medium text-mint"
                            >
                                {project.linkLabel}
                                <HiArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                            </a>
                        </div>
                    </div>
                </div>
            </article>
        </Reveal>
    )
}

export default function Projects() {
    return (
        <section id="work" className="py-24 md:py-32 bg-ink-2 border-y border-line">
            <div className="max-w-6xl mx-auto px-6">
                <SectionHeading
                    eyebrow="Case studies"
                    title="Work used by real businesses"
                    subtitle="Two local businesses run on software I built. Here's what they needed and what I made."
                />

                <div className="flex flex-col gap-8">
                    {caseStudies.map((project, index) => (
                        <CaseStudy key={project.title} project={project} reversed={index % 2 === 1} />
                    ))}
                </div>

                <Reveal className="mt-20 mb-8">
                    <h3 className="text-2xl font-semibold tracking-tight">More projects</h3>
                </Reveal>
                <div className="grid sm:grid-cols-2 gap-5">
                    {moreProjects.map((project, index) => (
                        <Reveal key={project.title} delay={(index % 2) * 120}>
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-full flex-col rounded-3xl border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mint/50"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <h4 className="text-lg font-semibold">{project.title}</h4>
                                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-gray-400 transition-all duration-300 group-hover:bg-mint group-hover:border-mint group-hover:text-mint-ink">
                                        <HiArrowUpRight className="h-4 w-4" />
                                    </span>
                                </div>
                                <p className="mt-2 flex-1 text-gray-400 leading-relaxed">{project.description}</p>
                                <p className="mt-5 text-xs text-gray-500">{project.stack}</p>
                            </a>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
