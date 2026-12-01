'use client'

import { useEffect, useRef, useState } from 'react'

const bookingUrl = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0KLKN3s9-RH58XDK3qU8-O_pz2Ag4u4gtV_8mY0UhbHYDfaYIXflllTLgIlgCxybCy1HwRCa2D?gv=true'

type SystemType = 'lead' | 'voice' | 'legal'
type Project = { index: string; discipline: string; title: string; description: string; contribution: string[]; outcome: [string, string][]; visual: SystemType; visualLabel: string }

const projects: Project[] = [
  {
    index: '01',
    discipline: 'VOICE AUTOMATION / LEAD SYSTEMS',
    title: 'Lead qualification, at the speed of a conversation.',
    description: 'An outbound voice system that contacts new property enquiries, qualifies intent in natural conversation, scores readiness, and routes promising leads to a human agent.',
    contribution: ['Outbound voice agent', 'Qualification logic', 'Intent scoring', 'CRM integration', 'Human handoff'],
    outcome: [['100s', 'leads qualified daily'], ['<60s', 'response per lead'], ['24/7', 'lead coverage']],
    visual: 'lead',
    visualLabel: 'Lead qualification flow',
  },
  {
    index: '02',
    discipline: 'VOICE AUTOMATION / PROPERTY ENQUIRIES',
    title: 'A more considered first response.',
    description: 'A fully built inbound and outbound phone agent that understands natural speech, qualifies buyers in real time, and routes promising conversations to a sales team. It is not yet live: local telecom regulations restrict SIP-based AI calling, so a compliant path to launch is being monitored.',
    contribution: ['Inbound call agent', 'Outbound follow-up', 'Lead qualification', 'CRM integration', 'Human handoff'],
    outcome: [['Built', 'tested end to end'], ['Not live', 'SIP rules restrict launch']],
    visual: 'voice',
    visualLabel: 'Voice agent conversation',
  },
  {
    index: '03',
    discipline: 'LEGAL TECHNOLOGY / KNOWLEDGE SYSTEMS',
    title: 'Legal research that moves into action.',
    description: 'An agentic assistant that researches Indian case law, drafts jurisdiction-aware documents, answers client questions, and escalates complex matters with context prepared.',
    contribution: ['Legal research', 'Retrieval-augmented generation', 'Document drafting', 'Client chat', 'Lawyer escalation'],
    outcome: [['Research', 'Indian case law'], ['Workflow', 'human escalation']],
    visual: 'legal',
    visualLabel: 'Legal research workflow',
  },
]

const faqs = [
  ['How do you scope a project?', 'We begin with the workflow, tools already in use, and the outcome that matters. From there, we outline what is practical to automate, the necessary integrations, and a project-based estimate before work begins.'],
  ['How long does implementation take?', 'Many projects reach a working system in two to four weeks. The actual schedule depends on integrations, review cycles, and the complexity of the workflow. The scope and timeline are agreed before development starts.'],
  ['Can a system hand work to a person?', 'Yes. Human handoff is part of the system design: define which cases the automation can handle and route exceptions or high-intent conversations to the appropriate person.'],
  ['What do you need from our team?', 'A clear view of the current process, access to the tools involved, and a point person who can review and test the system. We help map the rest during discovery.'],
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="arrow-icon"><path d={diagonal ? 'M4 12 12 4M5 4h7v7' : 'M2.5 8h10m-4-4 4 4-4 4'} stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" strokeLinejoin="miter" /></svg>
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>
}

