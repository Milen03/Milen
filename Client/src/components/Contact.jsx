import { useState } from 'react'
import { HiMail, HiPhone, HiCheckCircle, HiExclamationCircle, HiArrowRight } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { Reveal } from './ui'

const contactLinks = [
    { icon: HiMail, label: 'milen.atanasovv03@gmail.com', href: 'mailto:milen.atanasovv03@gmail.com' },
    { icon: HiPhone, label: '0877216068', href: 'tel:0877216068' },
    { icon: FaLinkedinIn, label: 'LinkedIn', href: 'https://www.linkedin.com/in/milen-atanasov-774670321/' },
    { icon: FaGithub, label: 'GitHub', href: 'https://github.com/Milen03' },
]

const inputClass =
    'w-full rounded-2xl border border-mint/20 bg-mint-ink/60 px-5 py-4 text-white placeholder-mint-soft/40 transition-all focus:border-mint focus:outline-none focus:ring-4 focus:ring-mint/15'

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState(null) // 'loading', 'success', 'error'
    const [errorMessage, setErrorMessage] = useState('')

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('loading')
        setErrorMessage('')

        try {
            const response = await fetch(`${import.meta.env.VITE_APP_SERVER_URL}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            const data = await response.json()

            if (response.ok) {
                setStatus('success')
                setFormData({ name: '', email: '', message: '' })
                setTimeout(() => setStatus(null), 5000)
            } else {
                setStatus('error')
                setErrorMessage(data.message || 'Something went wrong')
            }
        } catch {
            setStatus('error')
            setErrorMessage('Failed to send message. Please try again.')
        }
    }

    return (
        <section id="contact" className="py-24 md:py-32">
            <div className="max-w-6xl mx-auto px-6">
                <Reveal>
                    <div className="relative overflow-hidden rounded-[2rem] bg-mint-deep px-6 py-12 md:px-14 md:py-16">
                        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-mint/20 blur-3xl animate-glow" />

                        <div className="relative grid gap-12 lg:grid-cols-2">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
                                    Have a project in mind?
                                </h2>
                                <p className="mt-5 text-lg text-mint-soft/80 leading-relaxed max-w-md">
                                    Tell me about your business and what you need. I'll get back to you within a day.
                                </p>
                                <ul className="mt-10 space-y-3">
                                    {contactLinks.map((link) => {
                                        const Icon = link.icon
                                        const external = link.href.startsWith('http')
                                        return (
                                            <li key={link.label}>
                                                <a
                                                    href={link.href}
                                                    target={external ? '_blank' : undefined}
                                                    rel={external ? 'noopener noreferrer' : undefined}
                                                    className="group inline-flex items-center gap-3 text-gray-200 hover:text-mint transition-colors"
                                                >
                                                    <span className="grid h-10 w-10 place-items-center rounded-full border border-mint/25 text-mint transition-colors group-hover:bg-mint group-hover:text-mint-ink">
                                                        <Icon className="h-4 w-4" />
                                                    </span>
                                                    {link.label}
                                                </a>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <label className="block">
                                        <span className="sr-only">Name</span>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your name"
                                            className={inputClass}
                                        />
                                    </label>
                                    <label className="block">
                                        <span className="sr-only">Email</span>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="you@company.com"
                                            className={inputClass}
                                        />
                                    </label>
                                </div>
                                <label className="block">
                                    <span className="sr-only">Message</span>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        placeholder="What do you need? A booking system, an online store, something else?"
                                        className={`${inputClass} resize-none`}
                                    />
                                </label>

                                {status === 'success' && (
                                    <div className="flex items-center gap-3 rounded-2xl border border-mint/30 bg-mint/10 px-5 py-4 text-mint animate-fade-up">
                                        <HiCheckCircle className="h-6 w-6 shrink-0" />
                                        <p>Message sent. I'll get back to you soon.</p>
                                    </div>
                                )}
                                {status === 'error' && (
                                    <div className="flex items-center gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 px-5 py-4 text-red-300 animate-fade-up">
                                        <HiExclamationCircle className="h-6 w-6 shrink-0" />
                                        <p>{errorMessage}</p>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-mint px-8 py-4 font-semibold text-mint-ink transition-all hover:bg-mint-soft active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                            </svg>
                                            Sending…
                                        </>
                                    ) : (
                                        <>
                                            Send message
                                            <HiArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
