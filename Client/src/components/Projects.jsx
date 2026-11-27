import { HiExternalLink } from 'react-icons/hi'
import { SiLaravel, SiReact, SiNodedotjs, SiPhp, SiFirebase, SiExpress, SiMongodb, SiTailwindcss } from 'react-icons/si'
import { useInView } from 'react-intersection-observer'

const projects = [
    {
        title: 'TrapBlade Studio',
        description: 'Full-stack online booking platform for a barbershop in Veliko Tarnovo, live and used by a real client. Customers pick a barber, day and time slot in under a minute. Each barber manages their own monthly schedule, while the owner oversees all barbers and bookings. Role-based access, custom branded design and a custom domain.',
        link: 'https://trapblade.com',
        technologies: [
            { name: 'React', icon: SiReact, color: 'text-cyan-400' },
            { name: 'Tailwind', icon: SiTailwindcss, color: 'text-sky-400' },
            { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500' },
            { name: 'Express', icon: SiExpress, color: 'text-gray-300' },
            { name: 'MongoDB', icon: SiMongodb, color: 'text-green-400' },
        ],
        gradient: 'from-fuchsia-500 to-rose-500',
        features: ['Online Booking', 'Barber Schedules', 'Owner Dashboard', 'Role-Based Access']
    },
    {
        title: 'Car Manager',
        description: 'Car Manager is a personal project for tracking car consumables and maintenance. It reminds you when it is time to change the oil, filters, brake pads, tires and other parts, so you always know what service your car needs and when. Built with React on the front end and a Node.js and Express REST API with MongoDB.',
        link: 'https://www.carmanager.website',
        technologies: [
            { name: 'React', icon: SiReact, color: 'text-cyan-400' },
            { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500' },
            { name: 'Express', icon: SiExpress, color: 'text-gray-300' },
            { name: 'MongoDB', icon: SiMongodb, color: 'text-green-400' },
        ],
        gradient: 'from-sky-500 to-indigo-500',
        features: ['Maintenance Tracking', 'Service Reminders', 'Oil, Filters & Brake Pads', 'Tire Changes']
    },
    {
        title: 'Zarzavat',
        description: 'Zarzavat is the project in which vegetables are sold. The project is written in PHP Laravel. The project has an Administrative Panel in which you can control the products and their quantities and prices as well as their orders that have statuses. You can browse the application as a guest. The application will soon enter into a workflow with servers.',
        link: 'https://zarzavat.laravel.cloud/',
        technologies: [
            { name: 'Laravel', icon: SiLaravel, color: 'text-red-400' },
            { name: 'PHP', icon: SiPhp, color: 'text-indigo-400' },
        ],
        gradient: 'from-red-500 to-orange-500',
        features: ['Admin Panel', 'CRUD Products', 'Order Management', 'Guest Browsing']
    },
    {
        title: 'Phone-Shop-React',
        description: 'E-commerce application for buying and selling mobile phones, built with React. Implements full CRUD functionality for products, users, profile management, integrated with a REST API and featuring a responsive design.',
        link: 'https://phone-shop-458810.web.app',
        technologies: [
            { name: 'React', icon: SiReact, color: 'text-cyan-400' },
            { name: 'Firebase', icon: SiFirebase, color: 'text-yellow-500' },
        ],
        gradient: 'from-cyan-500 to-blue-500',
        features: ['Full CRUD', 'REST API', 'User Profiles', 'Responsive Design']
    },
    {
        title: 'Boyar Coffee',
        description: 'A coffee shop fortune experience accessed via QR code, featuring city-themed fortunes and a modern interactive way to discover local messages and mood-based notes for visitors.',
        link: 'https://boyar-coffe-2026-app.web.app/',
        technologies: [
            { name: 'React', icon: SiReact, color: 'text-cyan-400' },
            { name: 'Firebase', icon: SiFirebase, color: 'text-yellow-500' },
        ],
        gradient: 'from-amber-500 to-orange-500',
        features: ['QR Access', 'City-Themed Fortunes', 'Interactive Experience', 'Modern Design']
    },
    {
        title: 'Auto-Mile',
        description: 'Web application for listing and managing vehicle ads, developed with React and Node.js. Includes full CRUD operations, user authentication, advanced search filters.',
        link: 'https://auto-mile-455117.web.app',
        technologies: [
            { name: 'React', icon: SiReact, color: 'text-cyan-400' },
            { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500' },
        ],
        gradient: 'from-green-500 to-emerald-500',
        features: ['CRUD Operations', 'Authentication', 'Search Filters', 'Vehicle Listings']
    },
]

export default function Projects() {
    const { ref, inView } = useInView({
        threshold: 0.1,
        triggerOnce: true,
    })

    return (
        <section id="projects" className="min-h-screen flex items-center justify-center py-24 relative overflow-hidden">

            {/* Фон */}
            <div className="absolute inset-0 bg-[#0a0a0b]">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 w-full max-w-6xl mx-auto px-6">

                {/* Заглавие */}
                <div className="mb-16 flex flex-col items-center text-center">
                    <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4">
                        My Work
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                        Projects
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
                        Projects I've built with different technologies
                    </p>
                </div>

                

                {/* Projects List */}
                <div ref={ref} className="flex flex-col gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={project.title}
                            className={`group relative bg-white/5 border border-white/10 rounded-3xl hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-black/20
                                ${inView 
                                    ? 'opacity-100 translate-x-0' 
                                    : 'opacity-0 -translate-x-10'
                                }`}
                            style={{ transitionDelay: `${index * 200}ms` }}
                        >
                            {/* Glow Effect */}
                            <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`}></div>

                            <div className="relative px-6 py-8 md:px-10 md:py-10 lg:px-12 lg:py-12">


                                {/* Header Row */}
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-6">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                                        <h3 className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent leading-relaxed py-1 sm:shrink-0 sm:whitespace-nowrap`}>
                                            {project.title}
                                        </h3>
                                        
                                        {/* Technologies */}
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies.map((tech) => {
                                                const Icon = tech.icon
                                                return (
                                                    <div
                                                        key={tech.name}
                                                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
                                                    >
                                                        <Icon className={`w-5 h-5 ${tech.color}`} />
                                                        <span className="text-gray-300 text-sm font-medium">{tech.name}</span>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>

                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${project.gradient} text-white font-medium hover:opacity-90 transition-opacity shrink-0 sm:self-start lg:self-auto`}
                                    >
                                        <span>View Project</span>
                                        <HiExternalLink className="w-5 h-5" />
                                    </a>
                                </div>

                                {/* Description */}
                                <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
                                    {project.description}
                                </p>

                                {/* Features */}
                                <div className="flex flex-wrap gap-3">
                                    {project.features.map((feature) => (
                                        <span
                                            key={feature}
                                            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-sm hover:border-white/20 transition-colors"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}