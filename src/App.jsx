import About from "./components/About"
import Hero from "./components/Hero"
import Footer from './components/Footer'
import Experience from "./components/Experience"
import MobileNav from "./components/MobileNav"
import Projects from "./components/Projects"
import Sidebar from "./components/Sidebar"
import Stack from "./components/Stack"

export default function App() {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>

      {/* Sparkle Background */}
      <div className="sparkle-bg">
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            className="sparkle"
            style={{
              left: Math.random() * 100 + "vw",
              top: Math.random() * 100 + "vh",
              animationDuration: 6 + Math.random() * 6 + "s",
              animationDelay: Math.random() * 2 + "s",
            }}
          ></span>
        ))}
      </div>

      {/* Sidebar (desktop) */}
      <Sidebar />

      {/* Mobile nav */}
      <MobileNav />

      {/* Foreground content */}
      <main className="relative z-10 lg:ml-64">
        <Hero />
        <About />
        <Stack />
        <Experience />
        <Projects />
        <Footer />
      </main>

    </div>
  )
}