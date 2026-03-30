import React, { useEffect, useState } from 'react'
import './index.css'

function App() {
  const [navScrolled, setNavScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Sales')

  // Navbar scroll effect
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll reveal
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (el) {
      setMenuOpen(false)
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      {/* ══ NAVBAR ══ */}
      <nav id="navbar" className={navScrolled ? 'scrolled' : ''}>
        <a href="#" className="nav-logo">
          <div className="nav-logo-icon">
            <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          Act OS
        </a>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          <li><a href="#how" onClick={(e) => { e.preventDefault(); scrollTo('#how') }}>How it works</a></li>
          <li><a href="#features" onClick={(e) => { e.preventDefault(); scrollTo('#features') }}>Features</a></li>
          <li><a href="#preview" onClick={(e) => { e.preventDefault(); scrollTo('#preview') }}>Product</a></li>
          <li><a href="#problem" onClick={(e) => { e.preventDefault(); scrollTo('#problem') }}>Why Act OS</a></li>
          <li><a href="#">Pricing</a></li>
        </ul>

        <div className="nav-cta">
          <a href="#" className="btn-ghost">Sign in</a>
          <a href="#" className="btn-primary">Get Early Access</a>
        </div>

        <button className="nav-hamburger" id="hamburger" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
      </nav>

      {/* ══ HERO ══ */}
      <section id="hero">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>

        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          AI-Powered Operating System
        </div>

        <h1 className="hero-headline">
          Your company's operating system,<br /><span className="grad">built by AI</span>
        </h1>

        <p className="hero-sub">
          Act OS transforms your workflows into CRM, ERP, dashboards, automations, and internal tools — in minutes, not months.
        </p>

        <div className="hero-buttons">
          <a href="#" className="btn-hero">Get Early Access</a>
          <a href="#" className="btn-secondary">Book a Demo →</a>
        </div>

        <div className="hero-visual">
          {/* Floating AI cards */}
          <div className="floating-ai-card card-1">
            <div className="ai-icon">
              <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2zm0 4a6 6 0 1 0 0 12A6 6 0 0 0 12 6zm1 2v4.586l2.707 2.707-1.414 1.414L11 13.414V8h2z"/></svg>
            </div>
            <div>
              <div style={{ fontSize:'0.7rem', color:'#9ca3af', fontWeight:500 }}>AI Agent</div>
              <div>Workflow mapped ✓</div>
            </div>
          </div>

          <div className="floating-ai-card card-2">
            <div className="ai-icon">
              <svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </div>
            <div>
              <div style={{ fontSize:'0.7rem', color:'#9ca3af', fontWeight:500 }}>CRM Generated</div>
              <div>Ready to launch ✓</div>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="hero-dashboard">
            <div className="dash-topbar">
              <div className="dash-dots">
                <div className="dash-dot dd-r"></div>
                <div className="dash-dot dd-y"></div>
                <div className="dash-dot dd-g"></div>
              </div>
              <div className="dash-url">app.actos.ai/dashboard</div>
            </div>

            <div className="dash-body">
              <div className="dash-sidebar">
                <div className="dash-sidebar-logo">
                  <div className="sidebar-icon-tiny"></div>
                  Act OS
                </div>
                {[
                  { label: 'Dashboard', active: true },
                  { label: 'CRM Pipeline' },
                  { label: 'Operations' },
                  { label: 'Finance ERP' },
                  { label: 'AI Agents' },
                  { label: 'Automations' },
                  { label: 'Analytics' },
                ].map((item) => (
                  <div key={item.label} className={`dash-nav-item${item.active ? ' active' : ''}`}>
                    <div className="nav-dot" style={{ background: item.active ? '#3b82f6' : '#d1d5db', boxShadow: item.active ? '0 0 6px rgba(59,130,246,0.6)' : 'none' }}></div>
                    {item.label}
                  </div>
                ))}
              </div>

              <div className="dash-main">
                <div className="dash-header-row">
                  <div className="dash-title">Overview</div>
                  <div className="dash-pill">Live</div>
                </div>

                <div className="kpi-row">
                  {[
                    { label: 'Revenue', value: '$284K', change: '↑ 18.4%' },
                    { label: 'Deals', value: '142', change: '↑ 9.2%' },
                    { label: 'Tasks Done', value: '89%', change: '↑ 4.1%' },
                    { label: 'Automations', value: '36', change: '↑ Active' },
                  ].map((kpi) => (
                    <div key={kpi.label} className="kpi-card">
                      <div className="kpi-label">{kpi.label}</div>
                      <div className="kpi-value">{kpi.value}</div>
                      <div className="kpi-change">{kpi.change}</div>
                    </div>
                  ))}
                </div>

                <div className="dash-grid-2">
                  <div className="mini-card">
                    <div className="mini-card-title">Sales Pipeline</div>
                    <div className="pipeline-list">
                      {[
                        { stage: 'Lead', pct: '88%', width: '88%' },
                        { stage: 'Qualify', pct: '65%', width: '65%' },
                        { stage: 'Propose', pct: '42%', width: '42%' },
                        { stage: 'Close', pct: '28%', width: '28%' },
                      ].map((p) => (
                        <div key={p.stage} className="pipeline-item">
                          <span style={{ width:'52px', fontSize:'0.62rem' }}>{p.stage}</span>
                          <div className="pipeline-bar-wrap"><div className="pipeline-bar" style={{ width: p.width }}></div></div>
                          <span style={{ fontSize:'0.62rem', color:'#3b82f6', fontWeight:600 }}>{p.pct}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mini-card">
                    <div className="mini-card-title">Monthly Revenue</div>
                    <div className="chart-bars">
                      {[45, 60, 52, 72, 65, 84, 78, 92, 88, 100].map((h, i) => (
                        <div key={i} className="bar" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROOF STRIP ══ */}
      <div id="proof">
        <div className="proof-track-wrap">
          <div className="proof-track">
            {((): { label: string; icon: React.ReactNode }[] => {
              const chips = [
                { label: 'CRM', icon: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
                { label: 'ERP', icon: <svg viewBox="0 0 24 24"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2"/></svg> },
                { label: 'AI Agents', icon: <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2zm0 4a6 6 0 1 0 0 12A6 6 0 0 0 12 6zm1 2v4.586l2.707 2.707-1.414 1.414L11 13.414V8h2z"/></svg> },
                { label: 'Workflow Automation', icon: <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> },
                { label: 'Dashboards', icon: <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg> },
                { label: 'Internal Tools', icon: <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg> },
                { label: 'Industry Templates', icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg> },
                { label: 'Analytics', icon: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
              ]
              return [...chips, ...chips]
            })().map((chip, i) => (
              <div key={i} className="proof-chip">
                <div className="proof-chip-icon">{chip.icon}</div>
                {chip.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ HOW IT WORKS ══ */}
      <section id="how">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Process</div>
            <h2 className="section-headline">From industry to operating<br />system in three steps</h2>
            <p className="section-sub">Our AI does the heavy lifting — you just describe how your business works.</p>
          </div>

          <div className="how-grid">
            {[
              {
                num: '01',
                title: 'Choose your industry',
                desc: 'Select from 40+ vertical industries — retail, logistics, healthcare, finance, real estate, and more. Act OS instantly understands your domain.',
                icon: <svg viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
                delay: '0s',
              },
              {
                num: '02',
                title: 'AI maps your workflows',
                desc: 'Intelligent agents analyze your business processes and automatically design your CRM, ERP, dashboards, automations, and custom tools.',
                icon: <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2zm0 4a6 6 0 1 0 0 12A6 6 0 0 0 12 6zm1 2v4.586l2.707 2.707-1.414 1.414L11 13.414V8h2z"/></svg>,
                delay: '0.1s',
              },
              {
                num: '03',
                title: 'Launch instantly',
                desc: 'Your complete operating system is deployed and ready to use — no developers required. Customize, extend, and scale as your company grows.',
                icon: <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
                delay: '0.2s',
              },
            ].map((card) => (
              <div key={card.num} className="how-card reveal" style={{ transitionDelay: card.delay }}>
                <div className="how-num">{card.num}</div>
                <div className="how-icon-wrap">{card.icon}</div>
                <div className="how-title">{card.title}</div>
                <div className="how-desc">{card.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section id="features">
        <div className="container">
          <div className="features-header reveal">
            <div className="section-label">Capabilities</div>
            <h2 className="section-headline">Everything your business<br />needs, already built</h2>
            <p className="section-sub" style={{ textAlign:'center' }}>Six powerful modules, generated automatically from your workflows.</p>
          </div>

          <div className="feat-grid">
            {[
              {
                cls: 'fi-1',
                icon: <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
                title: 'AI Workflow Generation',
                desc: 'Describe your process in plain language. AI agents instantly convert it into structured, executable software workflows tailored to your business.',
                delay: '0s',
              },
              {
                cls: 'fi-2',
                icon: <svg viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/></svg>,
                title: 'Industry Templates',
                desc: 'Pre-built, expert-designed templates for 40+ verticals. Start with the best practices for your industry, then customize every detail.',
                delay: '0.07s',
              },
              {
                cls: 'fi-3',
                icon: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>,
                title: 'CRM + ERP Unified',
                desc: 'Customer relationships and enterprise resources in one coherent system. No more data silos — your customer data flows into operations automatically.',
                delay: '0.14s',
              },
              {
                cls: 'fi-4',
                icon: <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>,
                title: 'Real-Time Dashboards',
                desc: 'Beautiful, live dashboards generated to match your KPIs. Sales, finance, operations — every metric visualized exactly how your team needs it.',
                delay: '0.07s',
              },
              {
                cls: 'fi-5',
                icon: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
                title: 'Automation Engine',
                desc: 'Set conditions, triggers, and actions — your business runs on autopilot. From lead routing to invoice creation, repetitive tasks vanish completely.',
                delay: '0.14s',
              },
              {
                cls: 'fi-6',
                icon: <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
                title: 'Custom Feature Builder',
                desc: 'Build internal tools, forms, approval flows, and portals with a natural language interface. Ship custom software in hours, not sprints.',
                delay: '0.21s',
              },
            ].map((feat) => (
              <div key={feat.title} className="feat-card reveal" style={{ transitionDelay: feat.delay }}>
                <div className={`feat-icon ${feat.cls}`}>{feat.icon}</div>
                <div className="feat-title">{feat.title}</div>
                <div className="feat-desc">{feat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRODUCT PREVIEW ══ */}
      <section id="preview">
        <div className="container">
          <div className="preview-header reveal">
            <div className="section-label">Product</div>
            <h2 className="section-headline">Your entire company,<br />one elegant interface</h2>
            <p className="section-sub">From pipeline to payroll — Act OS puts every team on the same system.</p>
          </div>

          <div className="preview-shell reveal">
            <div className="preview-topbar">
              <div className="preview-dots">
                <div className="preview-dot pd-r"></div>
                <div className="preview-dot pd-y"></div>
                <div className="preview-dot pd-g"></div>
              </div>
              <div style={{ fontFamily:'Sora,sans-serif', fontSize:'0.75rem', fontWeight:600, color:'rgba(255,255,255,0.7)' }}>Act OS — Operations</div>
              <div className="preview-tabs">
                {['Sales', 'Ops', 'Finance', 'AI'].map((tab) => (
                  <button key={tab} className={`preview-tab${activeTab === tab ? ' active' : ''}`} onClick={() => setActiveTab(tab)}>{tab}</button>
                ))}
              </div>
            </div>

            <div className="preview-body">
              <div className="preview-sidebar">
                <div className="p-sidebar-header">
                  <div className="p-logo-icon"></div>
                  <div className="p-sidebar-logo">Act OS</div>
                </div>

                <div className="p-section-label">Core</div>
                <div className="p-nav-item active">
                  <div className="p-nav-dot" style={{ background:'#3b82f6', boxShadow:'0 0 6px rgba(59,130,246,0.6)' }}></div>
                  Sales Pipeline
                </div>
                <div className="p-nav-item">
                  <div className="p-nav-dot" style={{ background:'#d1d5db' }}></div>
                  Operations Board
                </div>
                <div className="p-nav-item">
                  <div className="p-nav-dot" style={{ background:'#d1d5db' }}></div>
                  Finance Overview
                </div>

                <div className="p-section-label">AI</div>
                <div className="p-nav-item">
                  <div className="p-nav-dot" style={{ background:'#d1d5db' }}></div>
                  Task Automation
                </div>
                <div className="p-nav-item">
                  <div className="p-nav-dot" style={{ background:'#d1d5db' }}></div>
                  AI Copilots
                </div>

                <div className="p-section-label">Analytics</div>
                <div className="p-nav-item">
                  <div className="p-nav-dot" style={{ background:'#d1d5db' }}></div>
                  Dashboards
                </div>
                <div className="p-nav-item">
                  <div className="p-nav-dot" style={{ background:'#d1d5db' }}></div>
                  Reports
                </div>
              </div>

              <div className="preview-main">
                <div className="pm-header">
                  <div className="pm-title">Sales Pipeline — Q2 2025</div>
                  <div className="pm-actions">
                    <button className="pm-btn pm-btn-ghost">Filter</button>
                    <button className="pm-btn pm-btn-primary">+ New Deal</button>
                  </div>
                </div>

                <div className="pm-stats">
                  {[
                    { label: 'Total Pipeline', value: '$1.2M', badge: '↑ 22%' },
                    { label: 'Deals Open', value: '48', badge: '↑ 8%' },
                    { label: 'Win Rate', value: '34%', badge: '↑ 5%' },
                    { label: 'Avg. Deal Size', value: '$24K', badge: '↑ 11%' },
                  ].map((stat) => (
                    <div key={stat.label} className="pm-stat">
                      <div className="pm-stat-label">{stat.label}</div>
                      <div className="pm-stat-value">{stat.value}</div>
                      <div className="pm-stat-badge">{stat.badge}</div>
                    </div>
                  ))}
                </div>

                <div className="pm-grid-2">
                  <div className="pm-card">
                    <div className="pm-card-title">Pipeline Board <div className="pm-card-dot"></div></div>
                    <div className="kanban-cols">
                      <div className="kanban-col">
                        <div className="kanban-col-header">Lead</div>
                        {['Apex Corp', 'Nova Health', 'BlueLine'].map((name) => (
                          <div key={name} className="kanban-item"><div className="kanban-item-dot" style={{ background:'#60a5fa' }}></div>{name}</div>
                        ))}
                      </div>
                      <div className="kanban-col">
                        <div className="kanban-col-header">Qualify</div>
                        {['Orion Fin.', 'Vertex AI'].map((name) => (
                          <div key={name} className="kanban-item"><div className="kanban-item-dot" style={{ background:'#f59e0b' }}></div>{name}</div>
                        ))}
                      </div>
                      <div className="kanban-col">
                        <div className="kanban-col-header">Close</div>
                        {['DataSoft', 'RealEdge'].map((name) => (
                          <div key={name} className="kanban-item"><div className="kanban-item-dot" style={{ background:'#22c55e' }}></div>{name}</div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pm-card">
                    <div className="pm-card-title">Revenue Trend <div className="pm-card-dot"></div></div>
                    <div className="area-chart-wrap">
                      {[35, 48, 41, 62, 55, 78, 70, 88, 82, 100, 94, 96].map((h, i) => (
                        <div key={i} className="area-bar" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                    <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.6rem', color:'#9ca3af', marginTop:'5px' }}>
                      {['Jan','Mar','May','Jul','Sep','Nov','Dec'].map((m) => <span key={m}>{m}</span>)}
                    </div>
                    <div className="ai-copilot-row">
                      <div className="copilot-avatar">
                        <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2zm0 4a6 6 0 1 0 0 12A6 6 0 0 0 12 6zm1 2v4.586l2.707 2.707-1.414 1.414L11 13.414V8h2z"/></svg>
                      </div>
                      <div><strong style={{ color:'var(--blue-royal)' }}>AI Insight:</strong> Q4 pipeline is tracking 22% above target. 3 deals at risk — recommend follow-up automation.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROBLEM / SOLUTION ══ */}
      <section id="problem">
        <div className="container">
          <div className="reveal">
            <div className="section-label">The Shift</div>
            <h2 className="section-headline">Software shouldn't be built.<br />It should be generated.</h2>
          </div>

          <div className="ps-grid">
            <div className="ps-card problem reveal">
              <div className="ps-icon problem-icon">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
              </div>
              <div className="ps-title">The old way</div>
              <p className="ps-text">Most businesses still run on spreadsheets, disconnected SaaS tools, and manual processes that don't talk to each other.</p>
              <ul className="ps-list">
                {[
                  '6–18 months to build custom software',
                  '$200K+ in developer and integration costs',
                  'Data siloed across 8–12 different tools',
                  'Teams spending 40% of time on manual work',
                ].map((item) => (
                  <li key={item}>
                    <div className="ps-check"><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="ps-card solution reveal" style={{ transitionDelay: '0.12s' }}>
              <div className="ps-icon solution-icon">
                <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <div className="ps-title">Act OS converts how your company works into software instantly.</div>
              <p className="ps-text">Choose your industry, describe your workflows, and Act OS generates your entire operating system — CRM, ERP, dashboards, automations.</p>
              <ul className="ps-list">
                {[
                  'Full system live in under 60 minutes',
                  'Zero developers needed to launch',
                  'All data unified in one platform',
                  'AI agents automate repetitive workflows',
                ].map((item) => (
                  <li key={item}>
                    <div className="ps-check"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FINAL CTA ══ */}
      <section id="cta">
        <div className="container" style={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
          <div className="reveal" style={{ textAlign:'center' }}>
            <div className="section-label" style={{ justifyContent:'center' }}>Get Started</div>
            <h2 className="cta-headline">From workflow<br />to execution</h2>
            <p className="cta-sub">Join forward-thinking companies building their operating system with Act OS. Early access is limited.</p>

            <a href="#" className="btn-cta-main">
              Start Building with Act OS
              <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>

            <div className="cta-trust">
              {[
                { label: 'Enterprise-grade security', icon: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
                { label: 'SOC 2 compliant', icon: <svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg> },
                { label: 'Setup in under 60 minutes', icon: <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2zm0 4a6 6 0 1 0 0 12A6 6 0 0 0 12 6zm1 2v4.586l2.707 2.707-1.414 1.414L11 13.414V8h2z"/></svg> },
              ].map((t) => (
                <div key={t.label} className="trust-item">{t.icon}{t.label}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer>
        <div className="footer-grid">
          <div>
            <a href="#" className="nav-logo" style={{ marginBottom:0 }}>
              <div className="nav-logo-icon">
                <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              Act OS
            </a>
            <p className="footer-brand-desc">AI agents that build your company's operating system. Turn business workflows into action.</p>
          </div>

          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
            { title: 'Docs', links: ['Getting Started', 'API Reference', 'Guides', 'Examples'] },
            { title: 'Contact', links: ['hello@actos.ai', 'Book a Demo', 'Support', 'Community'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Security', 'Cookies'] },
          ].map((col) => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              <ul className="footer-links">
                {col.links.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">© 2025 Act OS. All rights reserved.</div>
          <div className="footer-status">
            <div className="status-dot"></div>
            All systems operational
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
