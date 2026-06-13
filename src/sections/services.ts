import { services } from '../data/content'

export function renderServices(): string {
  const cards = services
    .map(
      (s, i) => `
      <div class="reveal reveal-delay-${(i % 4) + 1} glass glass-hover rounded-2xl p-8 group">
        <div class="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300">${s.icon}</div>
        <h3 class="font-display text-xl font-semibold text-white mb-3">${s.title}</h3>
        <p class="text-slate-400 leading-relaxed text-sm">${s.description}</p>
      </div>
    `,
    )
    .join('')

  return `
    <section id="services" class="py-24 lg:py-32 bg-[#080c14]">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="reveal text-sm font-semibold text-cyan-400 uppercase tracking-wider">What We Do</span>
          <h2 class="reveal reveal-delay-1 font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
            Services built for <span class="gradient-text">modern teams</span>
          </h2>
          <p class="reveal reveal-delay-2 text-lg text-slate-400">
            From concept to production, we deliver AI-powered solutions that solve real problems and drive measurable results.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${cards}
        </div>
      </div>
    </section>
  `
}
