import { navLinks } from '../data/content'

export function renderNavbar(): string {
  const links = navLinks
    .map((l) => `<a href="${l.href}" class="nav-link text-sm font-medium text-slate-400 hover:text-white transition-colors">${l.label}</a>`)
    .join('')

  const mobileLinks = navLinks
    .map((l) => `<a href="${l.href}" class="mobile-nav-link block py-3 text-base font-medium text-slate-300 hover:text-white transition-colors">${l.label}</a>`)
    .join('')

  return `
    <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <a href="#" class="flex items-center gap-3 group">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-shadow">
              A
            </div>
            <div>
              <span class="font-display font-bold text-white text-lg tracking-tight">ArdakTech</span>
              <span class="hidden sm:block text-xs text-slate-500 -mt-0.5">LLC</span>
            </div>
          </a>

          <div class="hidden lg:flex items-center gap-8">
            ${links}
          </div>

          <div class="hidden lg:flex items-center gap-4">
            <a href="#contact" class="btn-primary text-sm py-2.5 px-5">
              Start a Project
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>

          <button id="menu-toggle" class="lg:hidden p-2 text-slate-400 hover:text-white transition-colors" aria-label="Toggle menu">
            <svg id="menu-icon-open" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            <svg id="menu-icon-close" class="hidden" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div id="mobile-menu" class="mobile-menu lg:hidden">
          <div class="py-4 border-t border-white/10">
            ${mobileLinks}
            <a href="#contact" class="btn-primary text-sm py-2.5 px-5 mt-4 w-full">Start a Project</a>
          </div>
        </div>
      </div>
    </nav>
  `
}
