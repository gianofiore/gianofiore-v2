export default function Navbar() {
    return (
        <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center">
            <div className="flex items-center justify-between w-full max-w-4xl mx-4 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">

                <span className="text-white font-semibold text-lg">Giano Fiore</span>

                <div className="flex gap-8">
                    <a href="#services" className="text-white/60 hover:text-white text-sm transition-colors">Services</a>
                    <a href="#testimonials" className="text-white/60 hover:text-white text-sm transition-colors">Testimonials</a>
                    <a href="#contact" className="text-white/60 hover:text-white text-sm transition-colors">Contact</a>
                </div>

                <a href="#contact" className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition-colors">
                    Book a call
                </a>

            </div>
        </nav>
    )
}