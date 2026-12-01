import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

let lenis = null
let gsapCtx = null
let tickerFn = null
let activeTimelineIndex = 0

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initSmoothScroll() {
  if (prefersReducedMotion()) return null
  if (lenis) return lenis

  lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })

  lenis.on('scroll', ScrollTrigger.update)

  tickerFn = (time) => {
    lenis.raf(time * 1000)
  }
  gsap.ticker.add(tickerFn)
  gsap.ticker.lagSmoothing(0)

  return lenis
}

export function setScrollLocked(locked) {
  if (lenis) {
    locked ? lenis.stop() : lenis.start()
  }
  document.body.style.overflow = locked ? 'hidden' : ''
}

export function scrollToTarget(target) {
  if (lenis) {
    lenis.scrollTo(target, { offset: -60, duration: 1.2 })
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    el?.scrollIntoView({ behavior: 'smooth' })
  }
}

export function toggleSmoothScroll() {
  if (!lenis) return false
  if (lenis.isStopped) {
    lenis.start()
    return true
  }
  lenis.stop()
  return false
}

export function initAnimations() {
  gsapCtx?.revert()
  activeTimelineIndex = 0

  if (prefersReducedMotion()) return

  gsapCtx = gsap.context(() => {
    // 1. Hero SplitText entrance
    const heroSplit = SplitText.create('#hero-title', {
      type: 'lines,words',
      mask: 'lines',
    })
    gsap.from(heroSplit.words, {
      yPercent: 110,
      opacity: 0,
      duration: 1.05,
      stagger: 0.04,
      ease: 'power3.out',
      clearProps: 'transform',
    })

    // 2. Manifesto scroll-linked scale & reveal
    gsap.from('#manifesto-headline', {
      y: 60,
      opacity: 0.15,
      scale: 0.94,
      ease: 'none',
      scrollTrigger: {
        trigger: '#manifesto',
        start: 'top 80%',
        end: 'center center',
        scrub: 0.8,
      },
    })

    // 3. People section SVG & text reveal
    gsap.from('.people-sketch', {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#people',
        start: 'top 72%',
      },
    })

    gsap.from('.people-content > *', {
      y: 36,
      opacity: 0,
      stagger: 0.14,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#people',
        start: 'top 68%',
      },
    })

    // 4. Timeline: Odometer year roll + active year nav + photo parallax
    const cards = gsap.utils.toArray('.timeline-card')
    const yearBtns = gsap.utils.toArray('.timeline-year-btn')
    const odometerTrack = document.getElementById('odometer-track')

    const setActiveYear = (index) => {
      if (index === activeTimelineIndex) return
      activeTimelineIndex = index
      yearBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === index))
      if (odometerTrack) {
        gsap.to(odometerTrack, {
          yPercent: (-100 / cards.length) * index,
          duration: 0.65,
          ease: 'power3.out',
        })
      }
    }

    cards.forEach((card, index) => {
      ScrollTrigger.create({
        trigger: card,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => setActiveYear(index),
        onEnterBack: () => setActiveYear(index),
      })

      const mediaInner = card.querySelector('.timeline-media-inner')
      if (mediaInner) {
        gsap.fromTo(
          mediaInner,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      }
    })

    // 5. Milestone & Values reveal
    gsap.from('.milestone-stat', {
      y: 45,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#milestone',
        start: 'top 75%',
      },
    })

    gsap.from('.value-row', {
      y: 28,
      opacity: 0,
      stagger: 0.08,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.values-list',
        start: 'top 80%',
      },
    })
  })

  ScrollTrigger.refresh()
}
