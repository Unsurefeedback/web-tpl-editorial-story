import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import './styles/main.css'

import { SITE_CONFIG } from './data/site.config.js'
import {
  initAnimations,
  initSmoothScroll,
  scrollToTarget,
  setScrollLocked,
  toggleSmoothScroll,
} from './js/animations.js'
import { renderSite } from './js/render.js'

let currentLang = SITE_CONFIG.defaultLang || 'zh'
let demoTimerId = null
let demoSeconds = 0
let demoPlaying = true

const menuDrawer = document.getElementById('menu-drawer')
const videoModal = document.getElementById('video-modal')
const interviewsModal = document.getElementById('interviews-modal')
const newsletterModal = document.getElementById('newsletter-modal')

function openOverlay(el) {
  el.classList.add('is-open')
  el.setAttribute('aria-hidden', 'false')
  setScrollLocked(true)
}

function closeOverlay(el) {
  el.classList.remove('is-open')
  el.setAttribute('aria-hidden', 'true')
  const anyOpen = [menuDrawer, videoModal, interviewsModal, newsletterModal].some((m) =>
    m.classList.contains('is-open'),
  )
  if (!anyOpen) setScrollLocked(false)
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0')
  const s = String(Math.floor(sec % 60)).padStart(2, '0')
  return `${m}:${s}`
}

function setupVideoModal() {
  const stage = document.getElementById('video-stage')
  const playBtn = document.getElementById('video-play-toggle')
  const timerEl = document.getElementById('video-timer')

  const stopDemoClock = () => {
    clearInterval(demoTimerId)
    demoTimerId = null
  }

  const openFilm = () => {
    openOverlay(videoModal)
    stage.innerHTML = ''
    demoSeconds = 0
    demoPlaying = true
    playBtn.textContent = '⏸'
    timerEl.textContent = '00:00'

    if (SITE_CONFIG.heroMedia.videoUrl) {
      const video = document.createElement('video')
      video.src = SITE_CONFIG.heroMedia.videoUrl
      video.autoplay = true
      video.playsInline = true
      video.addEventListener('timeupdate', () => {
        timerEl.textContent = formatTime(video.currentTime)
      })
      stage.appendChild(video)
    } else {
      stage.innerHTML = `
        <div class="video-placeholder-text">
          <p class="eyebrow">STORY FILM PREVIEW</p>
          <p style="font-family: var(--font-serif); font-style: italic; font-size: 1.8rem; margin: 0 0 0.75rem;">
            ${SITE_CONFIG.brand}
          </p>
          <p style="font-size: 0.9rem; opacity: 0.8;">
            在 src/data/site.config.js 中填入 heroMedia.videoUrl 即可播放真实视频
          </p>
        </div>`
      stopDemoClock()
      demoTimerId = setInterval(() => {
        if (!demoPlaying) return
        demoSeconds += 1
        timerEl.textContent = formatTime(demoSeconds)
      }, 1000)
    }
  }

  const closeFilm = () => {
    const video = stage.querySelector('video')
    if (video) video.pause()
    stopDemoClock()
    closeOverlay(videoModal)
  }

  document.getElementById('hero-play-btn').addEventListener('click', openFilm)
  document.getElementById('close-video-btn').addEventListener('click', closeFilm)
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeFilm()
  })

  playBtn.addEventListener('click', () => {
    const video = stage.querySelector('video')
    if (video) {
      if (video.paused) {
        video.play()
        playBtn.textContent = '⏸'
      } else {
        video.pause()
        playBtn.textContent = '▶'
      }
    } else {
      demoPlaying = !demoPlaying
      playBtn.textContent = demoPlaying ? '⏸' : '▶'
    }
  })
}

function mountApp() {
  renderSite(currentLang, {
    onScrollToIndex: (index) => {
      const target = document.querySelector(`[data-timeline-index="${index}"]`)
      if (target) scrollToTarget(target)
    },
  })

  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const href = link.getAttribute('href')
      closeOverlay(menuDrawer)
      if (href) scrollToTarget(href)
    })
  })

  initAnimations()
}

// Initialize smooth scroll and content
initSmoothScroll()
mountApp()
setupVideoModal()

// Floating controls & drawer
document.getElementById('menu-open-btn').addEventListener('click', () => openOverlay(menuDrawer))
document.getElementById('menu-close-btn').addEventListener('click', () => closeOverlay(menuDrawer))
menuDrawer.addEventListener('click', (e) => {
  if (e.target === menuDrawer) closeOverlay(menuDrawer)
})

const motionBtn = document.getElementById('motion-toggle-btn')
motionBtn.addEventListener('click', () => {
  const running = toggleSmoothScroll()
  motionBtn.classList.toggle('is-paused', !running)
})

// Language switch
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextLang = btn.dataset.lang
    if (nextLang && nextLang !== currentLang) {
      currentLang = nextLang
      mountApp()
    }
  })
})

// Interviews modal
document.getElementById('open-interviews-btn').addEventListener('click', () => {
  openOverlay(interviewsModal)
})
document.getElementById('close-interviews-btn').addEventListener('click', () => {
  closeOverlay(interviewsModal)
})

// Newsletter modal
document.getElementById('open-newsletter-btn').addEventListener('click', () => {
  openOverlay(newsletterModal)
})
document.getElementById('close-newsletter-btn').addEventListener('click', () => {
  closeOverlay(newsletterModal)
})
newsletterModal.addEventListener('click', (e) => {
  if (e.target === newsletterModal) closeOverlay(newsletterModal)
})

document.getElementById('newsletter-form').addEventListener('submit', (e) => {
  e.preventDefault()
  const copy = SITE_CONFIG.locales[currentLang]
  document.getElementById('nl-status').textContent = copy.newsletter.successMsg
  e.target.reset()
})

// Escape key closes active overlays
window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return
  ;[menuDrawer, videoModal, interviewsModal, newsletterModal].forEach(closeOverlay)
})
