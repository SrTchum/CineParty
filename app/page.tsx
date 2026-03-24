import HeroSection from './components/hero-section'
import Flashcards from './components/flashcards'
import CtaSection from './components/cta-section'
import OpenBarSection from './components/open-bar-section'

export default function Home() {
  return (
    <main className="min-h-screen bg-neon-darker">
      <HeroSection />
      <Flashcards />
      <OpenBarSection />
      <CtaSection />
      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-white/5">
        <p className="text-white/30 text-xs">
          🎬 Aniversário do Andrey Felipe — 9 de Maio de 2026
        </p>
        <p className="text-white/20 text-[10px] mt-2">
          Desenvolvedor - Nathanael Rodrigues
        </p>
      </footer>
    </main>
  )
}
