'use client'

import Link from 'next/link'
import { ArrowUpRight, Circle, Menu, Pause, Play, Waves, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { animate } from './particles'
import s from './revamp.module.css'

const sections = ['About', 'Projects', 'Experience', 'Blog']
type Scene = 'wave' | 'glass'

export default function Hero({ resume }: { resume: string }) {
  const [scene, setScene] = useState<Scene>('wave')
  const [matrix, setMatrix] = useState(true)
  const [menu, setMenu] = useState(false)
  const [paused, setPaused] = useState(true)
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const hero = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const effects = useRef<HTMLCanvasElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const glass = scene === 'glass'
  const running = visible && !paused

  useEffect(() => {
    const url = new URL(location.href)
    if (url.searchParams.get('scene') === 'glass') setScene('glass')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPaused(reduced.matches)
    update()
    reduced.addEventListener('change', update)
    let inView = false
    const onVisibility = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      onVisibility()
    })
    observer.observe(hero.current!)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      reduced.removeEventListener('change', update)
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    if (!running) return
    const el = video.current!
    let active = true
    const play = () =>
      el.play().catch(() => {
        if (active && !el.error) setPaused(true)
      })
    // Wait until the first play request to download video on reduced-motion devices.
    if (!el.hasAttribute('src')) el.src = '/revamp/tide.mp4'
    void play()
    return () => {
      active = false
      el.pause()
    }
  }, [running])

  useEffect(() => {
    const canvas = effects.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (running && (!glass || matrix))
      return animate(canvas, ctx, hero.current!, art.current!, glass)
  }, [glass, matrix, running])

  function changeScene(next: Scene) {
    setScene(next)
    const url = new URL(location.href)
    if (next === 'glass') url.searchParams.set('scene', 'glass')
    else url.searchParams.delete('scene')
    history.replaceState(history.state, '', url)
  }

  return (
    <header
      ref={hero}
      className={s.hero}
      data-scene={scene}
      data-matrix={glass && matrix}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && menu) {
          setMenu(false)
          toggle.current?.focus()
        }
      }}
    >
      <div ref={art} className={s.art} aria-hidden="true">
        <div className={s.ocean}>
          <video
            ref={video}
            muted
            playsInline
            loop
            preload="none"
            poster="/revamp/tide.webp"
            onPlaying={() => setLoaded(true)}
            onError={() => setLoaded(false)}
            data-ready={loaded}
          />
        </div>
      </div>
      <canvas ref={effects} className={s.fx} aria-hidden="true" />
      <div className={s.bar}>
        <Link
          href="/"
          prefetch={false}
          aria-label="Kabeer Thockchom home"
          className={s.mark}
        >
          <svg viewBox="0 0 68 50" fill="currentColor" aria-hidden="true">
            <path d="M1 1h8v20L29 1h11L18 23l24 26H31L12 29l-3 3v11H1z" />
            <path d="M30 13h37l-6 7H48v29h-8V20H23z" />
          </svg>
        </Link>
        <button
          className={s.menu}
          type="button"
          ref={toggle}
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="portfolio-nav"
          aria-label={menu ? 'Close menu' : 'Open menu'}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav
          aria-label="Portfolio"
          id="portfolio-nav"
          data-open={menu}
          onClick={() => setMenu(false)}
        >
          {sections.map((label) => (
            <a key={label} href={'#' + label.toLowerCase()}>
              {label}
            </a>
          ))}
          <a href={resume} target="_blank" rel="noopener noreferrer">
            Resume <ArrowUpRight size={17} aria-hidden />
          </a>
        </nav>
        <a href="#contact" className={s.contact} onClick={() => setMenu(false)}>
          Contact
        </a>
      </div>
      <div className={s.intro}>
        <h1>
          Kabeer <span>Thockchom</span>
        </h1>
        <p>Field Engineering @ Databricks</p>
        <Link href="/world" prefetch={false} className={s.world}>
          Interactive World <ArrowUpRight aria-hidden />
        </Link>
        <small>Explore projects &amp; demos in 3D</small>
      </div>
      <div className={s.controls} role="group" aria-label="Scene controls">
        <button
          type="button"
          onClick={() => changeScene('wave')}
          aria-pressed={!glass}
        >
          <Waves />
          Wave
        </button>
        <button
          type="button"
          onClick={() => changeScene('glass')}
          aria-pressed={glass}
        >
          <Circle />
          Glass
        </button>
        {glass && (
          <button
            type="button"
            onClick={() => setMatrix(!matrix)}
            aria-pressed={matrix}
          >
            Matrix
          </button>
        )}
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </header>
  )
}
