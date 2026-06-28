const testimonials = [
    {
        quote: "Giano and I did a case study project together for Apollo x Nooks — and by together I mean Giano did 90% of the work. He's awesome to work with.",
        name: "Karli Stone",
        title: "Sr. Content Manager @ Apollo",
    },
    {
        quote: "Three words that perfectly capture Giano: scrappy, creative and hardworking. He's been instrumental in shaping our brand.",
        name: "Dan Lee",
        title: "CEO, Co-Founder @ Nooks",
    },
    {
        quote: "Giano has been one of the best people I've found on Upwork. His work on email copy and customer success stories was outstanding.",
        name: "Matthew Tallarico",
        title: "Co-Founder @ Inverge",
    },
    {
        quote: "Giano is truly the 🐐. A huge reason why I am so invested in content.",
        name: "Dennis Kaczmarowski",
        title: "Sales Development Manager @ ZoomInfo",
    },
    {
        quote: "Giano takes marketing humor and campaigns to a whole new level.",
        name: "Paulette Greene",
        title: "VP, Customer Success @ Nooks",
    },
    {
        quote: "Results were excellent. Would be glad to work with Giano again in the future.",
        name: "Jordan Smith",
        title: "Content Manager @ GrowMail",
    },
]

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 px-4">
            <div className="max-w-5xl mx-auto">

                <div className="text-center mb-14">
                    <p className="text-purple-400 text-sm uppercase tracking-widest mb-3">Testimonials</p>
                    <h2 className="text-4xl font-bold">Hear it directly from <span className="text-purple-400">the source</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {testimonials.map((t) => (
                        <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                            <p className="text-white/70 text-sm leading-relaxed mb-4">"{t.quote}"</p>
                            <p className="text-white font-medium text-sm">{t.name}</p>
                            <p className="text-white/40 text-xs">{t.title}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}