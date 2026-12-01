'use client'

import { useEffect, useRef, useState } from 'react'

const bookingUrl = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0KLKN3s9-RH58XDK3qU8-O_pz2Ag4u4gtV_8mY0UhbHYDfaYIXflllTLgIlgCxybCy1HwRCa2D?gv=true'

type SystemType = 'lead' | 'voice' | 'legal'
type Project = { index: string; discipline: string; title: string; description: string; contribution: string[]; outcome: [string, string][]; visual: SystemType; visualLabel: string }

const projects: Project[] = [
  {
    index: '01',
    discipline: 'PROPERTY / HOME SERVICES',
    title: 'Every enquiry, handled.',
    description: 'Answer calls, qualify the need, and book the next step.',
    contribution: ['Voice', 'Scheduling', 'Handoff'],
    outcome: [['For', 'realtors + HVAC']],
    visual: 'lead',
    visualLabel: 'Automated enquiry routing flow',
  },
  {
    index: '02',
    discipline: 'CLIENT INTAKE',
    title: 'The right call, routed.',
    description: 'Capture intent, urgency, and context before a person steps in.',
    contribution: ['Call handling', 'Qualification', 'Follow-up'],
    outcome: [['For', 'legal + service teams']],
    visual: 'voice',
    visualLabel: 'Automated client intake conversation',
  },
  {
    index: '03',
    discipline: 'KNOWLEDGE / WORKFLOWS',
    title: 'Expertise, in reach.',
    description: 'Turn your team’s know-how into useful answers and clear next actions.',
    contribution: ['Knowledge', 'Workflows', 'Human review'],
    outcome: [['Built', 'around your work']],
    visual: 'legal',
    visualLabel: 'Knowledge and workflow assistant',
  },
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="arrow-icon"><path d={diagonal ? 'M4 12 12 4M5 4h7v7' : 'M2.5 8h10m-4-4 4 4-4 4'} stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" strokeLinejoin="miter" /></svg>
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>
}

function Navigation({ onBook }: { onBook: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    if (menuOpen) {
      wasOpen.current = true
      document.querySelector<HTMLAnchorElement>('#primary-navigation a')?.focus()
    } else if (wasOpen.current) {
      wasOpen.current = false
      toggleRef.current?.focus({ preventScroll: true })
    }
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape' && menuOpen) setMenuOpen(false) }
    document.addEventListener('keydown', handleKey)
    return () => { document.body.classList.remove('menu-open'); document.removeEventListener('keydown', handleKey) }
  }, [menuOpen])
  const close = () => setMenuOpen(false)
  return <header className="site-header">
    <a href="#top" className="wordmark" aria-label="Automaxions, home"><span className="wordmark-name">AUTOMA<span className="wordmark-x">X</span>IONS</span></a>
    <nav id="primary-navigation" className={`navigation${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation" onKeyDown={event => {
      if (event.key !== 'Tab') return
      const links = event.currentTarget.querySelectorAll<HTMLElement>('a, button')
      const first = links[0]
      const last = links[links.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }}>
      <a href="#work" onClick={close}>Systems</a>
      <a href="#approach" onClick={close}>Method</a>
      <button className="nav-contact" type="button" onClick={() => { close(); onBook() }}>Book a call <Arrow diagonal /></button>
    </nav>
    <button ref={toggleRef} className={`menu-toggle${menuOpen ? ' is-open' : ''}`} type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(value => !value)}><span /><span /></button>
  </header>
}

function PointerCue() {
  const cueRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const cue = cueRef.current
    if (!cue) return
    const move = (event: PointerEvent) => {
      const target = event.target as Element | null
      cue.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`
      const isSystemArtwork = target instanceof Element && Boolean(target.closest('.system-art'))
      cue.style.opacity = isSystemArtwork ? '1' : '0'
      cue.classList.toggle('is-active', isSystemArtwork)
    }
    const hide = () => { cue.style.opacity = '0' }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', hide)
    document.addEventListener('mouseleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', hide)
      document.removeEventListener('mouseleave', hide)
    }
  }, [])
  return <div ref={cueRef} className="pointer-cue" aria-hidden="true"><span>VIEW WORK</span></div>
}

