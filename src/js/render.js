import { SITE_CONFIG } from '../data/site.config.js'

const $ = (id) => document.getElementById(id)

export function renderSite(lang, { onSelectInterview, onScrollToIndex } = {}) {
  const copy = SITE_CONFIG.locales[lang] || SITE_CONFIG.locales.zh
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  document.title = copy.pageTitle

  $('brand-mark').textContent = SITE_CONFIG.brand

  // Drawer nav
  const drawerNav = $('drawer-nav')
  drawerNav.innerHTML = copy.nav
    .map((item) => `<a href="${item.href}" data-nav-link>${item.label}</a>`)
    .join('')
  $('drawer-footer').textContent = copy.drawerFooter

  // Hero
  $('hero-eyebrow').textContent = copy.hero.eyebrow
  $('hero-title').innerHTML = copy.hero.titleHtml
  $('hero-subtitle').textContent = copy.hero.subtitle
  $('hero-play-btn').textContent = copy.hero.playLabel
  $('hero-scroll-hint').textContent = copy.hero.scrollHint

  // Manifesto
  $('manifesto-eyebrow').textContent = copy.manifesto.eyebrow
  $('manifesto-headline').innerHTML = copy.manifesto.headlineHtml
  $('manifesto-since').textContent = copy.manifesto.since

  // People
  $('people-eyebrow').textContent = copy.people.eyebrow
  $('people-lead').innerHTML = copy.people.leadHtml
  $('people-body').textContent = copy.people.body

  // Interviews teaser & modal marquee
  $('interviews-eyebrow').textContent = copy.interviews.eyebrow
  $('interviews-title').innerHTML = copy.interviews.titleHtml
  $('badge-textpath').textContent = copy.interviews.badgeText
  $('interviews-hint').textContent = copy.interviews.hint

  const marqueeTrack = $('interview-marquee-track')
  const doubledItems = [...copy.interviews.items, ...copy.interviews.items]
  marqueeTrack.innerHTML = doubledItems
    .map(
      (person, idx) => `
      <li>
        <button type="button" class="marquee-item-btn" data-interview-index="${idx % copy.interviews.items.length}">
          <span class="marquee-num">${person.id}</span>
          <span class="marquee-name">${person.name}</span>
        </button>
      </li>`,
    )
    .join('')

  marqueeTrack.querySelectorAll('[data-interview-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.interviewIndex)
      renderActiveInterview(copy.interviews.items, i)
      onSelectInterview?.(i)
    })
  })
  renderActiveInterview(copy.interviews.items, 0)

  // Timeline
  $('timeline-eyebrow').textContent = copy.timeline.eyebrow
  $('timeline-title').innerHTML = copy.timeline.titleHtml

  const yearNav = $('timeline-year-nav')
  yearNav.innerHTML = copy.timeline.items
    .map(
      (item, idx) => `
      <li>
        <button type="button" class="timeline-year-btn ${idx === 0 ? 'is-active' : ''}" data-year-index="${idx}">
          ${item.year}
        </button>
      </li>`,
    )
    .join('')

  yearNav.querySelectorAll('[data-year-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onScrollToIndex?.(Number(btn.dataset.yearIndex))
    })
  })

  $('odometer-track').innerHTML = copy.timeline.items
    .map((item) => `<div class="odometer-digit">${item.year}</div>`)
    .join('')

  $('timeline-items').innerHTML = copy.timeline.items
    .map((item, idx) => {
      const bgStyle = item.image
        ? `background-image: url('${item.image}')`
        : `background: ${item.gradient}`
      return `
      <article class="timeline-card" data-timeline-index="${idx}">
        <div class="timeline-media">
          <div class="timeline-media-inner" style="${bgStyle}"></div>
        </div>
        <div class="timeline-copy">
          <p class="timeline-meta-tag">${item.tag}</p>
          <p class="timeline-location">${item.location}</p>
          <h3 class="timeline-card-title">${item.titleHtml}</h3>
          <span class="timeline-metric">${item.metric}</span>
          <p class="timeline-desc">${item.desc}</p>
        </div>
      </article>`
    })
    .join('')

  // Milestone
  $('milestone-eyebrow').textContent = copy.milestone.eyebrow
  $('milestone-stat').innerHTML = copy.milestone.statHtml
  $('milestone-desc').textContent = copy.milestone.desc

  // Values
  $('values-eyebrow').textContent = copy.values.eyebrow
  $('values-title').innerHTML = copy.values.titleHtml
  const valuesList = $('values-list')
  valuesList.innerHTML = copy.values.items
    .map(
      (val) => `
      <article class="value-row">
        <div class="value-row-main">
          <span class="value-num">${val.num}</span>
          <div>
            <h3 class="value-name">${val.name}</h3>
            <p class="value-summary">${val.summary}</p>
          </div>
          <button type="button" class="pill-btn value-toggle-btn">${copy.values.ctaLabel}</button>
        </div>
        <div class="value-detail">
          <p>${val.detail}</p>
        </div>
      </article>`,
    )
    .join('')

  valuesList.querySelectorAll('.value-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.value-row')
      const expanded = row.classList.toggle('is-expanded')
      btn.textContent = expanded ? copy.values.ctaCloseLabel : copy.values.ctaLabel
    })
  })

  // Footer & Newsletter
  $('footer-eyebrow').textContent = copy.footer.eyebrow
  $('footer-title').innerHTML = copy.footer.titleHtml
  $('open-newsletter-btn').textContent = copy.footer.cta
  $('footer-meta').textContent = copy.footer.meta

  $('nl-eyebrow').textContent = copy.newsletter.eyebrow
  $('nl-title').innerHTML = copy.newsletter.titleHtml
  $('nl-first-name').placeholder = copy.newsletter.firstName
  $('nl-last-name').placeholder = copy.newsletter.lastName
  $('nl-email').placeholder = copy.newsletter.email
  $('nl-phone').placeholder = copy.newsletter.phone
  $('nl-consent').textContent = copy.newsletter.consent
  $('nl-submit').textContent = copy.newsletter.submit
  $('nl-status').textContent = ''

  // Active language button state
  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang)
  })
}

export function renderActiveInterview(items, activeIndex) {
  const person = items[activeIndex] || items[0]
  if (!person) return

  const visual = $('interview-visual')
  if (person.image) {
    visual.style.background = ''
    visual.style.backgroundImage = `url('${person.image}')`
  } else {
    visual.style.backgroundImage = ''
    visual.style.background = person.gradient
  }

  $('interview-keyword').textContent = person.keyword
  $('interview-active-name').textContent = `${person.id} · ${person.name}`
  $('interview-active-role').textContent = person.role
  $('interview-active-quote').textContent = person.quote

  document.querySelectorAll('.marquee-item-btn').forEach((btn) => {
    btn.classList.toggle('is-active', Number(btn.dataset.interviewIndex) === activeIndex)
  })
}
