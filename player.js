// The course bundle supplies the diagrams, lesson data, cards and translated UI.
;(() => {
  'use strict'
  const { catalog, icon, translate: t, isDone } = Course
  const items = catalog.chapters.flatMap((ch) => ch.lessons)
  const byId = new Map(items.map((item) => [item.id, item]))
  const $ = (selector) => document.querySelector(selector)
  const sidebar = $('.sidebar'),
    stage = $('.system-view__stage')
  const rail = $('.rail'),
    steps = $('.steps'),
    heading = $('.lesson__head')
  const tools = [
    ['Practice', 'code'],
    ['Cheatsheets', 'sheet'],
    ['Challenges', 'trophy'],
    ['Progress', 'chart'],
  ]
  let current,
    scene,
    step = 0,
    cards = [],
    request = 0,
    expanded
  const app = {
    get lesson() {
      return current
    },
    get scene() {
      return scene
    },
    get index() {
      return step
    },
    next: () => go(step + 1),
    back: () => go(step - 1),
    open: (id, index = 0) => {
      location.hash = `/${id}/${index + 1}`
    },
    go,
    nextLesson() {
      const position = items.findIndex((item) => item.id === current.id)
      const next = items[(position + 1) % items.length]
      return { lesson: { id: next.id, title: t(next.title) }, wrapped: next === items[0] }
    },
  }

  function toolbar() {
    const lang = Course.language()
    const dark = document.documentElement.dataset.theme === 'dark'
    $('.topbar').innerHTML = `
      <button data-menu class="tool-btn tool-btn--icon topbar__menu" aria-expanded="false" aria-label="${t('Course contents')}">${icon('menu')}</button>
      <a href="#/big-o/1" aria-label="${t('Algo Lab home')}" class="brand">
        <span class="brand__mark"><svg viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="var(--brand-tile)"/>
          <g stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">
            <path d="M7 11 16 6.5 25 11 16 15.5Z" stroke="var(--coral)" fill="var(--coral)"/>
            <path d="M7 16l9 4.5 9-4.5M7 21l9 4.5 9-4.5" stroke="var(--brand-line)" fill="none"/>
          </g></svg></span><span class="brand__name">Algo <mark>Lab</mark></span>
      </a>
      <nav class="nav" aria-label="${t('Sections')}">
        <a href="#/${current?.id || 'big-o'}/${step + 1}" class="nav__item is-active" aria-current="page">${icon('book')}<span>${t('Learn')}</span></a>
        ${tools.map(([name, symbol]) => `<button class="nav__item" data-tool="${name}">${icon(symbol)}<span>${t(name)}</span></button>`).join('')}
      </nav>
      <div class="topbar__tools">
        <button class="search" data-search aria-label="${t('Search topics and algorithms')}" aria-haspopup="dialog">
          ${icon('search')}<span class="search__hint">${t('Search topics, algorithms...')}</span><kbd>${/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'}</kbd>
        </button>
        <button data-lang-menu class="tool-btn tool-btn--lang" aria-expanded="false" aria-haspopup="dialog" aria-label="${t('Language: {name}', { name: lang.native })}">
          ${icon('globe')}<span>${lang.badge}</span>${icon('chevronDown', 'tool-btn__caret')}
        </button>
        <button data-theme-toggle class="tool-btn tool-btn--icon" aria-label="${t(dark ? 'Switch to the light theme' : 'Switch to the dark theme')}">${icon(dark ? 'sun' : 'moon')}</button>
        <a class="author" href="https://x.com/DilumSanjaya" rel="noopener noreferrer" target="_blank" aria-label="${t('Designed by {handle} on X', { handle: '@DilumSanjaya' })}">
          <span class="author__mark">${Course.socialIcon}</span>
          <span class="author__text"><small>${t('designed by')}</small><b><mark>@DilumSanjaya</mark></b></span>
        </a>
      </div>`
  }

  function renderCourse() {
    const y = $('.tree')?.scrollTop || 0
    const done = items.filter((l) => isDone(l.id)).length
    function row(item) {
      const active = current.id === item.id,
        finished = isDone(item.id)
      return `<li role="none"><a role="treeitem" href="#/${item.id}" class="tree__lesson${active ? ' is-active' : ''}${finished ? ' is-done' : ''}" ${active ? 'aria-current="page"' : ''}>
        ${icon(finished ? 'fileCheck' : 'file')}<span>${t(item.title)}</span></a></li>`
    }
    const chapters = catalog.chapters.map(({ title, lessons }, i) => {
      const selected = lessons.some((l) => l.id === current.id)
      const open = expanded === i
      return `<li class="tree__chapter${selected ? ' is-current' : ''}${open ? ' is-open' : ''}" role="none">
        <button class="tree__row" role="treeitem" aria-expanded="${open}" data-chapter="${i}">
          ${icon('chevronRight', 'tree__caret')}${icon('folder', 'tree__folder')}
          <span class="tree__title">${String(i + 1).padStart(2, '0')}. ${t(title)}</span>
          <span class="tree__count">${lessons.filter((l) => isDone(l.id)).length}/${lessons.length}</span>
        </button>
        <div class="tree__fold" ${open ? '' : 'inert'}><ul class="tree__lessons" role="group">${lessons.map(row).join('')}</ul></div>
      </li>`
    })
    sidebar.innerHTML = `<header class="sidebar__head">${icon('folder', 'sidebar__icon')}
        <h2>${t('Course')}</h2><span>${t('{n} lessons', { n: items.length })}</span></header>
      <div class="portable-tools">${tools.map(([name, symbol]) => `<button data-menu-close data-tool="${name}">${icon(symbol)}${t(name)}</button>`).join('')}</div>
      <ul class="tree" role="tree" aria-label="${t('Course')}">${chapters.join('')}</ul>
      <button class="progress-pill" data-menu-close data-tool="Progress">
        <strong>${t('Progress')}</strong><span class="meter"><span style="width:${(100 * done) / items.length}%"></span></span>
        <span class="progress-pill__count">${done} / ${items.length}</span></button>`
    $('.tree').scrollTop = y
    heading.innerHTML = Course.heading(current)
  }

  function go(index, intro = false) {
    if (!current || !Number.isInteger(index) || index < 0 || index >= current.steps.length) return
    step = index
    scene.show(current.steps[index].state, { intro })
    Course.moveTimeline(steps, index, { instant: intro })
    cards.forEach((card) => card.update(index))
    if (index === current.steps.length - 1 && Course.complete(current.id)) renderCourse()
    Course.remember(current.id, index)
    const hash = `#/${current.id}/${index + 1}`
    if (location.hash !== hash) history.replaceState(null, '', hash)
    $('.nav .is-active').href = hash
  }

  async function route(force = false) {
    const job = ++request
    const [, key, number] = location.hash.split('/')
    const id = byId.has(key) ? key : items[0].id
    const index = Math.max(0, (parseInt(number, 10) || 1) - 1)
    if (!force && current?.id === id) {
      go(Math.min(index, current.steps.length - 1))
      return
    }
    const lesson = await Course.lesson(id)
    if (job !== request) return
    const focus = rail.contains(document.activeElement)
    scene?.destroy()
    cards.forEach((card) => card.destroy?.())
    stage.replaceChildren()
    current = lesson
    expanded = catalog.chapters.findIndex((ch) => ch.lessons.some((l) => l.id === id))
    scene = current.createScene(stage)
    cards = current.cards.map((makeCard) => makeCard(app))
    renderCourse()
    steps.innerHTML = Course.timeline(current.steps)
    rail.replaceChildren(...cards.map((card) => card.el))
    go(Math.min(index, current.steps.length - 1), true)
    for (const el of [heading, steps, ...rail.children]) {
      el.classList.remove('is-fresh')
      void el.offsetWidth
      el.classList.add('is-fresh')
    }
    if (focus) rail.querySelector('.btn--primary')?.focus({ preventScroll: true })
    document.title = t(byId.get(id).title) + ' · Algo Lab'
    window.scrollTo(0, 0)
    const active = $('.tree__lesson.is-active')
    if (!sidebar.inert) active.scrollIntoView({ block: 'nearest' })
  }

  async function start() {
    await Course.initLocale()
    toolbar()
    $('.system-view').setAttribute('aria-label', t('Diagram'))
    Course.attachDrawer($('#app'))
    Course.attachTheme()
    Course.attachLanguages()
    Course.attachSearch()
    Course.setupTimeline(steps)
    steps.addEventListener('click', (e) => {
      const target = e.target.closest('[data-step]')
      if (target) go(Number(target.dataset.step))
    })
    sidebar.addEventListener('click', (e) => {
      const target = e.target.closest('[data-chapter]')
      if (!target) return
      const i = Number(target.dataset.chapter)
      expanded = expanded === i ? -1 : i
      sidebar.querySelectorAll('[data-chapter]').forEach((button, j) => {
        button.setAttribute('aria-expanded', j === expanded)
        button.parentElement.classList.toggle('is-open', j === expanded)
        button.nextElementSibling.inert = j !== expanded
      })
    })
    document.addEventListener('click', (e) => {
      const tool = e.target.closest('[data-tool]')
      if (tool && current) Study.open(tool.dataset.tool, app)
    })
    document.addEventListener('keydown', (e) => {
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.altKey ||
        e.ctrlKey ||
        $('#study').open ||
        Course.searching() ||
        Course.selectingLanguage() ||
        $('.is-menu-open') ||
        e.target.closest('input,textarea,select,[contenteditable]')
      )
        return
      if (e.key === 'ArrowRight') app.next()
      if (e.key === 'ArrowLeft') app.back()
    })
    window.addEventListener('hashchange', () => {
      $('#study').close()
      route()
    })
    window.addEventListener('algolab:language', () => {
      Course.clearSearch()
      toolbar()
      $('.system-view').setAttribute('aria-label', t('Diagram'))
      route(true)
    })
    await route()
  }
  start().catch((error) => {
    console.error(error)
    Course.notify('Unable to start the player. Check the extracted files and reload.')
  })
})()
