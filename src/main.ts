import './style.css'
import { renderNavbar } from './sections/navbar'
import { renderHero } from './sections/hero'
import { renderStats, renderAbout } from './sections/about'
import { renderServices } from './sections/services'
import { renderProducts } from './sections/products'
import { renderAI } from './sections/ai'
import { renderProcess } from './sections/process'
import { renderTestimonials, renderFAQ, renderCTA } from './sections/testimonials'
import { renderContact, renderFooter } from './sections/contact'
import {
  initScrollReveal,
  initNavbar,
  initStatCounters,
  initFAQ,
  initContactForm,
  initProductButtons,
  initSmoothScroll,
} from './utils/interactions'

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  ${renderNavbar()}
  <main>
    ${renderHero()}
    ${renderStats()}
    ${renderAbout()}
    ${renderServices()}
    ${renderProducts()}
    ${renderAI()}
    ${renderProcess()}
    ${renderTestimonials()}
    ${renderFAQ()}
    ${renderCTA()}
    ${renderContact()}
  </main>
  ${renderFooter()}
`

initScrollReveal()
initNavbar()
initStatCounters()
initFAQ()
initContactForm()
initProductButtons()
initSmoothScroll()
