// Extra tools for the local edition. Lesson state stays in the course player.
const Study = (() => {
  const questions = [
    [
      'big-o',
      'If you double n, how does n² change?',
      'It quadruples',
      'It doubles',
      'It increases by one',
      '(2n)² = 4n². Each of the two loops has twice as many iterations.',
    ],
    [
      'prefix-sums',
      'Let P[i] be the sum of the first i values. Which expression sums indices 2 through 5 inclusive?',
      'P[6] − P[2]',
      'P[5] − P[2]',
      'P[6] − P[3]',
      'P[6] covers indices 0 through 5. Subtract the first two entries.',
    ],
    [
      'fast-slow',
      'Which technique detects a loop using constant extra memory?',
      'Two pointers at different speeds',
      'A set of all visited nodes',
      'A single walk until null',
      'Inside the cycle, the faster pointer gains one node each turn until the two meet.',
    ],
    [
      'stacks',
      'Push A, push B, pop, then push C. What comes out on the next pop?',
      'C',
      'A',
      'B',
      'A stack removes the most recent item. B was already removed.',
    ],
    [
      'hash-tables',
      'What is a hash collision?',
      'Different keys map to one bucket',
      'One key is deleted',
      'The table doubles in size',
      'Keys can share a bucket. Compare the keys themselves before returning the stored value.',
    ],
    [
      'tree-traversals',
      'Which traversal reads a binary search tree in sorted order?',
      'Inorder',
      'Preorder',
      'Level order',
      'Read the left subtree, visit the root, then read the right subtree.',
    ],
    [
      'binary-heaps',
      'Where is the smallest value guaranteed to be in a min-heap?',
      'At the root',
      'At the last leaf',
      'Halfway down',
      'Each parent is no greater than its children, so the root is a minimum.',
    ],
    [
      'breadth-first-search',
      'Which search finds a route with the fewest edges in an unweighted graph?',
      'Breadth-first search',
      'Depth-first search',
      'Binary search',
      'The queue visits vertices in order of distance from the starting vertex.',
    ],
    [
      'binary-search',
      'Which condition makes ordinary binary search valid on an array?',
      'The values are sorted',
      'Every value is unique',
      'The length is even',
      'The order guarantees that one comparison can eliminate a whole side.',
    ],
    [
      'interval-scheduling',
      'To schedule the most nonoverlapping meetings, which available one do you choose first?',
      'Earliest finish',
      'Earliest start',
      'Longest duration',
      'Finishing first leaves the largest possible time window for the remaining meetings.',
    ],
    [
      'subsets',
      'How many subsets does a set of five elements have?',
      '32',
      '25',
      '120',
      'Each element has two choices, in or out. That gives 2⁵ possibilities.',
    ],
    [
      'memoization',
      'What does memoization save?',
      'Solutions to previous subproblems',
      'Only the final output',
      'Every possible input in advance',
      'Cache each result by its state and look it up on repeat visits.',
    ],
    [
      'bits-and-masks',
      'What is 1101 AND 0110 in binary?',
      '0100',
      '1111',
      '1011',
      'A bit survives AND only when it is set in both operands.',
    ],
    [
      'p-vs-np',
      'For a decision problem in NP, what can a verifier do in polynomial time?',
      'Check a valid yes-certificate',
      'Always find a solution',
      'Enumerate every candidate',
      'A short witness can demonstrate a yes answer. Finding such a witness efficiently is a different question.',
    ],
  ]
  const puzzles = [
    [
      'binary-search',
      'Find 42',
      'Probe the middle of the remaining range. Use the lower middle when there are two choices.',
      [3, 7, 9, 12, 18, 24, 26, 33, 37, 40, 42, 49, 55, 58, 66],
      [7, 11, 9, 10],
      'At each probe, discard the half that cannot contain 42.',
    ],
    [
      'stacks',
      'Empty the stack',
      'The values were pushed from left to right. Select them in pop order.',
      [5, 2, 8, 1, 4],
      [4, 3, 2, 1, 0],
      'The most recent push comes out first.',
    ],
    [
      'binary-heaps',
      'Drain the min-heap',
      'Here is a min-heap in array order. Select each value in the order repeated extract-min operations return it.',
      [1, 4, 2, 8, 5, 6, 3],
      [0, 2, 6, 1, 4, 5, 3],
      'Each extraction restores the heap and brings the smallest remaining value to the root.',
    ],
    [
      'tree-traversals',
      'Visit in preorder',
      'This full binary tree is stored level by level. Visit the root, then its left subtree, then its right subtree.',
      [8, 4, 12, 2, 6, 10, 14],
      [0, 1, 3, 4, 2, 5, 6],
      'The root comes first in every subtree.',
    ],
  ]
  const dialog = document.querySelector('#study')
  const { catalog, translate: t, isDone } = Course
  const chapters = catalog.chapters
  const all = chapters.flatMap((c) => c.lessons)
  const chapterOf = (id) => chapters.findIndex((c) => c.lessons.some((l) => l.id === id))
  function read() {
    try {
      return JSON.parse(localStorage.getItem('study:v1')) || {}
    } catch {
      return {}
    }
  }
  const scores = read()
  function record(key) {
    scores[key] = true
    try {
      localStorage.setItem('study:v1', JSON.stringify(scores))
    } catch {}
  }
  let player,
    section,
    quiz = 0,
    puzzle = 0,
    turn = 0,
    answer = null,
    choiceOrder = [],
    reference = 0
  const link = (id, index = 0, label = t(all.find((l) => l.id === id).title)) =>
    `<a class="review" href="#/${id}/${index + 1}">${label}</a>`
  const count = (list, prefix) => list.filter((_, i) => scores[prefix + i]).length
  const button = (key, label, style = '') =>
    `<button class="action ${style}" data-do="${key}">${label}</button>`
  function newQuestion(index) {
    quiz = index
    answer = null
    choiceOrder = [0, 1, 2]
    for (let j = 2; j > 0; j--) {
      const i = Math.floor(Math.random() * (j + 1))
      ;[choiceOrder[i], choiceOrder[j]] = [choiceOrder[j], choiceOrder[i]]
    }
  }
  function practice() {
    const [id, prompt, a, b, c, why] = questions[quiz]
    return `<div class="study-label">${t(chapters[quiz].title)} · ${quiz + 1} / ${questions.length}</div>
      <h3>${prompt}</h3>
      <div class="answers">${choiceOrder.map((i) => `<button data-choice="${i}" class="action ${answer === null ? '' : i === 0 ? 'right' : answer === i ? 'wrong' : ''}" ${answer !== null ? 'disabled' : ''}>${[a, b, c][i]}</button>`).join('')}</div>
      ${answer !== null ? `<p role="status" class="feedback"><b>${answer === 0 ? 'Correct.' : 'Review the highlighted answer.'}</b> ${why}</p>` : ''}
      <div class="study-foot">${link(id)}${button('next', answer === null ? 'Skip question' : 'Next question', 'primary')}</div>`
  }
  function challenges() {
    const [id, title, prompt, values, order, why] = puzzles[puzzle]
    const complete = turn === order.length
    const taken = order.slice(0, turn)
    return `<div class="study-label">Challenge ${puzzle + 1} / ${puzzles.length}</div>
      <h3>${title}</h3><p>${prompt}</p>
      <div class="tokens">${values.map((value, i) => `<button data-tile="${i}" class="action ${taken.includes(i) ? 'right' : ''}" ${taken.includes(i) || complete ? 'disabled' : ''}>${value}</button>`).join('')}</div>
      <p class="sequence">Selected &nbsp; <b>${taken.map((i) => values[i]).join(' · ') || '—'}</b></p>
      <p class="feedback" role="status">${complete ? 'Solved! ' + why : answer === false ? 'Try again. ' + (puzzle === 0 ? 'Choose the middle of the remaining range.' : 'That value is out of order.') : puzzle === 0 && turn ? '42 is ' + (values[order[turn - 1]] < 42 ? 'larger. Look to the right.' : 'smaller. Look to the left.') : turn + ' of ' + order.length + ' correct'}</p>
      <div class="study-foot">${link(id)}<div>${button('retry', 'Restart')} ${button('advance', 'Next challenge', 'primary')}</div></div>`
  }
  function progress() {
    const done = all.filter((l) => isDone(l.id)).length
    const recent = Course.recent().filter(
      (e) => all.some((l) => l.id === e.id) && Number.isInteger(e.step),
    )
    return `<div class="stats">${[
      ['Lessons', done, all.length],
      ['Practice', count(questions, 'q'), questions.length],
      ['Challenges', count(puzzles, 'p'), puzzles.length],
    ]
      .map(([label, a, b]) => `<div><b>${a} / ${b}</b>${label}</div>`)
      .join('')}</div>
      <h3>Recent lessons</h3>${recent.map((l) => `<div class="study-row">${link(l.id, l.step)}<span>Step ${l.step + 1}</span></div>`).join('')}
      <h3>${t('Course')}</h3>${chapters
        .map((ch) => {
          const n = ch.lessons.filter((l) => isDone(l.id)).length
          const target = ch.lessons.find((l) => !isDone(l.id)) || ch.lessons[0]
          return `<div class="study-row">${link(target.id, 0, t(ch.title))}<progress value="${n}" max="${ch.lessons.length}"></progress><span>${n}/${ch.lessons.length}</span></div>`
        })
        .join('')}<p>Saved in this browser on this device.</p>`
  }
  let sheetVersion = 0
  async function sheets() {
    const version = ++sheetVersion
    const box = dialog.querySelector('.notes')
    const data = await Course.lessons()
    if (version !== sheetVersion || !box.isConnected) return
    box.innerHTML = chapters[reference].lessons
      .map(({ id }) => {
        const l = data[id]
        const notes = l.steps
          .map((s, i) => [s.note?.text, i])
          .filter(([note]) => typeof note === 'string')
        const parts = notes.length
          ? notes.slice(-2)
          : l.steps
              .slice(-1)
              .map((s) => [Array.isArray(s.body) ? s.body[0] : s.body || s.label, l.steps.length - 1])
        return `<article>${link(id)}${parts.map(([text, index]) => `<p>${text} ${link(id, index, l.steps[index].label)}</p>`).join('')}</article>`
      })
      .join('')
  }
  function render() {
    const body = dialog.querySelector('.study-body')
    if (section === 'Cheatsheets') {
      body.innerHTML = `<select aria-label="Chapter">${chapters.map((c, i) => `<option value="${i}" ${i === reference ? 'selected' : ''}>${i + 1}. ${t(c.title)}</option>`).join('')}</select><div class="notes">…</div>`
      sheets()
    } else
      body.innerHTML =
        section === 'Practice' ? practice() : section === 'Challenges' ? challenges() : progress()
  }
  function open(name, app) {
    section = name
    player = app
    reference = chapterOf(app.lesson.id)
    newQuestion(reference)
    turn = 0
    dialog.innerHTML = `<div class="study-top"><h2 id="study-title">${t(name)}</h2><button data-do="close" aria-label="Close">×</button></div><div class="study-body"></div>`
    render()
    dialog.showModal()
  }
  dialog.addEventListener('change', (event) => {
    if (event.target.matches('select')) {
      reference = Number(event.target.value)
      sheets()
    }
  })
  dialog.addEventListener('click', (event) => {
    const control = event.target.closest('button,a')
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect()
      if (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      )
        dialog.close()
    }
    if (!control) return
    if (control.matches('a')) {
      dialog.close()
      return
    }
    const action = control.dataset.do
    if (action === 'close') {
      dialog.close()
      return
    }
    if (action === 'next') newQuestion((quiz + 1) % questions.length)
    if (action === 'retry' || action === 'advance') {
      if (action === 'advance') puzzle = (puzzle + 1) % puzzles.length
      turn = 0
      answer = null
    }
    if (control.hasAttribute('data-choice')) {
      answer = Number(control.dataset.choice)
      if (answer === 0) record('q' + quiz)
    }
    if (control.hasAttribute('data-tile')) {
      const order = puzzles[puzzle][4]
      answer = Number(control.dataset.tile) === order[turn]
      if (answer && ++turn === order.length) record('p' + puzzle)
    }
    render()
    dialog.querySelector('.study-body button:not(:disabled)')?.focus({ preventScroll: true })
  })
  document.addEventListener(
    'keydown',
    (event) => {
      if (dialog.open && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        event.stopImmediatePropagation()
      }
    },
    true,
  )
  return { open }
})()
