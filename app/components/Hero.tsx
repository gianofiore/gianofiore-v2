export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-4">

            <h1 className="text-6xl md:text-7xl font-bold max-w-4xl leading-tight">
                The Top 1% Producer For{" "}
                <span className="text-purple-400">Revenue Generating</span>{" "}
                Content
            </h1>

            <p className="mt-6 text-xl text-white/50 max-w-xl">
                Helping teams build their first $10M+ inbound channel.
            </p>

            <div className="mt-8 flex gap-4">
                <a href="#contact" className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium transition-colors">
                    Book a call →
                </a>
                <a href="#services" className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors">
                    Learn More
                </a>
            </div>

        </section>
    )
}