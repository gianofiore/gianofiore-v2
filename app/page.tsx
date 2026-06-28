import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Testimonials from "./components/Testimonials"
import Services from "./components/Services"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <Testimonials />
      <Services />
      <Footer />
    </main>
  )
}
