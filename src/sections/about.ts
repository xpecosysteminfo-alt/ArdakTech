import { stats } from '../data/content'

export function renderStats(): string {
  const items = stats
    .map(
      (s) => `
      <div class="text-center reveal">
        <div class="font-display text-4xl sm:text-5xl font-bold text-white mb-2">
          <span class="stat-value" data-target="${s.value}">0</span><span class="gradient-text">${s.suffix}</span>
        </div>
        <div class="text-sm text-slate-500 font-medium">${s.label}</div>
      </div>
    `,
    )
    .join('')

  return `
    <section class="relative border-y border-white/5 bg-[#080c14]">
      <div class="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          ${items}
        </div>
      </div>
    </section>
  `
}

export function renderAbout(): string {
  return `
    <section id="about" class="py-24 lg:py-32">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="reveal text-sm font-semibold text-cyan-400 uppercase tracking-wider">About Us</span>
            <h2 class="reveal reveal-delay-1 font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6 leading-tight">
              Good software should make you <span class="gradient-text">more human</span>
            </h2>
            <p class="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed mb-6">
              At ArdakTech LLC, we believe technology should amplify human potential — not replace it. We build AI-powered apps and SaaS products that eliminate friction, automate the repetitive, and give people back their most valuable resource: time.
            </p>
            <p class="reveal reveal-delay-3 text-lg text-slate-400 leading-relaxed">
              From intelligent business assistants to unified productivity platforms, every product we ship is designed with one goal: measurable impact on how people work.
            </p>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="reveal reveal-delay-1 glass glass-hover rounded-2xl p-6">
              <div class="text-3xl mb-3">🎯</div>
              <h3 class="font-display font-semibold text-white mb-2">Mission-Driven</h3>
              <p class="text-sm text-slate-400">Every line of code serves a real user need, validated before we build.</p>
            </div>
            <div class="reveal reveal-delay-2 glass glass-hover rounded-2xl p-6 mt-8">
              <div class="text-3xl mb-3">🚀</div>
              <h3 class="font-display font-semibold text-white mb-2">Ship Fast</h3>
              <p class="text-sm text-slate-400">Agile sprints with weekly demos. Real products in users' hands quickly.</p>
            </div>
            <div class="reveal reveal-delay-3 glass glass-hover rounded-2xl p-6">
              <div class="text-3xl mb-3">🧬</div>
              <h3 class="font-display font-semibold text-white mb-2">AI-Native</h3>
              <p class="text-sm text-slate-400">Intelligence woven into the product DNA, not bolted on as an afterthought.</p>
            </div>
            <div class="reveal reveal-delay-4 glass glass-hover rounded-2xl p-6 mt-8">
              <div class="text-3xl mb-3">🤝</div>
              <h3 class="font-display font-semibold text-white mb-2">Partner Mindset</h3>
              <p class="text-sm text-slate-400">We succeed when you succeed. Long-term relationships over short-term wins.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
