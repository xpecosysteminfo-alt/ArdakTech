export interface NavLink {
  label: string
  href: string
}

export interface Service {
  icon: string
  title: string
  description: string
}

export interface Product {
  name: string
  tagline: string
  description: string
  tags: string[]
  gradient: string
  icon: string
}

export interface Testimonial {
  quote: string
  author: string
  role: string
  company: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface FAQ {
  question: string
  answer: string
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'AI', href: '#ai' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export const stats: Stat[] = [
  { value: 12, suffix: '+', label: 'Products Shipped' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 50, suffix: 'K+', label: 'Active Users' },
  { value: 3, suffix: 'x', label: 'Avg. Productivity Gain' },
]

export const services: Service[] = [
  {
    icon: '🤖',
    title: 'AI-Powered SaaS',
    description: 'End-to-end SaaS platforms with intelligent automation, natural language interfaces, and predictive analytics built in from day one.',
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications designed for productivity, with offline-first architecture and seamless sync.',
  },
  {
    icon: '⚡',
    title: 'Workflow Automation',
    description: 'Custom automation pipelines that eliminate repetitive tasks and connect your tools into one intelligent workflow.',
  },
  {
    icon: '🧠',
    title: 'AI Integration',
    description: 'Embed cutting-edge LLMs, computer vision, and machine learning into your existing products without the complexity.',
  },
  {
    icon: '📊',
    title: 'Data Intelligence',
    description: 'Transform raw data into actionable insights with real-time dashboards, anomaly detection, and smart reporting.',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'SOC 2-ready architecture, end-to-end encryption, and privacy-first AI that keeps your data where it belongs.',
  },
]

export const products: Product[] = [
  {
    name: 'Fortune AI',
    tagline: 'Intelligent Business Assistant',
    description: 'An AI copilot that understands your business context, automates decisions, and surfaces insights before you ask.',
    tags: ['AI', 'Analytics', 'Automation'],
    gradient: 'from-cyan-500/20 to-blue-600/20',
    icon: '✦',
  },
  {
    name: 'FlowDesk',
    tagline: 'Unified Productivity Hub',
    description: 'One workspace for tasks, docs, and team communication — powered by AI that learns how your team works best.',
    tags: ['SaaS', 'Collaboration', 'AI'],
    gradient: 'from-violet-500/20 to-purple-600/20',
    icon: '◈',
  },
  {
    name: 'PulseMetrics',
    tagline: 'Real-Time Analytics',
    description: 'Live dashboards with AI-driven anomaly detection, forecasting, and natural language query for your KPIs.',
    tags: ['Analytics', 'Dashboard', 'ML'],
    gradient: 'from-emerald-500/20 to-teal-600/20',
    icon: '◎',
  },
  {
    name: 'ScribeGen',
    tagline: 'AI Content Engine',
    description: 'Generate, refine, and localize content at scale while maintaining your brand voice across every channel.',
    tags: ['NLP', 'Content', 'Marketing'],
    gradient: 'from-amber-500/20 to-orange-600/20',
    icon: '✎',
  },
]

export const aiFeatures = [
  {
    title: 'Natural Language Interfaces',
    description: 'Talk to your software like a colleague. Our AI understands context, intent, and nuance.',
  },
  {
    title: 'Predictive Intelligence',
    description: 'Anticipate user needs with models trained on real-world patterns, not just historical data.',
  },
  {
    title: 'Adaptive Learning',
    description: 'Products that get smarter with every interaction, personalized to each user and team.',
  },
  {
    title: 'Responsible AI',
    description: 'Transparent, auditable AI with bias detection, data privacy, and human-in-the-loop controls.',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Discover',
    description: 'We dive deep into your goals, users, and constraints to define the right problem to solve.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Rapid prototyping with real users. We validate ideas before writing production code.',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Agile development with AI at the core. Weekly demos, continuous integration, zero surprises.',
  },
  {
    step: '04',
    title: 'Launch & Scale',
    description: 'Ship confidently with monitoring, analytics, and iterative improvements driven by data.',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote: 'ArdakTech transformed our manual workflows into an intelligent system that saves our team 20 hours every week. The AI integration was seamless.',
    author: 'Sarah Chen',
    role: 'VP of Operations',
    company: 'NovaScale',
  },
  {
    quote: 'They didn\'t just build us an app — they built us a competitive advantage. Fortune AI has become indispensable to our decision-making.',
    author: 'Marcus Rivera',
    role: 'CEO',
    company: 'BrightPath Ventures',
  },
  {
    quote: 'The quality, speed, and attention to detail exceeded every expectation. ArdakTech is the partner you want when AI needs to actually work.',
    author: 'Elena Kowalski',
    role: 'CTO',
    company: 'DataForge Labs',
  },
]

export const faqs: FAQ[] = [
  {
    question: 'What types of AI do you specialize in?',
    answer: 'We work with large language models, computer vision, predictive analytics, and custom ML pipelines. We choose the right AI for your use case — not the trendiest one.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'MVPs typically ship in 6–10 weeks. Full SaaS platforms range from 3–6 months depending on scope. We prioritize getting something valuable in users\' hands fast.',
  },
  {
    question: 'Do you work with startups or enterprises?',
    answer: 'Both. We\'ve launched products for early-stage startups and built enterprise-grade systems for Fortune 500 companies. Our process scales to fit.',
  },
  {
    question: 'What makes ArdakTech different?',
    answer: 'We combine deep AI expertise with product thinking. Every feature we build must earn its place by making users measurably more productive.',
  },
]
