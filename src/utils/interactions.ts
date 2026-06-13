export function initScrollReveal(): void {
  const elements = document.querySelectorAll('.reveal')

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
  )

  elements.forEach((el) => observer.observe(el))

  // Immediately show hero elements
  document.querySelectorAll('#hero .reveal').forEach((el) => {
    setTimeout(() => el.classList.add('visible'), 100)
  })
}

export function initNavbar(): void {
  const navbar = document.getElementById('navbar')
  const menuToggle = document.getElementById('menu-toggle')
  const mobileMenu = document.getElementById('mobile-menu')
  const iconOpen = document.getElementById('menu-icon-open')
  const iconClose = document.getElementById('menu-icon-close')

  if (!navbar) return

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('nav-scrolled', window.scrollY > 20)
  })

  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileMenu?.classList.toggle('open')
    iconOpen?.classList.toggle('hidden', !!isOpen)
    iconClose?.classList.toggle('hidden', !isOpen)
  })

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu?.classList.remove('open')
      iconOpen?.classList.remove('hidden')
      iconClose?.classList.add('hidden')
    })
  })
}

export function initStatCounters(): void {
  const counters = document.querySelectorAll<HTMLElement>('.stat-value')

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        const el = entry.target as HTMLElement
        const target = parseInt(el.dataset.target ?? '0', 10)
        const duration = 2000
        const start = performance.now()

        function animate(now: number): void {
          const elapsed = now - start
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          el.textContent = Math.round(target * eased).toString()

          if (progress < 1) requestAnimationFrame(animate)
        }

        requestAnimationFrame(animate)
        observer.unobserve(el)
      })
    },
    { threshold: 0.5 },
  )

  counters.forEach((c) => observer.observe(c))
}

export function initFAQ(): void {
  document.querySelectorAll('.faq-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const item = toggle.closest('.faq-item')
      const answer = item?.querySelector('.faq-answer') as HTMLElement | null
      const icon = item?.querySelector('.faq-icon') as SVGElement | null
      const isOpen = toggle.getAttribute('aria-expanded') === 'true'

      // Close all others
      document.querySelectorAll('.faq-toggle').forEach((other) => {
        if (other === toggle) return
        other.setAttribute('aria-expanded', 'false')
        const otherAnswer = other.closest('.faq-item')?.querySelector('.faq-answer') as HTMLElement
        const otherIcon = other.closest('.faq-item')?.querySelector('.faq-icon') as SVGElement
        if (otherAnswer) otherAnswer.style.maxHeight = '0'
        if (otherIcon) otherIcon.style.transform = 'rotate(0deg)'
      })

      toggle.setAttribute('aria-expanded', String(!isOpen))
      if (answer) {
        answer.style.maxHeight = isOpen ? '0' : `${answer.scrollHeight}px`
      }
      if (icon) {
        icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(45deg)'
      }
    })
  })
}

export function showToast(message: string): void {
  let toast = document.getElementById('toast')

  if (!toast) {
    toast = document.createElement('div')
    toast.id = 'toast'
    toast.className = 'toast'
    document.body.appendChild(toast)
  }

  toast.textContent = message
  toast.classList.add('show')

  setTimeout(() => toast?.classList.remove('show'), 4000)
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

function validateForm(form: HTMLFormElement): FormErrors {
  const errors: FormErrors = {}
  const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim()
  const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim()
  const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim()

  if (!name) errors.name = 'Name is required'
  if (!email) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email'
  if (!message) errors.message = 'Please tell us about your project'
  else if (message.length < 10) errors.message = 'Message must be at least 10 characters'

  return errors
}

function displayErrors(form: HTMLFormElement, errors: FormErrors): void {
  form.querySelectorAll('.form-error').forEach((el) => {
    el.classList.add('hidden')
    el.textContent = ''
  })
  form.querySelectorAll('.form-input').forEach((el) => el.classList.remove('error'))

  Object.entries(errors).forEach(([field, msg]) => {
    const errorEl = form.querySelector(`[data-error="${field}"]`)
    const inputEl = form.elements.namedItem(field) as HTMLElement
    if (errorEl) {
      errorEl.textContent = msg
      errorEl.classList.remove('hidden')
    }
    inputEl?.classList.add('error')
  })
}

export function initContactForm(): void {
  const form = document.getElementById('contact-form') as HTMLFormElement | null
  if (!form) return

  form.addEventListener('submit', async (e) => {
    e.preventDefault()

    const errors = validateForm(form)
    if (Object.keys(errors).length > 0) {
      displayErrors(form, errors)
      return
    }

    const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement
    const submitText = document.getElementById('submit-text')
    submitBtn.disabled = true
    if (submitText) submitText.textContent = 'Sending...'

    // Simulate network request
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const name = (form.elements.namedItem('name') as HTMLInputElement).value
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const company = (form.elements.namedItem('company') as HTMLInputElement).value
    const service = (form.elements.namedItem('service') as HTMLSelectElement).value
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value

    const subject = encodeURIComponent(`Project Inquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nService: ${service || 'N/A'}\n\n${message}`,
    )

    showToast('Message sent! We\'ll get back to you within 24 hours.')
    form.reset()
    submitBtn.disabled = false
    if (submitText) submitText.textContent = 'Send Message'

    // Open mailto as fallback
    window.location.href = `mailto:hello@ardaktech.com?subject=${subject}&body=${body}`
  })

  form.querySelectorAll('.form-input').forEach((input) => {
    input.addEventListener('input', () => {
      input.classList.remove('error')
      const name = (input as HTMLInputElement).name
      const errorEl = form.querySelector(`[data-error="${name}"]`)
      errorEl?.classList.add('hidden')
    })
  })
}

export function initProductButtons(): void {
  document.querySelectorAll('.product-learn-more').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = (btn as HTMLElement).dataset.product
      showToast(`Interested in ${product}? Contact us to learn more!`)
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    })
  })
}

export function initSmoothScroll(): void {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href')
      if (!href || href === '#') return
      const target = document.querySelector(href)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
