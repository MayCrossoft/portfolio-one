import { useEffect, useRef, useState, useCallback } from 'react'

/* ─── DATA ─────────────────────────────────────────── */
const TEAM = [
  { initials: 'АГ', name: 'Гусев Андрей',        role: 'Разработчик',  badge: 'dev' },
  { initials: 'ИЧ', name: 'Чернышов Илья',        role: 'Разработчик',  badge: 'dev' },
  { initials: 'ЕМ', name: 'Елисей Милосердов',    role: 'Аналитик',     badge: 'analytics' },
  { initials: 'НК', name: 'Кудрявцев Николай',    role: 'Аналитик',     badge: 'analytics' },
  { initials: 'БМ', name: 'Богдан Милосердов',    role: 'Маркетолог',   badge: 'marketing' },
  { initials: 'ИК', name: 'Казаков Иван',         role: 'Маркетолог',   badge: 'marketing' },
  { initials: 'АБ', name: 'Александр Бондарев',   role: 'Дизайнер',     badge: 'design' },
]

const PROJECTS = [
  {
    id: '01',
    name: 'Salon Moriarty',
    tag: 'Сайт салона красоты',
    description: 'Премиальный лендинг для барбершопа и салона красоты. Онлайн-запись, витрина услуг, галерея работ и страница мастеров — всё в одном сдержанном тёмном стиле.',
    accent: '#c9a84c',
    visual: 'moriarty',
  },
  {
    id: '02',
    name: 'NeoDrive',
    tag: 'Сайт автосервиса',
    description: 'Сайт для премиального автосервиса: калькулятор ТО, кейсы ремонтов, запись на диагностику. Брутальная типографика и оранжевый акцент передают мощь и точность.',
    accent: '#ff4d1a',
    visual: 'neodrive',
  },
  {
    id: '03',
    name: 'Название проекта',
    tag: 'Категория проекта',
    description: 'Краткое описание проекта — что это, для кого и какую задачу решает.',
    accent: '#c8ff00',
    visual: 'empty',
  },
  {
    id: '04',
    name: 'Название проекта',
    tag: 'Категория проекта',
    description: 'Краткое описание проекта — что это, для кого и какую задачу решает.',
    accent: '#c8ff00',
    visual: 'empty',
  },
]

const BADGE_STYLES = {
  dev:       { background: 'rgba(200,255,0,0.15)',   color: '#c8ff00', border: '1px solid rgba(200,255,0,0.3)' },
  design:    { background: 'rgba(255,77,26,0.15)',   color: '#ff7a52', border: '1px solid rgba(255,77,26,0.3)' },
  analytics: { background: 'rgba(100,180,255,0.12)', color: '#7ec8ff', border: '1px solid rgba(100,180,255,0.3)' },
  marketing: { background: 'rgba(200,100,255,0.15)', color: '#c87eff', border: '1px solid rgba(200,100,255,0.3)' },
}

/* ─── PARALLAX HOOK ─────────────────────────────────── */
function useParallax(speed = 0.3) {
  const ref = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onScroll = () => {
      const rect = el.getBoundingClientRect()
      const center = rect.top + rect.height / 2 - window.innerHeight / 2
      setOffset(center * speed)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [speed])

  return { ref, offset }
}

/* ─── REVEAL-ON-SCROLL HOOK ─────────────────────────── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, visible }
}

/* ─── MOUSE PARALLAX ────────────────────────────────── */
function useMouseParallax() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      setPos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return pos
}

/* ─── COMPONENTS ────────────────────────────────────── */

function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1.25rem 3rem',
      background: scrolled ? 'rgba(13,13,13,0.88)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #1e1e1e' : '1px solid transparent',
      transition: 'background 0.4s, border-color 0.4s',
    }}>
      <a href="#" style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 900, fontSize: '1.6rem', letterSpacing: '-0.03em', color: '#c8ff00', textDecoration: 'none' }}>
        ЦЕХ
      </a>
      <span style={{ fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#666', border: '1px solid #2a2a2a', padding: '0.35rem 0.9rem', borderRadius: 100 }}>
        Команда · 2026
      </span>
    </nav>
  )
}

