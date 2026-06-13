export function renderHero(): string {
  return `
    <section id="hero" class="relative min-h-screen flex items-center overflow-hidden">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="absolute inset-0 grid-bg"></div>

      <div class="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 w-full">
        <div class="max-w-4xl">
          <div class="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-cyan-400 mb-8">
            <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            Building the future of productive software
          </div>

          <h1 class="reveal reveal-delay-1 font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-6">
            AI-Powered Apps &amp; SaaS That
            <span class="gradient-text"> Actually Work</span>
          </h1>

          <p class="reveal reveal-delay-2 text-lg sm:text-xl text-slate-400 leading-relaxed max-w-2xl mb-10">
            ArdakTech LLC crafts intelligent software products that help teams work smarter, automate the mundane, and focus on what matters most.
          </p>

          <div class="reveal reveal-delay-3 flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#products" class="btn-primary">
              Explore Our Products
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="#contact" class="btn-secondary">
              Get in Touch
            </a>
          </div>

          <div class="reveal reveal-delay-4 flex flex-wrap items-center gap-6 text-sm text-slate-500">
            <div class="flex items-center gap-2">
              <svg class="text-cyan-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              Production-ready AI
            </div>
            <div class="flex items-center gap-2">
              <svg class="text-cyan-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              Enterprise-grade security
            </div>
            <div class="flex items-center gap-2">
              <svg class="text-cyan-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              Ship in weeks, not months
            </div>
          </div>
        </div>

        <!-- Hero visual -->
        <div class="reveal reveal-delay-4 hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-[420px]">
          <div class="glass rounded-2xl p-6 shadow-2xl shadow-cyan-500/10">
            <div class="flex items-center gap-3 mb-5">
              <div class="flex gap-1.5">
                <div class="w-3 h-3 rounded-full bg-red-400/80"></div>
                <div class="w-3 h-3 rounded-full bg-amber-400/80"></div>
                <div class="w-3 h-3 rounded-full bg-emerald-400/80"></div>
              </div>
              <span class="text-xs text-slate-500 font-mono">fortune-ai.app</span>
            </div>
            <div class="space-y-3">
              <div class="flex gap-3">
                <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex-shrink-0 flex items-center justify-center text-xs text-white font-bold">AI</div>
                <div class="glass rounded-xl rounded-tl-sm px-4 py-3 text-sm text-slate-300 flex-1">
                  Based on your Q3 data, revenue is trending 23% above forecast. Shall I generate the board report?
                </div>
              </div>
              <div class="flex gap-3 justify-end">
                <div class="bg-cyan-500/10 border border-cyan-500/20 rounded-xl rounded-tr-sm px-4 py-3 text-sm text-cyan-300 max-w-[80%]">
                  Yes, include the regional breakdown.
                </div>
              </div>
              <div class="flex gap-3">
                <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex-shrink-0 flex items-center justify-center text-xs text-white font-bold">AI</div>
                <div class="glass rounded-xl rounded-tl-sm px-4 py-3 text-sm text-slate-300 flex-1">
                  <span class="inline-flex gap-1"><span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce"></span><span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style="animation-delay:0.1s"></span><span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style="animation-delay:0.2s"></span></span>
                  <span class="ml-2 text-slate-500">Generating report...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
