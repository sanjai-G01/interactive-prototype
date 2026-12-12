import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  CircleHelp,
  Compass,
  Layers2,
  Link2,
  MousePointer2,
  Play,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
  TicketCheck,
  X,
  Zap,
} from 'lucide-react'
import './App.css'

type ScreenId = 'discover' | 'event' | 'tickets' | 'confirmed' | 'saved'
type FlowScreen = { id: ScreenId; title: string; kind: string; detail: string }
type Transition = 'instant' | 'dissolve' | 'slide'
type FeedbackResponse = { rating: number; note: string; submittedAt: string }

const starterScreens: FlowScreen[] = [
  { id: 'discover', title: 'Discover', kind: 'Start point', detail: '2 connections' },
  { id: 'event', title: 'Event details', kind: 'Screen', detail: '1 connection' },
  { id: 'tickets', title: 'Choose tickets', kind: 'Screen', detail: '2 connections' },
  { id: 'confirmed', title: "You're going!", kind: 'End point', detail: '1 connection' },
]

const tutorialTasks = [
  { title: 'Connect your first screen', detail: 'Select the event card on Discover to open its details.' },
  { title: 'Choose a transition', detail: 'Try Slide in the Prototype panel, then present the flow.' },
  { title: 'Run a quick test', detail: 'Ask a friend to book a ticket and leave one piece of feedback.' },
]

