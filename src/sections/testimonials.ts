import { testimonials, faqs } from '../data/content'

export function renderTestimonials(): string {
  const cards = testimonials
    .map(
      (t, i) => `
      <div class="reveal reveal-delay-${(i % 3) + 1} glass glass-hover rounded-2xl p-8 flex flex-col">
        <div class="quote-mark font-display leading-none mb-4">"</div>
        <p class="text-slate-300 leading-relaxed flex-1 mb-6">${t.quote}</p>
        <div class="flex items-center gap-4 pt-6 border-t border-white/5">
          <div class="w-11 h-11 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-white font-bold text-sm">
            ${t.author.split(' ').map((n) => n[0]).join('')}
          </div>
          <div>
            <div class="font-semibold text-white text-sm">${t.author}</div>
            <div class="text-xs text-slate-500">${t.role}, ${t.company}</div>
          </div>
        </div>
      </div>
    `,
    )
    .join('')

  return `
    <section id="testimonials" class="py-24 lg:py-32 bg-[#080c14]">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="reveal text-sm font-semibold text-cyan-400 uppercase tracking-wider">Testimonials</span>
          <h2 class="reveal reveal-delay-1 font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
            Trusted by <span class="gradient-text">forward-thinking</span> teams
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          ${cards}
        </div>
      </div>
    </section>
  `
}

export function renderFAQ(): string {
  const items = faqs
    .map(
      (f, i) => `
      <div class="reveal reveal-delay-${(i % 4) + 1} faq-item border-b border-white/5">
        <button class="faq-toggle w-full flex items-center justify-between py-5 text-left group" aria-expanded="false">
          <span class="font-display font-semibold text-white pr-4 group-hover:text-cyan-400 transition-colors">${f.question}</span>
          <svg class="faq-icon flex-shrink-0 w-5 h-5 text-slate-500 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
        </button>
        <div class="faq-answer max-h-0 overflow-hidden transition-all duration-300">
          <p class="text-slate-400 text-sm leading-relaxed pb-5">${f.answer}</p>
        </div>
      </div>
    `,
    )
    .join('')

  return `
    <section id="faq" class="py-24 lg:py-32">
      <div class="max-w-3xl mx-auto px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="reveal text-sm font-semibold text-cyan-400 uppercase tracking-wider">FAQ</span>
          <h2 class="reveal reveal-delay-1 font-display text-4xl sm:text-5xl font-bold text-white mt-4">
            Common <span class="gradient-text">questions</span>
          </h2>
        </div>

        <div class="reveal">
          ${items}
        </div>
      </div>
    </section>
  `
}

export function renderCTA(): string {
  return `
    <section class="py-24 lg:py-32">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="reveal relative overflow-hidden rounded-3xl">
          <div class="absolute inset-0 bg-gradient-to-br from-cyan-600/20 via-violet-600/20 to-indigo-600/20"></div>
          <div class="absolute inset-0 grid-bg opacity-50"></div>
          <div class="relative glass rounded-3xl px-8 py-16 sm:px-16 sm:py-20 text-center">
            <h2 class="font-display text-3xl sm:text-5xl font-bold text-white mb-6">
              Ready to build something <span class="gradient-text">extraordinary</span>?
            </h2>
            <p class="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
              Let's turn your vision into a product that users love. Tell us about your project and we'll get back to you within 24 hours.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" class="btn-primary">
                Start Your Project
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="mailto:hello@ardaktech.com" class="btn-secondary">
                hello@ardaktech.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