function Hero() {
  const mouse = useMouseParallax()
  const { ref: bgRef, offset: bgOffset } = useParallax(0.15)

  return (
    <section ref={bgRef} style={{ minHeight: '100vh', display: 'grid', gridTemplateRows: 'auto 1fr auto', padding: '2rem 3rem', position: 'relative', overflow: 'hidden', paddingTop: '6rem' }}>

      {/* ambient glow — mouse parallax */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%',
        width: 700, height: 700, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,255,0,0.07) 0%, transparent 65%)',
        pointerEvents: 'none',
        transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px) translateY(${bgOffset}px)`,
        transition: 'transform 0.12s ease-out',
      }} />
      <div style={{
        position: 'absolute', bottom: '5%', left: '-10%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,255,0,0.04) 0%, transparent 65%)',
        pointerEvents: 'none',
        transform: `translate(${mouse.x * 15}px, ${mouse.y * 15}px) translateY(${bgOffset}px)`,
        transition: 'transform 0.18s ease-out',
      }} />

      {/* decorative noise grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.025,
        backgroundImage: 'repeating-linear-gradient(0deg, #c8ff00 0px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, #c8ff00 0px, transparent 1px, transparent 80px)',
        transform: `translateY(${bgOffset * 0.5}px)`,
      }} />

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: '2rem', flex: 1 }}>
        <div className="fade-up" style={{ fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#c8ff00', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ display: 'block', width: 32, height: 1, background: '#c8ff00' }} />
          Добро пожаловать
        </div>

        <h1 className="fade-up-1" style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 900, fontSize: 'clamp(3.5rem, 10vw, 9rem)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
          Мы&nbsp;—<br /><span style={{ color: '#c8ff00' }}>Цех</span>
        </h1>

        <p className="fade-up-2" style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: '#999', maxWidth: 480, lineHeight: 1.65, fontWeight: 300 }}>
          Команда профессионалов, которые создают продукты с душой. Дизайн, разработка и рост — в одном месте.
        </p>

        <a className="fade-up-3" href="#team" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', background: '#c8ff00', color: '#0d0d0d', fontFamily: 'Unbounded, sans-serif', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.05em', textTransform: 'uppercase', padding: '1rem 2rem', textDecoration: 'none', borderRadius: 100, transition: 'background 0.2s, transform 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = '#d4ff26' }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = '#c8ff00' }}
        >
          Познакомиться с командой
          <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #2a2a2a', paddingTop: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '3rem' }}>
          {[['7', 'Человек'], ['4', 'Направления'], ['∞', 'Идей']].map(([num, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Unbounded, sans-serif', fontSize: '1.8rem', fontWeight: 700 }}>{num}</div>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#666', marginTop: '0.25rem' }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#666', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          Листай вниз
          <span style={{ display: 'block', width: 1, height: 40, background: '#2a2a2a' }} />
        </div>
      </div>
    </section>
  )
}

function About() {
  const { ref, visible } = useReveal()
  const { ref: pRef, offset } = useParallax(0.2)

  return (
    <section ref={pRef} style={{ padding: '7rem 3rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', borderTop: '1px solid #2a2a2a', position: 'relative' }}>

      {/* subtle side accent */}
      <div style={{
        position: 'absolute', left: 0, top: '20%', width: 3, height: '60%',
        background: 'linear-gradient(to bottom, transparent, #c8ff00, transparent)',
        opacity: 0.3,
        transform: `translateY(${offset * 0.4}px)`,
      }} />

      <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(30px)', transition: 'opacity 0.7s, transform 0.7s' }}>
        <div style={{ fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#c8ff00', marginBottom: '1.5rem' }}>О нас</div>
        <h2 style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
          Создаём<br />с умом<br />и вкусом
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(40px)', transition: 'opacity 0.7s 0.15s, transform 0.7s 0.15s' }}>
        <p style={{ fontSize: '1.05rem', color: '#aaa', lineHeight: 1.8, fontWeight: 300 }}>
          Цех — это не просто команда. Это среда, где идеи превращаются в продукты. Мы объединяем дизайнеров, разработчиков и людей роста под одной крышей.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {[
            ['⚡', 'Разработка', 'Чистый код, быстрые продукты'],
            ['✦', 'Дизайн', 'Интерфейсы, которые работают'],
            ['📊', 'Аналитика', 'Решения на основе данных'],
            ['📣', 'Маркетинг', '7 человек, один вектор'],
          ].map(([icon, name, desc]) => (
            <div key={name} style={{ border: '1px solid #2a2a2a', padding: '1.25rem', borderRadius: 12, background: '#1a1a1a', transition: 'border-color 0.25s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#c8ff00'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#2a2a2a'}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{icon}</div>
              <div style={{ fontFamily: 'Unbounded, sans-serif', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '0.3rem' }}>{name}</div>
              <div style={{ fontSize: '0.78rem', color: '#666', lineHeight: 1.5 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const { ref: secRef, offset: secOffset } = useParallax(0.1)

  return (
    <section ref={secRef} id="projects" style={{ padding: '7rem 3rem', borderTop: '1px solid #2a2a2a', position: 'relative', overflow: 'hidden' }}>

      {/* background accent */}
      <div style={{
        position: 'absolute', right: '-15%', top: '0%',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,255,0,0.05) 0%, transparent 70%)',
        transform: `translateY(${secOffset}px)`,
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '5rem' }}>
        <div>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#c8ff00', marginBottom: '1rem' }}>Портфолио</div>
          <h2 style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
            Наши<br />проекты
          </h2>
        </div>
        <div style={{ fontFamily: 'Unbounded, sans-serif', fontSize: '5rem', fontWeight: 900, color: '#2a2a2a', lineHeight: 1 }}>04</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {PROJECTS.map((p, i) => <ProjectRow key={p.id} project={p} index={i} />)}
      </div>
    </section>
  )
}

function ProjectRow({ project, index }) {
  const { ref, visible } = useReveal(0.1)
  const { ref: imgRef, offset } = useParallax(0.18)
  const [hovered, setHovered] = useState(false)
  const isEven = index % 2 === 0

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: isEven ? '1fr 1.2fr' : '1.2fr 1fr',
        gap: '4rem',
        alignItems: 'center',
        padding: '4rem 0',
        borderTop: '1px solid #2a2a2a',
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : `translateY(${40 + index * 8}px)`,
        transition: `opacity 0.7s ${index * 0.1}s, transform 0.7s ${index * 0.1}s`,
      }}
    >
      {/* text left on even, right on odd */}
      {isEven ? (
        <>
          <ProjectText project={project} hovered={hovered} index={index} />
          <ProjectImage imgRef={imgRef} offset={offset} hovered={hovered} project={project} />
        </>
      ) : (
        <>
          <ProjectImage imgRef={imgRef} offset={offset} hovered={hovered} project={project} />
          <ProjectText project={project} hovered={hovered} index={index} />
        </>
      )}
    </div>
  )
}

function ProjectText({ project, hovered }) {
  const accent = project.accent || '#c8ff00'
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{
          fontFamily: 'Unbounded, sans-serif', fontSize: '0.65rem', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: hovered ? accent : '#444',
          transition: 'color 0.3s',
        }}>
          Проект {project.id}
        </span>
        {project.tag && (
          <span style={{
            fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase',
            padding: '0.25rem 0.65rem', borderRadius: 100,
            background: hovered ? `${accent}18` : 'transparent',
            color: hovered ? accent : '#444',
            border: `1px solid ${hovered ? accent + '44' : '#2a2a2a'}`,
            transition: 'all 0.3s',
          }}>
            {project.tag}
          </span>
        )}
      </div>
      <h3 style={{
        fontFamily: 'Unbounded, sans-serif', fontWeight: 700,
        fontSize: 'clamp(1.6rem, 3vw, 2.6rem)', lineHeight: 1.1,
        letterSpacing: '-0.03em',
        color: hovered ? accent : '#f5f0e8',
        transition: 'color 0.35s',
      }}>
        {project.name}
      </h3>
      <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.75, fontWeight: 300, maxWidth: 380 }}>
        {project.description}
      </p>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: hovered ? accent : '#444', transition: 'color 0.3s', paddingTop: '0.5rem' }}>
        Подробнее
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" style={{ transform: hovered ? 'translateX(4px)' : 'none', transition: 'transform 0.3s' }}>
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  )
}

function MoriartyPreview({ offset, hovered }) {
  return (
    <div style={{ position: 'absolute', inset: '-10%', transform: `translateY(${offset}px)`, transition: 'transform 0.05s linear', background: '#111', overflow: 'hidden' }}>
      {/* dark salon atmosphere */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #1a1510 0%, #0d0d0d 50%, #1a1208 100%)' }} />
      {/* warm gold glow */}
      <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '70%', height: '120%', background: 'radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 65%)', transition: 'opacity 0.4s', opacity: hovered ? 1 : 0.5 }} />
      {/* mirror reflections — vertical lines */}
      {[18, 38, 58, 78].map(left => (
        <div key={left} style={{ position: 'absolute', top: '5%', bottom: '5%', left: `${left}%`, width: 1, background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.15), transparent)' }} />
      ))}
      {/* salon chairs silhouette */}
      <svg style={{ position: 'absolute', bottom: '8%', left: '10%', width: '80%', opacity: 0.18 }} viewBox="0 0 500 120" fill="none">
        {/* chair 1 */}
        <rect x="30" y="60" width="70" height="8" rx="4" fill="#c9a84c"/>
        <rect x="45" y="68" width="10" height="35" fill="#c9a84c"/>
        <rect x="85" y="68" width="10" height="35" fill="#c9a84c"/>
        <rect x="38" y="30" width="58" height="32" rx="6" fill="#c9a84c"/>
        <rect x="28" y="30" width="8" height="45" rx="4" fill="#c9a84c"/>
        {/* chair 2 */}
        <rect x="210" y="60" width="70" height="8" rx="4" fill="#c9a84c"/>
        <rect x="225" y="68" width="10" height="35" fill="#c9a84c"/>
        <rect x="265" y="68" width="10" height="35" fill="#c9a84c"/>
        <rect x="218" y="30" width="58" height="32" rx="6" fill="#c9a84c"/>
        <rect x="208" y="30" width="8" height="45" rx="4" fill="#c9a84c"/>
        {/* chair 3 */}
        <rect x="390" y="60" width="70" height="8" rx="4" fill="#c9a84c"/>
        <rect x="405" y="68" width="10" height="35" fill="#c9a84c"/>
        <rect x="445" y="68" width="10" height="35" fill="#c9a84c"/>
        <rect x="398" y="30" width="58" height="32" rx="6" fill="#c9a84c"/>
        <rect x="388" y="30" width="8" height="45" rx="4" fill="#c9a84c"/>
        {/* counter */}
        <rect x="0" y="105" width="500" height="4" fill="#c9a84c" opacity="0.4"/>
      </svg>
      {/* logo text */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 900, fontSize: 'clamp(1.4rem, 3vw, 2.2rem)', letterSpacing: '-0.02em', color: '#f5f0e8', lineHeight: 1 }}>
          MORIARTY<span style={{ color: '#c9a84c' }}>.</span>
        </div>
        <div style={{ fontFamily: 'Onest, sans-serif', fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#c9a84c', marginTop: '0.5rem', opacity: 0.8 }}>
          Beauty Salon
        </div>
      </div>
      {/* nav bar hint */}
      <div style={{ position: 'absolute', top: '6%', left: '5%', right: '5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ width: '12%', height: 2, background: 'rgba(201,168,76,0.3)', borderRadius: 2 }} />
        <div style={{ display: 'flex', gap: 8 }}>
          {[1,2,3,4].map(i => <div key={i} style={{ width: 20, height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }} />)}
        </div>
        <div style={{ width: '10%', height: 14, background: 'rgba(201,168,76,0.25)', borderRadius: 3 }} />
      </div>
    </div>
  )
}

function NeoDrivePreview({ offset, hovered }) {
  return (
    <div style={{ position: 'absolute', inset: '-10%', transform: `translateY(${offset}px)`, transition: 'transform 0.05s linear', background: '#0e0e0e', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 50%, rgba(255,77,26,0.08) 0%, transparent 60%)' }} />
      {/* speed lines */}
      {[10,22,34,46,58,70,82].map((top, i) => (
        <div key={i} style={{ position: 'absolute', top: `${top}%`, left: hovered ? '-5%' : '0%', width: `${30 + i * 8}%`, height: '1px', background: `linear-gradient(to right, transparent, rgba(255,77,26,${0.04 + i * 0.015}), transparent)`, transition: `width 0.6s ${i * 0.04}s, left 0.6s` }} />
      ))}
      {/* car silhouette */}
      <svg style={{ position: 'absolute', bottom: '15%', left: '5%', width: '55%', opacity: hovered ? 0.22 : 0.12, transition: 'opacity 0.4s' }} viewBox="0 0 400 120" fill="none">
        <path d="M20 80 L60 80 L90 45 L160 35 L270 35 L320 55 L370 60 L380 80 L20 80Z" fill="#ff4d1a"/>
        <circle cx="90" cy="88" r="20" fill="#222" stroke="#ff4d1a" strokeWidth="3"/>
        <circle cx="310" cy="88" r="20" fill="#222" stroke="#ff4d1a" strokeWidth="3"/>
        <circle cx="90" cy="88" r="10" fill="#333"/>
        <circle cx="310" cy="88" r="10" fill="#333"/>
        <path d="M100 55 L140 40 L230 40 L260 55Z" fill="rgba(255,77,26,0.3)"/>
        <rect x="270" y="58" width="18" height="8" rx="2" fill="#ff4d1a" opacity="0.7"/>
      </svg>
      {/* logo */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 900, fontSize: 'clamp(1.4rem, 3vw, 2.2rem)', letterSpacing: '-0.02em', color: '#f5f0e8', lineHeight: 1 }}>
          NEO<span style={{ color: '#ff4d1a' }}>DRIVE</span>
        </div>
        <div style={{ fontFamily: 'Onest, sans-serif', fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#ff4d1a', marginTop: '0.5rem', opacity: 0.8 }}>
          Auto Service
        </div>
      </div>
      {/* nav bar hint */}
      <div style={{ position: 'absolute', top: '6%', left: '5%', right: '5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ width: '12%', height: 2, background: 'rgba(255,77,26,0.3)', borderRadius: 2 }} />
        <div style={{ display: 'flex', gap: 8 }}>
          {[1,2,3,4].map(i => <div key={i} style={{ width: 20, height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }} />)}
        </div>
        <div style={{ width: '12%', height: 14, background: 'rgba(255,77,26,0.3)', borderRadius: 3 }} />
      </div>
      {/* orange glow bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: '30%', right: '30%', height: 2, background: 'linear-gradient(to right, transparent, #ff4d1a, transparent)', opacity: hovered ? 0.8 : 0.3, transition: 'opacity 0.4s' }} />
    </div>
  )
}

function EmptyPreview({ offset }) {
  return (
    <div style={{ position: 'absolute', inset: '-10%', background: '#1a1a1a', transform: `translateY(${offset}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.05s linear' }}>
      <span style={{ fontFamily: 'Unbounded, sans-serif', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#2e2e2e' }}>Фото проекта</span>
      <div style={{ position: 'absolute', width: 40, height: 1, background: '#2a2a2a', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      <div style={{ position: 'absolute', width: 1, height: 40, background: '#2a2a2a', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
    </div>
  )
}

function ProjectImage({ imgRef, offset, hovered, project }) {
  const accent = project?.accent || '#c8ff00'
  return (
    <div ref={imgRef} style={{
      borderRadius: 20,
      overflow: 'hidden',
      aspectRatio: '16/10',
      background: '#151515',
      border: `1px solid ${hovered ? accent + '55' : '#222'}`,
      position: 'relative',
      transition: 'border-color 0.35s, box-shadow 0.35s',
      boxShadow: hovered ? `0 0 40px ${accent}18` : 'none',
    }}>
      {project?.visual === 'moriarty' && <MoriartyPreview offset={offset} hovered={hovered} />}
      {project?.visual === 'neodrive' && <NeoDrivePreview offset={offset} hovered={hovered} />}
      {project?.visual === 'empty'    && <EmptyPreview offset={offset} />}
      {/* top gloss */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(255,255,255,0.02) 0%, transparent 40%)', pointerEvents: 'none' }} />
    </div>
  )
}

function TeamCard({ member, index }) {
  const { ref, visible } = useReveal(0.05)
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#1a1a1a',
        border: `1px solid ${hovered ? '#c8ff00' : '#2a2a2a'}`,
        borderRadius: 16,
        overflow: 'hidden',
        transform: visible ? (hovered ? 'translateY(-6px)' : 'translateY(0)') : 'translateY(30px)',
        opacity: visible ? 1 : 0,
        transition: `opacity 0.6s ${index * 0.07}s, transform 0.4s ${hovered ? '0s' : index * 0.07 + 's'}, border-color 0.3s`,
      }}
    >
      <div style={{ width: '100%', aspectRatio: '3/4', background: '#222', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{
          fontFamily: 'Unbounded, sans-serif', fontSize: '3rem', fontWeight: 900,
          color: hovered ? '#333' : '#2a2a2a',
          transition: 'color 0.3s',
          userSelect: 'none',
        }}>
          {member.initials}
        </div>
        <span style={{
          position: 'absolute', top: 12, left: 12,
          fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase',
          padding: '0.3rem 0.7rem', borderRadius: 100, fontWeight: 500,
          ...BADGE_STYLES[member.badge],
        }}>
          {member.role}
        </span>
      </div>
      <div style={{ padding: '1.1rem 1.25rem 1.25rem' }}>
        <div style={{ fontFamily: 'Unbounded, sans-serif', fontSize: '0.92rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.3rem', color: '#f5f0e8' }}>{member.name}</div>
        <div style={{ fontSize: '0.78rem', color: '#666', fontWeight: 300 }}>{member.role}</div>
      </div>
    </div>
  )
}

function Team() {
  const { ref: secRef, offset } = useParallax(0.12)

  return (
    <section ref={secRef} id="team" style={{ padding: '7rem 3rem', borderTop: '1px solid #2a2a2a', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', left: '-10%', bottom: '10%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,255,0,0.04) 0%, transparent 70%)',
        transform: `translateY(${offset}px)`, pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
        <div>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#c8ff00', marginBottom: '1rem' }}>Команда</div>
          <h2 style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
            Люди<br />Цеха
          </h2>
        </div>
        <div style={{ fontFamily: 'Unbounded, sans-serif', fontSize: '5rem', fontWeight: 900, color: '#2a2a2a', lineHeight: 1 }}>07</div>
      </div>

      <p style={{ fontSize: '1rem', color: '#aaa', lineHeight: 1.8, fontWeight: 300, maxWidth: 780, marginBottom: '3rem' }}>
        Команда состоит из 7 человек: 1 дизайнера, 2 разработчиков, 2 аналитиков и 2 маркетологов. Дизайнеры отвечают за внешний вид и удобство продукта, разработчики — за его работу и техническую часть. Аналитики помогают принимать решения на основе данных, а маркетологи занимаются продвижением и привлечением пользователей. Вместе они закрывают весь цикл создания и развития продукта.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
        {TEAM.map((m, i) => <TeamCard key={m.name} member={m} index={i} />)}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #2a2a2a', padding: '2.5rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 900, fontSize: '1.3rem', color: '#c8ff00', letterSpacing: '-0.03em' }}>ЦЕХ</div>
      <div style={{ fontSize: '0.8rem', color: '#666', letterSpacing: '0.05em' }}>© 2026 Цех. Все права защищены.</div>
    </footer>
  )
}

/* ─── APP ─────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Team />
      <Footer />
    </>
  )
}