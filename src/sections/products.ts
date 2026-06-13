import { products } from '../data/content'

export function renderProducts(): string {
  const cards = products
    .map(
      (p, i) => `
      <div class="reveal reveal-delay-${(i % 4) + 1} product-card glass glass-hover rounded-2xl overflow-hidden group">
        <div class="h-40 bg-gradient-to-br ${p.gradient} flex items-center justify-center relative">
          <span class="text-6xl opacity-60 group-hover:scale-110 transition-transform duration-500">${p.icon}</span>
          <div class="absolute inset-0 bg-gradient-to-t from-[#121826] to-transparent"></div>
        </div>
        <div class="p-7 -mt-6 relative">
          <div class="flex flex-wrap gap-2 mb-4">
            ${p.tags.map((t) => `<span class="text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 text-cyan-400 border border-cyan-500/20">${t}</span>`).join('')}
          </div>
          <h3 class="font-display text-2xl font-bold text-white mb-1">${p.name}</h3>
          <p class="text-sm text-cyan-400/80 font-medium mb-3">${p.tagline}</p>
          <p class="text-slate-400 text-sm leading-relaxed mb-5">${p.description}</p>
          <button class="product-learn-more text-sm font-semibold text-white flex items-center gap-2 group/btn hover:text-cyan-400 transition-colors" data-product="${p.name}">
            Learn more
            <svg class="group-hover/btn:translate-x-1 transition-transform" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    `,
    )
    .join('')

  return `
    <section id="products" class="py-24 lg:py-32">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <span class="reveal text-sm font-semibold text-cyan-400 uppercase tracking-wider">Our Products</span>
            <h2 class="reveal reveal-delay-1 font-display text-4xl sm:text-5xl font-bold text-white mt-4">
              Software that <span class="gradient-text">delivers</span>
            </h2>
          </div>
          <p class="reveal reveal-delay-2 text-lg text-slate-400 max-w-md lg:text-right">
            Purpose-built tools designed to make teams measurably more productive from day one.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 gap-6">
          ${cards}
        </div>
      </div>
    </section>
  `
}
