"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { generateGoogleCalendarUrl, downloadIcsFile } from '@/app/lib/calendar-utils'

const SYMPLA_URL = 'https://www.sympla.com.br/evento/playground-tema-em-breve-no-cinema-estacao-net-rio-botafogo-full-open-bar/3347906?d=OTACRIA'

export default function CtaSection() {
  const [showCalendarOptions, setShowCalendarOptions] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2
          className="text-3xl sm:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
        >
          Bora? <span className="text-neon-pink">🎉</span>
        </h2>
        <p className="text-white/60 mb-10 text-base sm:text-lg">
          Garanta seu lugar nessa festa épica!
        </p>

        {/* Main CTA */}
        <motion.a
          href={SYMPLA_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-3 px-8 sm:px-12 py-4 sm:py-5 rounded-xl bg-gradient-to-r from-neon-pink to-neon-purple text-white font-bold text-lg sm:text-xl shadow-lg shadow-neon-pink/30 hover:shadow-neon-pink/50 transition-shadow duration-300 animate-pulse-neon"
        >
          <svg xmlns="https://static.vecteezy.com/system/resources/previews/024/330/881/non_2x/stroke-style-of-calendar-icon-for-date-concept-vector.jpg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>
          Garantir o Meu Ingresso
        </motion.a>

        {/* Calendar */}
        <div className="mt-8 relative">
          <button
            onClick={() => setShowCalendarOptions((prev: boolean) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 bg-white/5 text-white/70 text-sm font-medium hover:bg-white/10 hover:text-white transition-all duration-300"
          >
            <svg xmlns="https://static.vecteezy.com/system/resources/previews/068/110/207/non_2x/minimalist-line-art-icon-of-a-blank-desk-calendar-with-binder-rings-vector.jpg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            Adicionar ao Calendário
          </button>

          {showCalendarOptions && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 inline-flex flex-col sm:flex-row gap-2"
            >
              <a
                href={generateGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-neon-purple/30 bg-neon-purple/10 text-neon-purple text-sm font-medium hover:bg-neon-purple/20 transition-colors"
              >
                📅 Google Calendar
              </a>
              <button
                onClick={() => downloadIcsFile()}
                className="px-4 py-2 rounded-lg border border-neon-pink/30 bg-neon-pink/10 text-neon-pink text-sm font-medium hover:bg-neon-pink/20 transition-colors"
              >
                📱 Apple / Outros (.ics)
              </button>
            </motion.div>
          )}
        </div>

        {/* WhatsApp Group Button */}
        <motion.a
          href="https://chat.whatsapp.com/KS2zaCxrtzZ1pAHfpFT2cC"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-6 w-full sm:w-11/12 mx-auto inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-green-400/40 bg-green-500/10 text-green-400 font-bold text-base sm:text-lg shadow-[0_0_20px_rgba(34,197,94,0.15)] hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:bg-green-500/15 hover:border-green-400/60 transition-all duration-300"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Entrar no Grupo de WhatsApp
        </motion.a>
      </motion.div>
    </section>
  )
}
