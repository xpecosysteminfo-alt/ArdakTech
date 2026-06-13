import { aiFeatures } from '../data/content'

export function renderAI(): string {
  const features = aiFeatures
    .map(
      (f, i) => `
      <div class="reveal reveal-delay-${(i % 4) + 1} flex gap-5">
        <div class="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/20 flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        </div>
        <div>
          <h3 class="font-display text-lg font-semibold text-white mb-2">${f.title}</h3>
          <p class="text-slate-400 text-sm leading-relaxed">${f.description}</p>
        </div>
      </div>
    `,
    )
    .join('')

  return `
    <section id="ai" class="py-24 lg:py-32 bg-[#080c14] relative overflow-hidden">
      <div class="orb orb-1 opacity-20"></div>

      <div class="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="reveal text-sm font-semibold text-cyan-400 uppercase tracking-wider">AI Capabilities</span>
            <h2 class="reveal reveal-delay-1 font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6 leading-tight">
              Intelligence that <span class="gradient-text"> adapts to you</span>
            </h2>
            <p class="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed mb-10">
              We don't just integrate AI — we architect products where intelligence is the foundation. Every feature is designed to learn, adapt, and deliver value that compounds over time.
            </p>

            <div class="space-y-8">
              ${features}
            </div>
          </div>

          <div class="reveal reveal-delay-3 relative">
            <div class="glass rounded-2xl p-8 lg:p-10">
              <div class="text-center mb-8">
                <div class="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 mb-4 shadow-lg shadow-cyan-500/25">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5"><path d="M12 2a4 4 0 014 4c0 1.95-1.4 3.58-3.25 3.93L12 22l-.75-12.07A4.001 4.001 0 0112 2z"/><path d="M12 2v8"/></svg>
                </div>
                <h3 class="font-display text-xl font-bold text-white">AI Stack</h3>
                <p class="text-sm text-slate-500 mt-1">Production-grade intelligence</p>
              </div>

              <div class="space-y-3">
                ${['Large Language Models', 'Computer Vision', 'Predictive Analytics', 'Custom ML Pipelines', 'Vector Search & RAG', 'Real-time Inference'].map(
                  (tech) => `
                  <div class="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 transition-colors">
                    <span class="text-sm text-slate-300">${tech}</span>
                    <span class="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50"></span>
                  </div>
                `,
                ).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
