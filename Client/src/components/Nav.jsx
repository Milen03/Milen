import { useEffect, useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Process', href: '#process' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
]

function Logo() {
    return (
        <a href="#top" className="text-lg font-semibold tracking-tight">
            milen<span className="text-mint">.dev</span>
        </a>
    )
}

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [active, setActive] = useState('')

    // Solid background once the page is scrolled
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Highlight the link of the section currently in view
    useEffect(() => {
        const sections = navLinks
            .map((link) => document.querySelector(link.href))
            .filter(Boolean)
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(`#${entry.target.id}`)
                })
            },
            { rootMargin: '-45% 0px -50% 0px' }
        )
        sections.forEach((section) => observer.observe(section))
        return () => observer.disconnect()
    }, [])

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                scrolled ? 'bg-ink/85 backdrop-blur-md border-b border-line' : 'bg-transparent border-b border-transparent'
            }`}
        >
            <nav
                className={`flex items-center justify-between px-4 sm:px-8 max-w-6xl mx-auto transition-all duration-300 ${
                    scrolled ? 'py-3' : 'py-5'
                }`}
                aria-label="Global"
            >
                <Logo />

                <div className="hidden lg:flex items-center gap-1">
                    {navLinks.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className={`relative px-4 py-2 text-sm transition-colors ${
                                active === item.href ? 'text-white' : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            {item.name}
                            <span
                                className={`absolute left-4 right-4 -bottom-0.5 h-px bg-mint origin-left transition-transform duration-300 ${
                                    active === item.href ? 'scale-x-100' : 'scale-x-0'
                                }`}
                            />
                        </a>
                    ))}
                </div>

                <a
                    href="#contact"
                    className="hidden lg:inline-flex items-center gap-2 rounded-full bg-white text-ink px-5 py-2 text-sm font-medium hover:bg-mint transition-colors"
                >
                    Start a project
                </a>

                <button
                    type="button"
                    onClick={() => setMobileMenuOpen(true)}
                    className="lg:hidden inline-flex items-center justify-center rounded-full p-2.5 border border-line text-white hover:border-mint transition-colors"
                >
                    <span className="sr-only">Open main menu</span>
                    <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                </button>
            </nav>

            <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
                <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-ink px-6 py-5 border-l border-line">
                    <div className="flex items-center justify-between mb-10">
                        <Logo />
                        <button
                            type="button"
                            className="p-2 text-gray-400 hover:text-white rounded-full transition"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <span className="sr-only">Close menu</span>
                            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                        </button>
                    </div>

                    <div className="flex flex-col">
                        {navLinks.map((item, index) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-baseline gap-4 py-4 border-b border-line text-2xl font-medium hover:text-mint transition-colors animate-fade-up"
                                style={{ animationDelay: `${index * 60}ms` }}
                            >
                                <span className="text-xs text-mint">0{index + 1}</span>
                                {item.name}
                            </a>
                        ))}
                    </div>

                    <a
                        href="#contact"
                        onClick={() => setMobileMenuOpen(false)}
                        className="mt-10 flex justify-center rounded-full bg-mint text-mint-ink py-3 font-medium"
                    >
                        Start a project
                    </a>
                </DialogPanel>
            </Dialog>
        </header>
    )
}