function Navigation() {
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
      const links = event.currentTarget.querySelectorAll<HTMLAnchorElement>('a')
      const first = links[0]
      const last = links[links.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }}>
      <a href="#work" onClick={close}>Selected work <span>03</span></a>
      <a href="#approach" onClick={close}>Approach</a>
      <a href="#faq" onClick={close}>FAQ</a>
      <a className="nav-contact" href="#contact" onClick={close}>Start a conversation <Arrow diagonal /></a>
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
  const announcements = ['New enquiry received.', 'Voice qualification in progress.', 'Qualified lead routed to follow-up.', 'Human handoff prepared.']
  const outcomes = ['Qualified lead', 'Follow-up', 'Human handoff']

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
    {type === 'voice' && <div className="voice-demo"><div className="call-status"><span className="call-ring"><i /></span><div><strong>Inbound conversation</strong><span>Intent-led routing / active</span></div><span className="timer">LIVE</span></div><div className="transcript"><span className="speaker">AGENT</span><p>“I can help you find the right next step. What would you like to know about the property?”</p><span className="speaker speaker--visitor">CALLER</span><p className="reply">“I’d like to learn more and arrange a time to view it.”</p></div><div className="voice-wave" aria-hidden="true">{Array.from({ length: 44 }, (_, i) => <i key={i} style={{ '--wave': `${12 + ((i * 37) % 78)}%` } as React.CSSProperties} />)}</div><div className="call-footer"><span>UNDERSTANDS NATURAL SPEECH</span><span>HUMAN HANDOFF AVAILABLE</span></div></div>}
    {type === 'legal' && <div className="legal-demo"><aside className="research-sidebar"><span className="research-logo"><BrandMark /> CASE RESEARCH</span><span className="side-caption">WORKSPACE</span><span className="side-active">Research brief</span><span className="side-item">Sources</span><span className="side-item">Draft document</span><div className="side-region"><span className="side-caption">JURISDICTION</span><strong>India</strong></div></aside><div className="research-content"><div className="research-heading"><span>RESEARCH BRIEF / 001</span><span className="research-status"><i /> SOURCES READY</span></div><h3>Question, considered.</h3><div className="research-query">Search case law or statutes<span>QUERY</span></div><div className="source-result"><span className="source-index">01</span><div><strong>Case law &amp; statutes</strong><span>Relevant passages surfaced from the knowledge base.</span></div><Arrow diagonal /></div><div className="source-result"><span className="source-index">02</span><div><strong>Jurisdiction context</strong><span>References organized for review and drafting.</span></div><Arrow diagonal /></div><div className="research-footer"><span>DRAFT FOR PROFESSIONAL REVIEW</span><span>ESCALATION / READY</span></div></div></div>}
    <div className="art-coordinate">SYSTEM DEMO <span>/</span> {type === 'lead' ? 'LEAD QUALIFICATION' : type === 'voice' ? 'VOICE ROUTING' : 'LEGAL RESEARCH'}</div>
  </div>
}

function Hero() {
  return <section className="hero" id="top">
    <div className="hero-grid" aria-hidden="true"><span /><span /><span /><span /><span /></div>
    <div className="hero-layout">
      <div className="hero-copy"><p className="eyebrow hero-eyebrow"><span className="eyebrow-square" /> INDEPENDENT AI / SYSTEMS ENGINEERING</p>
        <h1>Software that<br /><span>does the work.</span></h1>
        <div className="hero-lower"><p className="hero-intro">Voice agents, intelligent workflows, and custom platforms—designed around the real work people need to get done.</p><a href="#work" className="text-link">Explore selected work <Arrow /></a></div>
      </div>
      <div className="hero-display"><SystemArtwork type="lead" label="Interactive automated lead qualification flow" interactive /><div className="hero-caption"><span>01 / 03</span><span>A workflow, made visible.</span><span>SCROLL TO EXPLORE <span className="caption-arrow">↓</span></span></div></div>
    </div>
    <div className="hero-baseline"><span>AI VOICE SYSTEMS</span><span>CUSTOM SOFTWARE</span><span>HUMAN-CENTERED AUTOMATION</span><span className="hero-index">BUILD / 2022—PRESENT</span></div>
  </section>
}

