export function renderContact(): string {
  return `
    <section id="contact" class="py-24 lg:py-32 bg-[#080c14]">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16">
          <div>
            <span class="reveal text-sm font-semibold text-cyan-400 uppercase tracking-wider">Contact</span>
            <h2 class="reveal reveal-delay-1 font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
              Let's build <span class="gradient-text">together</span>
            </h2>
            <p class="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed mb-10">
              Have a project in mind? We'd love to hear about it. Fill out the form and our team will reach out within one business day.
            </p>

            <div class="reveal reveal-delay-3 space-y-6">
              <div class="flex items-start gap-4">
                <div class="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <div class="font-semibold text-white text-sm mb-1">Email</div>
                  <a href="mailto:hello@ardaktech.com" class="text-cyan-400 hover:text-cyan-300 transition-colors text-sm">hello@ardaktech.com</a>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <div class="font-semibold text-white text-sm mb-1">Location</div>
                  <p class="text-slate-400 text-sm">United States</p>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div>
                  <div class="font-semibold text-white text-sm mb-1">Response Time</div>
                  <p class="text-slate-400 text-sm">Within 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          <div class="reveal reveal-delay-2">
            <form id="contact-form" class="glass rounded-2xl p-8 space-y-5" novalidate>
              <div class="grid sm:grid-cols-2 gap-5">
                <div>
                  <label for="name" class="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                  <input type="text" id="name" name="name" class="form-input" placeholder="John Doe" required />
                  <div class="form-error hidden" data-error="name"></div>
                </div>
                <div>
                  <label for="email" class="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <input type="email" id="email" name="email" class="form-input" placeholder="john@company.com" required />
                  <div class="form-error hidden" data-error="email"></div>
                </div>
              </div>
              <div>
                <label for="company" class="block text-sm font-medium text-slate-300 mb-2">Company</label>
                <input type="text" id="company" name="company" class="form-input" placeholder="Your company name" />
              </div>
              <div>
                <label for="service" class="block text-sm font-medium text-slate-300 mb-2">Service Interest</label>
                <select id="service" name="service" class="form-input">
                  <option value="">Select a service</option>
                  <option value="ai-saas">AI-Powered SaaS</option>
                  <option value="mobile">Mobile Apps</option>
                  <option value="automation">Workflow Automation</option>
                  <option value="ai-integration">AI Integration</option>
                  <option value="consulting">Consulting</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label for="message" class="block text-sm font-medium text-slate-300 mb-2">Project Details</label>
                <textarea id="message" name="message" rows="4" class="form-input resize-none" placeholder="Tell us about your project, goals, and timeline..." required></textarea>
                <div class="form-error hidden" data-error="message"></div>
              </div>
              <button type="submit" id="submit-btn" class="btn-primary w-full">
                <span id="submit-text">Send Message</span>
                <svg id="submit-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `
}

export function renderFooter(): string {
  const year = new Date().getFullYear()

  return `
    <footer class="border-t border-white/5 py-12">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div class="sm:col-span-2 lg:col-span-1">
            <a href="#" class="flex items-center gap-3 mb-4">
              <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-white font-bold">A</div>
              <span class="font-display font-bold text-white">ArdakTech</span>
            </a>
            <p class="text-sm text-slate-500 leading-relaxed">
              Building AI-powered apps and SaaS that make teams more productive.
            </p>
          </div>

          <div>
            <h4 class="font-display font-semibold text-white text-sm mb-4">Company</h4>
            <ul class="space-y-3 text-sm">
              <li><a href="#about" class="text-slate-500 hover:text-white transition-colors">About</a></li>
              <li><a href="#services" class="text-slate-500 hover:text-white transition-colors">Services</a></li>
              <li><a href="#products" class="text-slate-500 hover:text-white transition-colors">Products</a></li>
              <li><a href="#contact" class="text-slate-500 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-display font-semibold text-white text-sm mb-4">Products</h4>
            <ul class="space-y-3 text-sm">
              <li><a href="#products" class="text-slate-500 hover:text-white transition-colors">Fortune AI</a></li>
              <li><a href="#products" class="text-slate-500 hover:text-white transition-colors">FlowDesk</a></li>
              <li><a href="#products" class="text-slate-500 hover:text-white transition-colors">PulseMetrics</a></li>
              <li><a href="#products" class="text-slate-500 hover:text-white transition-colors">ScribeGen</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-display font-semibold text-white text-sm mb-4">Connect</h4>
            <ul class="space-y-3 text-sm">
              <li><a href="mailto:hello@ardaktech.com" class="text-slate-500 hover:text-white transition-colors">hello@ardaktech.com</a></li>
              <li><a href="#" class="text-slate-500 hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" class="text-slate-500 hover:text-white transition-colors">GitHub</a></li>
              <li><a href="#" class="text-slate-500 hover:text-white transition-colors">Twitter / X</a></li>
            </ul>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p class="text-sm text-slate-600">&copy; ${year} ArdakTech LLC. All rights reserved.</p>
          <div class="flex gap-6 text-sm">
            <a href="#" class="text-slate-600 hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" class="text-slate-600 hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `
}