function App() {
  const [screens, setScreens] = useState(starterScreens)
  const [activeScreen, setActiveScreen] = useState<ScreenId>('discover')
  const [transition, setTransition] = useState<Transition>('slide')
  const [isPresenting, setIsPresenting] = useState(false)
  const [showHotspots, setShowHotspots] = useState(false)
  const [tutorialOpen, setTutorialOpen] = useState(false)
  const [tutorialStep, setTutorialStep] = useState(0)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [feedbackNote, setFeedbackNote] = useState('')
  const [rating, setRating] = useState(4)
  const [feedbackSent, setFeedbackSent] = useState(false)
  const [feedbackResponses, setFeedbackResponses] = useState<FeedbackResponse[]>(() => {
    try {
      const savedResponses = localStorage.getItem('offbeat-feedback-responses')
      const parsedResponses: unknown = savedResponses ? JSON.parse(savedResponses) : []
      return Array.isArray(parsedResponses) ? parsedResponses as FeedbackResponse[] : []
    } catch {
      return []
    }
  })
  const feedbackCount = Math.max(feedbackResponses.length, Number(localStorage.getItem('offbeat-feedback-count') ?? 0))
  const clarityScore = feedbackResponses.length > 0
    ? (feedbackResponses.reduce((total, response) => total + response.rating, 0) / feedbackResponses.length).toFixed(1)
    : '—'
  const [ticketCount, setTicketCount] = useState(1)
  const [ticketType, setTicketType] = useState<'early' | 'door'>('early')
  const [notice, setNotice] = useState('')
  const [motionKey, setMotionKey] = useState(0)

  const currentIndex = screens.findIndex((screen) => screen.id === activeScreen)
  const currentTitle = screens[currentIndex]?.title ?? 'Discover'

  function navigateTo(screen: ScreenId) {
    setActiveScreen(screen)
    setMotionKey((key) => key + 1)
  }

  function addScreen() {
    if (!screens.some((screen) => screen.id === 'saved')) {
      setScreens((existing) => [...existing, { id: 'saved', title: 'Saved events', kind: 'Screen', detail: '1 connection' }])
    }
    navigateTo('saved')
  }

  function sendFeedback() {
    const updatedResponses = [...feedbackResponses, { rating, note: feedbackNote.trim(), submittedAt: new Date().toISOString() }]
    localStorage.setItem('offbeat-feedback-responses', JSON.stringify(updatedResponses))
    localStorage.setItem('offbeat-feedback-count', String(updatedResponses.length))
    setFeedbackResponses(updatedResponses)
    setFeedbackSent(true)
  }

  function showNotice(message: string) {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }

  function renderPrototypeScreen() {
    if (activeScreen === 'event') {
      return (
        <>
          <div className="screen-heading"><span>FRIDAY, OCT 18 · BROOKLYN</span><h2>Make a night<br />of it.</h2><p>Three rooms. One very good lineup.</p></div>
          <div className="gig-poster poster-detail"><span className="poster-kicker">OFFBEAT PRESENTS</span><strong>NIGHT<br />SHIFT</strong><span className="poster-foot">DOORS AT 9 PM <i>•</i> 21+</span><span className="poster-sun" /></div>
          <div className="event-meta"><div><strong>Night Shift: Vol. 04</strong><span>Elsewhere · Brooklyn, NY</span></div><span className="event-price">$18</span></div>
          <div className="lineup"><span>THE LINEUP</span><p>DJ Seinfeld <i>·</i> Logic1000 <i>·</i> Yu Su</p></div>
          <button className={`phone-primary ${showHotspots ? 'hotspot-active' : ''}`} onClick={() => navigateTo('tickets')}>Get tickets <ArrowRight size={16} />{showHotspots && <span className="hotspot-tag">Tap</span>}</button>
        </>
      )
    }

    if (activeScreen === 'tickets') {
      return (
        <>
          <button className="phone-back" onClick={() => navigateTo('event')}><ArrowLeft size={15} /> Event details</button>
          <div className="screen-heading ticket-heading"><span>ONE LAST THING</span><h2>Pick your<br />ticket.</h2><p>Both options get you into the same good time.</p></div>
          <button className={`ticket-option ${ticketType === 'early' ? 'selected' : ''}`} onClick={() => setTicketType('early')}><span className="ticket-radio" /><span><strong>Early bird</strong><small>Limited release</small></span><b>$18</b></button>
          <button className={`ticket-option ${ticketType === 'door' ? 'selected' : ''}`} onClick={() => setTicketType('door')}><span className="ticket-radio" /><span><strong>At the door</strong><small>Pay at entry</small></span><b>$24</b></button>
          <div className="quantity-row"><span>How many?</span><div className="stepper"><button aria-label="Remove a ticket" onClick={() => setTicketCount((count) => Math.max(1, count - 1))}>−</button><b>{ticketCount}</b><button aria-label="Add a ticket" onClick={() => setTicketCount((count) => Math.min(8, count + 1))}>+</button></div></div>
          <button className={`phone-primary ${showHotspots ? 'hotspot-active' : ''}`} onClick={() => navigateTo('confirmed')}>Continue · ${ticketCount * (ticketType === 'early' ? 18 : 24)} <ArrowRight size={16} />{showHotspots && <span className="hotspot-tag">Tap</span>}</button>
          <p className="phone-fineprint">No payment needed for this prototype</p>
        </>
      )
    }

    if (activeScreen === 'confirmed') {
      return (
        <div className="confirmation-screen">
          <div className="confirmation-mark"><Check size={26} /></div>
          <span className="eyebrow">IT'S A PLAN</span>
          <h2>You're<br />going.</h2>
          <p>Your {ticketCount} {ticketCount === 1 ? 'ticket is' : 'tickets are'} saved right here. See you on the dance floor.</p>
          <div className="mini-ticket"><div><span>NIGHT SHIFT · VOL. 04</span><strong>OCT 18 <i>·</i> 9:00 PM</strong><small>Elsewhere, Brooklyn</small></div><TicketCheck size={23} /></div>
          <button className={`phone-primary ${showHotspots ? 'hotspot-active' : ''}`} onClick={() => navigateTo('discover')}>Back to discover <ArrowRight size={16} />{showHotspots && <span className="hotspot-tag">Tap</span>}</button>
        </div>
      )
    }

    if (activeScreen === 'saved') {
      return (
        <>
          <div className="screen-heading"><span>YOUR SHORTLIST</span><h2>Good nights,<br />on hold.</h2><p>One event saved for later.</p></div>
          <div className="saved-card"><div className="saved-art"><span>NS<br />04</span></div><div><span className="tiny-label">FRI · OCT 18</span><strong>Night Shift: Vol. 04</strong><small>Elsewhere · Brooklyn</small></div><Bookmark size={16} fill="currentColor" /></div>
          <button className={`phone-primary ${showHotspots ? 'hotspot-active' : ''}`} onClick={() => navigateTo('event')}>See event details <ArrowRight size={16} />{showHotspots && <span className="hotspot-tag">Tap</span>}</button>
        </>
      )
    }

    return (
      <>
        <div className="home-topline"><div className="mini-brand"><span className="mini-brand-mark">o</span><strong>offbeat</strong></div><button className="avatar-button" aria-label="Your profile">J</button></div>
        <div className="screen-heading home-heading"><span>FRIDAY, OCT 18 · BROOKLYN</span><h2>Find your next<br />good night.</h2><p>Little plans. Big stories.</p></div>
        <button className={`featured-event ${showHotspots ? 'hotspot-active' : ''}`} onClick={() => navigateTo('event')}>
          <div className="gig-poster"><span className="poster-kicker">OFFBEAT PRESENTS</span><strong>NIGHT<br />SHIFT</strong><span className="poster-foot">VOL. 04 <i>•</i> 9 PM</span><span className="poster-sun" /></div>
          <div className="featured-copy"><div><span className="tiny-label">TONIGHT · 9 PM</span><strong>Night Shift: Vol. 04</strong><small>Elsewhere · Brooklyn</small></div><span className="round-arrow"><ArrowRight size={15} /></span></div>
          {showHotspots && <span className="hotspot-tag">Open details</span>}
        </button>
        <div className="nearby-heading"><span>GOOD THINGS NEAR YOU</span><button onClick={() => navigateTo('saved')}>See all <ArrowRight size={13} /></button></div>
        <button className="nearby-row" onClick={() => navigateTo('event')}><span className="nearby-art">03</span><span><strong>Soft Focus</strong><small>Tonight · 8:30 PM</small></span><span className="nearby-price">$12</span></button>
        <div className="phone-tabs"><button className="tab-active" onClick={() => navigateTo('discover')}><Compass size={17} />Discover</button><button onClick={() => navigateTo('saved')}><Bookmark size={17} />Saved</button></div>
      </>
    )
  }

  return (
    <div className={`app-shell ${isPresenting ? 'is-presenting' : ''}`}>
      <header className="topbar">
        <div className="brand-lockup"><div className="studio-mark"><Layers2 size={17} /></div><div><strong>Sidecar</strong><span>PROTOTYPE STUDIO</span></div></div>
        <div className="topbar-divider" />
        <div className="project-name"><strong>Offbeat</strong><ChevronDown size={14} /><span className="project-slash">/</span><span>Event discovery</span></div>
        <div className="save-state"><span className="save-dot" />All changes saved</div>
        <div className="topbar-actions">
          <button className="icon-button help-button" aria-label="Open tutorial" title="Open tutorial" onClick={() => setTutorialOpen(true)}><CircleHelp size={17} /></button>
          <button className="feedback-button" onClick={() => { setFeedbackSent(false); setFeedbackOpen(true) }}><Send size={14} /> Feedback <span>{feedbackCount}</span></button>
          <button className="present-button" onClick={() => setIsPresenting((presenting) => !presenting)}>{isPresenting ? <X size={15} /> : <Play size={15} fill="currentColor" />}{isPresenting ? 'Exit preview' : 'Present'}</button>
        </div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="sidebar-heading"><span>SCREENS</span><button className="icon-button add-screen" aria-label="Add a screen" title="Add a screen" onClick={addScreen}><Plus size={16} /></button></div>
          <div className="screen-list">
            {screens.map((screen, index) => (
              <button key={screen.id} className={`screen-row ${activeScreen === screen.id ? 'screen-row-active' : ''}`} onClick={() => navigateTo(screen.id)}>
                <span className={`screen-thumb screen-thumb-${screen.id}`}><span>{String(index + 1).padStart(2, '0')}</span><i /></span>
                <span className="screen-row-copy"><strong>{screen.title}</strong><small>{screen.kind}</small></span>
                {activeScreen === screen.id && <span className="active-screen-dot" />}
              </button>
            ))}
          </div>
          <div className="flow-summary"><div className="flow-summary-heading"><span>USER FLOW</span><span className="flow-count">{screens.length} screens</span></div><div className="flow-route"><span className="flow-node">Discover</span><ArrowRight size={13} /><span className="flow-node">Book</span><ArrowRight size={13} /><span className="flow-node">Done</span></div></div>
          <div className="tutorial-card"><div className="tutorial-icon"><Sparkles size={16} /></div><span className="eyebrow">QUICK START</span><strong>Make it click.</strong><p>Build and test your first prototype in 3 small steps.</p><button onClick={() => { setTutorialStep(0); setTutorialOpen(true) }}>Watch task tutorial <ArrowRight size={14} /></button></div>
          <div className="sidebar-footer"><div className="avatar-stack"><span>J</span><span>M</span><span>+2</span></div><span>4 collaborators</span></div>
        </aside>

        <main className="canvas-column">
          <div className="canvas-toolbar"><div className="canvas-crumb"><span>FLOW 01</span><span className="crumb-divider">/</span><strong>{currentTitle}</strong></div><div className="canvas-tools"><button className={`canvas-tool ${showHotspots ? 'canvas-tool-active' : ''}`} title="Show clickable hotspots" aria-label="Show clickable hotspots" onClick={() => setShowHotspots((value) => !value)}><MousePointer2 size={16} /></button><span className="tool-divider" /><button className="zoom-button" onClick={() => showNotice('Canvas fitted to view')}><span>85%</span><ChevronDown size={13} /></button></div></div>
          <div className="canvas-stage">
            <div className="stage-note"><span className="stage-note-dot" />{isPresenting ? 'PRESENTING PROTOTYPE' : 'CANVAS'}<span className="stage-note-divider">·</span><span>{currentTitle}</span></div>
            <div className="device-wrap">
              {!isPresenting && currentIndex > 0 && <button className="flow-connector connector-in" onClick={() => navigateTo(screens[Math.max(0, currentIndex - 1)].id)} aria-label="Go to previous screen"><ArrowLeft size={14} /></button>}
              <div className={`phone-frame ${transition === 'slide' ? 'phone-transition-slide' : transition === 'dissolve' ? 'phone-transition-dissolve' : ''}`} key={`${activeScreen}-${motionKey}`}>
                <div className="phone-hardware"><span className="phone-speaker" /><span className="phone-camera" /></div>
                <div className="phone-status"><span>9:41</span><span className="status-icons"><i /><i /><b /></span></div>
                <div className="phone-screen">{renderPrototypeScreen()}</div>
                <div className="phone-home-indicator"><span /></div>
              </div>
              {!isPresenting && currentIndex < screens.length - 1 && <button className="flow-connector connector-out" onClick={() => navigateTo(screens[currentIndex + 1].id)} aria-label="Go to next screen"><ArrowRight size={14} /></button>}
            </div>
            {!isPresenting && <div className="stage-caption"><span><Link2 size={13} /> {currentTitle} <ArrowRight size={12} /> {screens[currentIndex + 1]?.title ?? 'Tap an element to follow a link'}</span><span>390 × 844</span></div>}
            {isPresenting && <div className="presenting-label"><span className="presenting-pulse" />LIVE PREVIEW <span>Click through the flow</span></div>}
          </div>
          {!isPresenting && <div className="canvas-footer"><div className="canvas-footer-left"><span className="status-check"><Check size={11} /></span><span>Prototype ready to test</span></div><div className="canvas-footer-right"><span><Zap size={13} /> {transition === 'instant' ? 'Instant' : transition === 'slide' ? 'Slide in' : 'Dissolve'}</span><span className="footer-separator" /><span>Last edited just now</span></div></div>}
        </main>

        <aside className="inspector">
          <div className="inspector-tabs"><button className="inspector-tab-active">Prototype</button><button onClick={() => showNotice('Design settings are ready to explore')}>Design</button></div>
          <section className="inspector-section">
            <div className="section-title-row"><h2>Interactions</h2><button className="icon-button" aria-label="Add interaction" title="Add interaction" onClick={() => showNotice('Select a screen element to add a link')}><Plus size={15} /></button></div>
            <p className="inspector-description">Define what happens when someone interacts.</p>
            <label className="field-label" htmlFor="transition-select">TRANSITION</label>
            <div className="select-wrap"><select id="transition-select" value={transition} onChange={(event) => setTransition(event.target.value as Transition)}><option value="instant">Instant</option><option value="dissolve">Dissolve</option><option value="slide">Move in</option></select><ChevronDown size={14} /></div>
            <div className="transition-preview"><div className={`transition-swatch swatch-${transition}`}><span /></div><div><strong>{transition === 'slide' ? 'Move in' : transition === 'dissolve' ? 'Dissolve' : 'Instant'}</strong><small>{transition === 'slide' ? 'From the right · 300 ms' : transition === 'dissolve' ? 'Gentle crossfade · 250 ms' : 'No animation · 0 ms'}</small></div></div>
            <div className="field-row"><span className="field-label">CLICK TARGETS</span><button className={`toggle ${showHotspots ? 'toggle-on' : ''}`} role="switch" aria-checked={showHotspots} aria-label="Show click targets" onClick={() => setShowHotspots((value) => !value)}><span /></button></div>
          </section>
          <section className="inspector-section link-section">
            <div className="section-title-row"><h2>Flow connections</h2><span className="connection-count">{Math.max(screens.length - 1, 0)}</span></div>
            <div className="connection-list">{screens.slice(0, -1).map((screen, index) => <button key={screen.id} className="connection-row" onClick={() => navigateTo(screen.id)}><span className="connection-from"><i>{String(index + 1).padStart(2, '0')}</i>{screen.title}</span><ArrowRight size={13} /><span className="connection-to">{screens[index + 1]?.title}</span></button>)}</div>
            <button className="text-action" onClick={() => showNotice('Choose a clickable element in the preview to add a connection')}><Plus size={13} /> Add connection</button>
          </section>
          <section className="test-panel"><div className="test-panel-heading"><div className="test-icon"><MousePointer2 size={15} /></div><span className="eyebrow">USER TESTING</span></div><h3>Try it with a real person.</h3><p>Share the flow, watch where they tap, and collect a quick note.</p><div className="test-stats"><span><b>{feedbackCount}</b> responses</span><span className="test-stat-divider" /><span><b>{clarityScore}</b> clarity</span></div><button className="test-button" onClick={() => { setFeedbackSent(false); setFeedbackOpen(true) }}>Collect feedback <ArrowRight size={14} /></button></section>
          <div className="inspector-footer"><span className="online-dot" />Your prototype is ready to share</div>
        </aside>
      </div>

      {tutorialOpen && <div className="modal-backdrop" onClick={() => setTutorialOpen(false)}><section className="modal tutorial-modal" role="dialog" aria-modal="true" aria-labelledby="tutorial-title" onClick={(event) => event.stopPropagation()}><div className="modal-topline"><span className="modal-icon"><Sparkles size={17} /></span><button className="icon-button" aria-label="Close tutorial" onClick={() => setTutorialOpen(false)}><X size={17} /></button></div><span className="eyebrow">WATCH TASK TUTORIAL · 0{tutorialStep + 1} / 03</span><h2 id="tutorial-title">{tutorialTasks[tutorialStep].title}</h2><p>{tutorialTasks[tutorialStep].detail}</p><div className="tutorial-progress">{tutorialTasks.map((task, index) => <span key={task.title} className={index <= tutorialStep ? 'progress-step-done' : ''} />)}</div><div className="modal-actions"><button className="secondary-button" onClick={() => setTutorialOpen(false)}>Close</button><button className="primary-button" onClick={() => { if (tutorialStep < tutorialTasks.length - 1) setTutorialStep((step) => step + 1); else { setTutorialOpen(false); setIsPresenting(true) } }}>{tutorialStep < tutorialTasks.length - 1 ? 'Next task' : 'Try the flow'} <ArrowRight size={14} /></button></div></section></div>}

      {feedbackOpen && <div className="modal-backdrop" onClick={() => setFeedbackOpen(false)}><section className="modal feedback-modal" role="dialog" aria-modal="true" aria-labelledby="feedback-title" onClick={(event) => event.stopPropagation()}><div className="modal-topline"><span className="modal-icon feedback-modal-icon"><Send size={16} /></span><button className="icon-button" aria-label="Close feedback" onClick={() => setFeedbackOpen(false)}><X size={17} /></button></div>{feedbackSent ? <div className="feedback-success"><div className="success-check"><Check size={20} /></div><span className="eyebrow">FEEDBACK RECEIVED</span><h2>That's useful.</h2><p>Your note is saved with this prototype. Small observations make better flows.</p><button className="primary-button" onClick={() => setFeedbackOpen(false)}>Back to the studio <ArrowRight size={14} /></button></div> : <><span className="eyebrow">QUICK USER TEST</span><h2 id="feedback-title">How clear was the flow?</h2><p className="modal-subcopy">Imagine you just tried booking a ticket for Night Shift.</p><div className="rating-control" role="radiogroup" aria-label="Clarity rating">{[1, 2, 3, 4, 5].map((value) => <button key={value} role="radio" aria-checked={rating === value} className={rating === value ? 'rating-selected' : ''} onClick={() => setRating(value)}>{value}</button>)}</div><div className="rating-ends"><span>Not clear</span><span>Very clear</span></div><label className="field-label feedback-label" htmlFor="feedback-note">ONE THING TO IMPROVE</label><textarea id="feedback-note" value={feedbackNote} onChange={(event) => setFeedbackNote(event.target.value)} placeholder="What felt confusing or could be smoother?" rows={3} /><div className="modal-actions"><button className="secondary-button" onClick={() => setFeedbackOpen(false)}>Cancel</button><button className="primary-button" onClick={sendFeedback}>Send feedback <Send size={13} /></button></div></>}</section></div>}

      {notice && <div className="notice-toast"><Check size={14} />{notice}<button className="icon-button" aria-label="Dismiss message" onClick={() => setNotice('')}><X size={13} /></button></div>}
      {!isPresenting && <button className="reset-flow" title="Reset prototype flow" aria-label="Reset prototype flow" onClick={() => { navigateTo('discover'); setTicketCount(1); setTicketType('early') }}><RotateCcw size={15} /></button>}
    </div>
  )
}

export default App