function Project({ project }: { project: typeof projects[number] }) {
  return <article className={`project project--${project.visual}`}>
    <div className="project-top"><span className="project-number">{project.index} <span>/ 03</span></span><span className="project-discipline">{project.discipline}</span></div>
    <div className="project-body"><div className="project-copy"><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="project-contribution"><span className="micro-label">MY CONTRIBUTION</span><div className="contribution-list">{project.contribution.map(item => <span key={item}>{item}</span>)}</div></div><div className="project-outcomes">{project.outcome.map(([value, label]) => <div className="outcome-fact" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></div><SystemArtwork type={project.visual} label={project.visualLabel} /></div>
  </article>
}

function Work() {
  return <section id="work" className="work section-pad"><div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-square" /> A SELECTION OF BUILT SYSTEMS</p><h2>Work, in<br /><span>the real world.</span></h2></div><p className="section-aside">Three distinct challenges.<br />Designed, built, and made useful.</p></div><div className="project-list">{projects.map(project => <Project key={project.index} project={project} />)}</div></section>
}

function Product() {
  return <section className="product section-pad" id="approach"><div className="product-head"><p className="eyebrow"><span className="eyebrow-square" /> INDEPENDENT PRODUCT</p><span className="product-state"><i /> IN DEVELOPMENT</span></div><div className="product-layout"><div><p className="product-kicker">REAL ESTATE TEAM TRAINING PLATFORM</p><h2>Practice the<br /><span>conversation.</span></h2></div><div className="product-copy"><p>A training and onboarding platform for property teams. Practice calls with AI personas, work through guided onboarding tasks, and get voice coaching shaped around a team’s own playbook.</p><div className="product-feature"><span>01</span><span>90 AI lead personas for distinct buyer conversations</span></div><div className="product-feature"><span>02</span><span>Manager-led tasks and structured learning</span></div><div className="product-feature"><span>03</span><span>Learning modules in a team academy</span></div><div className="product-feature"><span>04</span><span>Voice coaching grounded in team knowledge</span></div><p className="product-footnote">In development. Product details are intentionally limited until launch.</p></div></div><div className="product-rule"><span>PRODUCT / 001</span><span>LEARN BY DOING</span></div></section>
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  return <section id="faq" className="faq section-pad"><div className="faq-intro"><p className="eyebrow"><span className="eyebrow-square" /> A FEW GOOD QUESTIONS</p><h2>Clear answers.<br /><span>No theatre.</span></h2></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item${openIndex === index ? ' is-open' : ''}`} key={question}><button className="faq-question" type="button" aria-expanded={openIndex === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenIndex(openIndex === index ? null : index)}><span className="faq-count">0{index + 1}</span><span>{question}</span><span className="faq-plus" aria-hidden="true" /></button><div id={`faq-answer-${index}`} className="faq-answer" hidden={openIndex !== index}><p>{answer}</p></div></div>)}</div></section>
}

function Contact() {
  return <section id="contact" className="contact section-pad"><div className="contact-top"><p className="eyebrow"><span className="eyebrow-square" /> HAVE A GOOD PROBLEM?</p><span className="contact-number">LET’S MAKE IT WORK.</span></div><div className="contact-main"><h2>Start with<br /><span>the real problem.</span></h2><div className="contact-action"><p>A focused conversation. No pitch deck, no obligation—just a clear view of what’s possible.</p><a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="primary-link">Book a discovery call <Arrow diagonal /></a><span className="contact-duration">DISCOVERY <i /> VIDEO CALL</span></div></div><div className="contact-bottom"><span>INDEPENDENT / BUILT SYSTEMS</span><span>THOUGHTFULLY BUILT, END TO END</span></div></section>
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
  return <div className="dialog-backdrop" onClick={event => { if (event.target === event.currentTarget) onClose() }}><section className="legal-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div className="dialog-header"><h2 id="dialog-title">{type === 'privacy' ? 'Privacy' : 'Terms'}</h2><button ref={closeButtonRef} type="button" className="dialog-close" aria-label="Close dialog" onClick={onClose}>×</button></div><div className="dialog-content">{type === 'privacy' ? <><p>This portfolio does not include an on-page contact form. If you use the scheduling link, the external calendar service collects the details required to create the event under its own privacy notice. Site hosting may retain basic request logs. Refer to each service’s privacy notice for details about its data handling.</p><h3>Retention &amp; requests</h3><p>Booking details are handled by the external scheduling service; this portfolio does not provide controls for its retention. Use that service’s privacy tools to request changes or deletion.</p></> : <><p>This site describes software and engineering work for informational purposes. Project descriptions are intentionally generalized to protect client confidentiality; they are not guarantees of future results or binding service offers.</p><h3>Use of this site</h3><p>Website content may not be copied or redistributed without permission. Any project engagement is governed by a separate written agreement. The site and its content are provided as available, without a warranty of uninterrupted access or error-free operation.</p></>}</div></section></div>
}

export default function Portfolio() {
  const [dialog, setDialog] = useState<'privacy' | 'terms' | null>(null)
  const closeDialog = () => setDialog(null)
  return <><PointerCue /><Navigation /><main><Hero /><Work /><Product /><FAQ /><Contact /></main><footer className="site-footer"><a href="#top" className="footer-mark"><BrandMark /> INDEPENDENT ENGINEERING</a><span>© {new Date().getFullYear()} / SELECTED WORK</span><div><button type="button" onClick={() => setDialog('privacy')}>Privacy</button><button type="button" onClick={() => setDialog('terms')}>Terms</button></div></footer>{dialog && <LegalDialog type={dialog} onClose={closeDialog} />}</>
}