function SystemArtwork({ type, label, interactive = false }: { type: SystemType; label: string; interactive?: boolean }) {
  const [flowStep, setFlowStep] = useState(0)
  const selectedOutcome = interactive ? (flowStep === 2 ? 0 : flowStep === 3 ? 2 : -1) : 0

  useEffect(() => {
    if (!interactive || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const interval = window.setInterval(() => setFlowStep(step => (step + 1) % 4), 2300)
    return () => window.clearInterval(interval)
  }, [interactive])
  const announcements = ['New enquiry received.', 'Voice qualification in progress.', 'Qualified lead routed to follow-up.', 'Human handoff prepared.']
  const outcomes = ['Qualified request', 'Booked next step', 'Human handoff']

  return <div className={`system-art system-art--${type}`} role={interactive ? 'group' : 'img'} aria-label={label}>
    <div className="art-topline"><span>FIELD NOTE / {type === 'lead' ? 'VOICE SYSTEM' : type === 'voice' ? 'CALL ROUTING' : 'RESEARCH AGENT'}</span>{interactive ? <button className="art-flow-control" type="button" aria-label={flowStep === 3 ? 'Restart lead qualification flow' : 'Advance lead qualification flow'} onClick={() => setFlowStep(step => step === 3 ? 0 : step + 1)}><span>{String(flowStep + 1).padStart(2, '0')} / 04</span><span>{flowStep === 3 ? 'REPLAY' : 'RUN FLOW'}</span><Arrow /></button> : <span className="art-live"><i /> SYSTEM MAP</span>}</div>
    {type === 'lead' && <div className="lead-map">
      <div className={`flow-node flow-node--start${interactive && flowStep === 0 ? ' is-current' : ''}`}><span className="node-icon"><svg viewBox="0 0 20 20" fill="none"><path d="M3 5.5h14v9H3zM3 6l7 5 7-5" stroke="currentColor" strokeWidth="1.15" /></svg></span><span className="node-label">New enquiry</span><span className="node-meta">{interactive && flowStep === 0 ? 'RECEIVED' : 'TRIGGER'}</span></div>
      <div className="flow-link"><span /></div>
      <div className={`flow-node flow-node--active${(!interactive || flowStep === 1) ? ' is-current' : ''}`}><span className="node-icon"><svg viewBox="0 0 20 20" fill="none"><path d="M5.1 3.7 7.4 3l1.4 3.3-1.6 1.1a10.1 10.1 0 0 0 5.4 5.4l1.1-1.6 3.3 1.4-.7 2.3a2 2 0 0 1-2.2 1.4A13.7 13.7 0 0 1 3.7 5.9a2 2 0 0 1 1.4-2.2Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" /></svg></span><span className="node-label">Voice qualification</span><span className="node-meta">{flowStep === 1 ? 'IN PROGRESS' : flowStep > 1 ? 'COMPLETE' : 'READY'}</span></div>
      <div className="flow-split"><span /><span /><span /></div>
      <div className="flow-outcomes">{outcomes.map((outcome, index) => <div className={`outcome${index === selectedOutcome ? ' outcome--blue is-current' : ''}`} key={outcome}><i />{outcome}</div>)}</div>
      {interactive && <span className="sr-only" aria-live="polite">{announcements[flowStep]}</span>}
    </div>}
    {type === 'voice' && <div className="voice-demo"><div className="call-status"><span className="call-ring"><i /></span><div><strong>Inbound conversation</strong><span>Intent-led routing / active</span></div><span className="timer">LIVE</span></div><div className="transcript"><span className="speaker">ASSISTANT</span><p>“I can help with that. What should we know before we get started?”</p><span className="speaker speaker--visitor">CALLER</span><p className="reply">“I need some help and would like to book a time.”</p></div><div className="voice-wave" aria-hidden="true">{Array.from({ length: 44 }, (_, i) => <i key={i} style={{ '--wave': `${12 + ((i * 37) % 78)}%` } as React.CSSProperties} />)}</div><div className="call-footer"><span>UNDERSTANDS NATURAL SPEECH</span><span>HUMAN HANDOFF AVAILABLE</span></div></div>}
    {type === 'legal' && <div className="legal-demo"><aside className="research-sidebar"><span className="research-logo"><BrandMark /> TEAM KNOWLEDGE</span><span className="side-caption">WORKSPACE</span><span className="side-active">Quick answers</span><span className="side-item">Workflow library</span><span className="side-item">Human handoff</span><div className="side-region"><span className="side-caption">YOUR PLAYBOOK</span><strong>Connected</strong></div></aside><div className="research-content"><div className="research-heading"><span>RESEARCH BRIEF / 001</span><span className="research-status"><i /> SOURCES READY</span></div><h3>Answers, with context.</h3><div className="research-query">Search your team knowledge<span>QUERY</span></div><div className="source-result"><span className="source-index">01</span><div><strong>Team playbook</strong><span>Useful guidance, ready when it is.</span></div><Arrow diagonal /></div><div className="source-result"><span className="source-index">02</span><div><strong>Next action</strong><span>Context ready for a human handoff.</span></div><Arrow diagonal /></div><div className="research-footer"><span>DRAFT FOR PROFESSIONAL REVIEW</span><span>ESCALATION / READY</span></div></div></div>}
    <div className="art-coordinate">SYSTEM DEMO <span>/</span> {type === 'lead' ? 'LEAD QUALIFICATION' : type === 'voice' ? 'VOICE ROUTING' : 'LEGAL RESEARCH'}</div>
  </div>
}

function Hero({ onBook }: { onBook: () => void }) {
  return <section className="hero" id="top">
    <div className="hero-grid" aria-hidden="true"><span /><span /><span /><span /><span /></div>
    <div className="hero-layout">
      <div className="hero-copy"><p className="eyebrow hero-eyebrow"><span className="eyebrow-square" /> INDEPENDENT SYSTEMS ENGINEERING</p>
        <h1>Make room for<br /><span>the real work.</span></h1>
        <div className="hero-lower"><p className="hero-intro">AI for property, legal &amp; home services.</p><div className="hero-actions"><button type="button" className="primary-link" onClick={onBook}>Book a call <Arrow diagonal /></button><a href="#work" className="text-link">Explore systems <Arrow /></a></div></div>
      </div>
      <div className="hero-display"><SystemArtwork type="lead" label="Interactive automated lead qualification flow" interactive /><div className="hero-caption"><span>01 / 03</span><span>One workflow. Clear outcomes.</span><span>EXPLORE SYSTEMS <span className="caption-arrow">↓</span></span></div></div>
    </div>
    <div className="hero-baseline"><span>VOICE SYSTEMS</span><span>WORKFLOW SYSTEMS</span><span>KNOWLEDGE SYSTEMS</span><span className="hero-index">BUILT FOR REAL WORK</span></div>
  </section>
}

function Project({ project }: { project: typeof projects[number] }) {
  return <article className={`project project--${project.visual}`}>
    <div className="project-top"><span className="project-number">{project.index} <span>/ 03</span></span><span className="project-discipline">{project.discipline}</span></div>
    <div className="project-body"><div className="project-copy"><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="contribution-list">{project.contribution.map(item => <span key={item}>{item}</span>)}</div><div className="project-outcomes">{project.outcome.map(([value, label]) => <div className="outcome-fact" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></div><SystemArtwork type={project.visual} label={project.visualLabel} /></div>
  </article>
}

function Work() {
  return <section id="work" className="work section-pad">    <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-square" /> MADE FOR YOUR WORK</p><h2>Less chasing.<br /><span>More moving.</span></h2></div><p className="section-aside">One system.<br />Your way of working.</p></div><div className="project-list">{projects.map(project => <Project key={project.index} project={project} />)}</div></section>
}

function Approach({ onBook }: { onBook: () => void }) {
  const steps = [
    ['01', 'Find the friction'],
    ['02', 'Build around you'],
    ['03', 'Keep people in control'],
  ]
  return <section id="approach" className="approach section-pad"><div className="approach-heading"><p className="eyebrow"><span className="eyebrow-square" /> THE APPROACH</p><h2>Useful by design.<br /><span>Human by default.</span></h2></div><div className="approach-steps">{steps.map(([number, title]) => <article className="approach-step" key={number}><span>{number}</span><h3>{title}</h3></article>)}</div><button type="button" className="approach-cta" onClick={onBook}>Map your workflow <Arrow diagonal /></button></section>
}

function Contact({ onBook }: { onBook: () => void }) {
  return <section id="contact" className="contact section-pad"><div className="contact-top"><p className="eyebrow"><span className="eyebrow-square" /> START WITH THE BOTTLENECK</p><span className="contact-number">PROPERTY / LEGAL / SERVICES</span></div><div className="contact-main"><h2>Make work<br /><span>work better.</span></h2><div className="contact-action"><p>Bring one problem. Leave with a next step.</p><button type="button" className="primary-link" onClick={onBook}>Book a conversation <Arrow diagonal /></button></div></div><div className="contact-bottom"><span>BUILT AROUND YOUR TEAM</span><span>PEOPLE STAY IN CONTROL</span></div></section>
}

function BookingDialog({ onClose }: { onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()
    document.body.classList.add('dialog-open')
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current()
      if (event.key !== 'Tab') return
      const focusable = document.querySelectorAll<HTMLElement>('.booking-dialog button, .booking-dialog a, .booking-dialog iframe')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    document.addEventListener('keydown', handleKey)
    return () => { document.removeEventListener('keydown', handleKey); document.body.classList.remove('dialog-open'); previousFocus?.focus() }
  }, [])

  return <div className="dialog-backdrop booking-backdrop" onClick={event => { if (event.target === event.currentTarget) onClose() }}><section className="booking-dialog" role="dialog" aria-modal="true" aria-labelledby="booking-title"><header className="booking-header"><div><p className="eyebrow"><span className="eyebrow-square" /> 20 MIN / NO PRESSURE</p><h2 id="booking-title">Let’s talk through it.</h2></div><button ref={closeButtonRef} type="button" className="dialog-close" aria-label="Close booking dialog" onClick={onClose}>×</button></header><div className="booking-toolbar"><span>Choose a time that works for you.</span><a href={bookingUrl} target="_blank" rel="noopener noreferrer">Open calendar <Arrow diagonal /></a></div><iframe className="booking-frame" src={bookingUrl} title="Book a discovery call with Arslan Abid" loading="eager" referrerPolicy="strict-origin-when-cross-origin" /></section></div>
}

function LegalDialog({ type, onClose }: { type: 'privacy' | 'terms'; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    document.body.classList.add('dialog-open')
    return () => { document.removeEventListener('keydown', handleKey); document.body.classList.remove('dialog-open'); previousFocus?.focus() }
  }, [])
  return <div className="dialog-backdrop" onClick={event => { if (event.target === event.currentTarget) onClose() }}><section className="legal-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div className="dialog-header"><h2 id="dialog-title">{type === 'privacy' ? 'Privacy' : 'Terms'}</h2><button ref={closeButtonRef} type="button" className="dialog-close" aria-label="Close dialog" onClick={onClose}>×</button></div><div className="dialog-content">{type === 'privacy' ? <><p>This portfolio does not include an on-page contact form. If you use the scheduling link, the external calendar service collects the details required to create the event under its own privacy notice. Site hosting may retain basic request logs. Refer to each service’s privacy notice for details about its data handling.</p><h3>Retention &amp; requests</h3><p>Booking details are handled by the external scheduling service; this portfolio does not provide controls for its retention. Use that service’s privacy tools to request changes or deletion.</p></> : <><p>This site describes systems and engineering work for informational purposes. Project descriptions are intentionally generalized to protect client confidentiality; they are not guarantees of future results or binding service offers.</p><h3>Use of this site</h3><p>Website content may not be copied or redistributed without permission. Any project engagement is governed by a separate written agreement. The site and its content are provided as available, without a warranty of uninterrupted access or error-free operation.</p></>}</div></section></div>
}

export default function Portfolio() {
  const [dialog, setDialog] = useState<'privacy' | 'terms' | null>(null)
  const [bookingOpen, setBookingOpen] = useState(false)
  const closeDialog = () => setDialog(null)
  const openBooking = () => setBookingOpen(true)
  return <><PointerCue /><Navigation onBook={openBooking} /><main><Hero onBook={openBooking} /><Work /><Approach onBook={openBooking} /><Contact onBook={openBooking} /></main><footer className="site-footer"><a href="#top" className="footer-mark"><BrandMark /> SYSTEMS, BUILT WITH INTENT</a><div className="footer-socials"><a href="https://www.youtube.com/@arslan_x_ai" target="_blank" rel="noopener noreferrer">YouTube <Arrow diagonal /></a><a href="https://www.linkedin.com/in/arslan-abid-95723024b?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">LinkedIn <Arrow diagonal /></a></div><span>© {new Date().getFullYear()} / AUTOMAXIONS</span><div><button type="button" onClick={() => setDialog('privacy')}>Privacy</button><button type="button" onClick={() => setDialog('terms')}>Terms</button></div></footer>{bookingOpen && <BookingDialog onClose={() => setBookingOpen(false)} />}{dialog && <LegalDialog type={dialog} onClose={closeDialog} />}</>
}
