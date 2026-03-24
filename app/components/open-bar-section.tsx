"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

type TabKey = 'pista' | 'vip'

const pistaData = {
  cervejas: 'HEINEKEN (até 1h)* • AMSTEL • BEATS (até 1h)* • Vodka SMIRNOFF • Gin • Ice',
  drinks: 'Tequila Sunrise • Sex on the Beach • Caipirinha • Caipivodka • Vodka com Energético • Gin Tropical • Gin Tônica • Caipigin • Screwdriver • Hi-Fi • Cuba Libre',
  soft: 'Água • Refrigerante • Refrigerante Zero • Suco • Água Tônica • Água com Gás • Energético',
  rodadas: 'Tequila* • Bananinha*',
}

const vipData = {
  extra: 'Além de todas as bebidas do Pista:',
  cervejas: 'HEINEKEN • AMSTEL • BEATS • Vodka Absolut* (até 1h) • Energético RED BULL* (até 1h)',
}

const disclaimers = [
  '* Bebidas com asterisco: Liberadas em momentos específicos ou enquanto durar os estoques.',
  '* Heineken e Beats liberadas até 1h (Pista). Absolut e Red Bull liberados até 1h (VIP).',
  'Cardápio do open bar está sujeito a alterações!',
]

function CategoryBlock({ icon, title, items }: { icon: string; title: string; items: string }) {
  return (
    <div className="p-4 rounded-lg bg-white/5 border border-white/5">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon ?? ''}</span>
        <h4 className="font-semibold text-white/90 text-sm uppercase tracking-wider">{title ?? ''}</h4>
      </div>
      <p className="text-white/70 text-sm leading-relaxed">{items ?? ''}</p>
    </div>
  )
}

export default function OpenBarSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('pista')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-2"
            style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
          >
            Open Bar <span className="text-neon-pink">🍸</span>
          </h2>
          <p className="text-white/50 text-sm">De 23h às 05h (exceto bebidas com *)</p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex rounded-lg border border-white/10 bg-neon-card p-1">
            {(['pista', 'vip'] as TabKey[]).map((tab: TabKey) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-md text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === tab
                    ? tab === 'pista'
                      ? 'bg-neon-pink text-white shadow-lg shadow-neon-pink/30'
                      : 'bg-neon-purple text-white shadow-lg shadow-neon-purple/30'
                    : 'text-white/50 hover:text-white/80'
                }`}
              >
                {tab === 'pista' ? '🎵 Pista' : '👑 Área VIP'}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-white/10 bg-neon-card p-5 sm:p-8"
        >
          {activeTab === 'pista' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CategoryBlock icon="🍺" title="Cervejas & Destilados" items={pistaData?.cervejas ?? ''} />
              <CategoryBlock icon="🍹" title="Drinks" items={pistaData?.drinks ?? ''} />
              <CategoryBlock icon="💧" title="Soft Drinks" items={pistaData?.soft ?? ''} />
              <CategoryBlock icon="🥃" title="Rodadas & Shots" items={pistaData?.rodadas ?? ''} />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-neon-purple/10 border border-neon-purple/20 text-center">
                <span className="text-2xl">👑</span>
                <p className="text-neon-purple font-semibold mt-1">{vipData?.extra ?? ''}</p>
              </div>
              <CategoryBlock icon="🍺" title="Cervejas & Premium" items={vipData?.cervejas ?? ''} />
            </div>
          )}

          {/* Disclaimers */}
          <div className="mt-6 pt-4 border-t border-white/10 space-y-1">
            {(disclaimers ?? []).map((d: string, i: number) => (
              <p key={i} className="text-xs text-white/40 italic">{d ?? ''}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
