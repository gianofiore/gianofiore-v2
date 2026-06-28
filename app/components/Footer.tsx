export default function Footer() {
    return (
        <div>
            <section id="contact" className="py-24 px-4">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-4">Ready to <span className="text-purple-400">grow?</span></h2>
                    <p className="text-white/50 mb-8">Book a free 30-minute consultation to discuss how we can help your brand get more reach than ever before.</p>
                    <a href="#" className="px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-colors">
                        Book a call →
                    </a>
                </div>
            </section>

            <footer className="border-t border-white/10 py-8 px-4">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <p className="text-white font-semibold">Giano Fiore</p>
                    <p className="text-white/30 text-sm">© 2026 Giano Fiore. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}
