import { processSteps } from '../data/content'

export function renderProcess(): string {
  const steps = processSteps
    .map(
      (s, i) => `
      <div class="reveal reveal-delay-${(i % 4) + 1} process-step relative text-center lg:text-left">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border border-cyan-500/20 mb-5">
          <span class="font-display text-xl font-bold gradient-text">${s.step}</span>
        </div>
        <h3 class="font-display text-xl font-semibold text-white mb-3">${s.title}</h3>
        <p class="text-slate-400 text-sm leading-relaxed">${s.description}</p>
      </div>
    `,
    )
    .join('')

  return `
    <section id="process" class="py-24 lg:py-32">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="reveal text-sm font-semibold text-cyan-400 uppercase tracking-wider">How We Work</span>
          <h2 class="reveal reveal-delay-1 font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
            From idea to impact in <span class="gradient-text">four steps</span>
          </h2>
          <p class="reveal reveal-delay-2 text-lg text-slate-400">
            A proven process that keeps you in the loop and gets products into users' hands fast.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          ${steps}
        </div>
      </div>
    </section>
  `
}
