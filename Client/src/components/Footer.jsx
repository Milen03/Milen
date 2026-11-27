import { HiArrowUp } from 'react-icons/hi'

export default function Footer() {
    return (
        <footer className="border-t border-line">
            <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                <p>© {new Date().getFullYear()} Milen Atanasov · Built with React and Node.js</p>
                <a href="#top" className="group inline-flex items-center gap-2 hover:text-mint transition-colors">
                    Back to top
                    <HiArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                </a>
            </div>
        </footer>
    )
}
