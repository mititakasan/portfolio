const hero = document.querySelector('.hero')
const split = document.querySelector('#split')
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
let target = 50
let current = calm ? 50 : 100
let touched = false

const draw = () => hero.style.setProperty('--split', current)
const tick = () => {
  current += (target - current) * (touched ? 0.22 : 0.06)
  if (Math.abs(target - current) < 0.05) current = target
  draw()
  if (current !== target) requestAnimationFrame(tick)
}
const go = (value) => {
  const idle = current === target
  target = value
  if (calm) { current = target; draw() }
  else if (idle && current !== target) requestAnimationFrame(tick)
}

// 最初は図面だけ。そこから完成形が出てくる
draw()
if (!calm) requestAnimationFrame(tick)

split.addEventListener('input', () => { touched = true; go(Number(split.value)) })
// マウスなら、動かすだけでついてくる
hero.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse') return
  touched = true
  const value = event.clientX / hero.clientWidth * 100
  split.value = value
  go(value)
})

// いま読んでいるところを目次に出す
const links = new Map([...document.querySelectorAll('nav a')].map((a) => [a.hash.slice(1), a]))
const watch = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue
    for (const [id, link] of links) id === target.id ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')
  }
}, { rootMargin: '-30% 0px -60%' })
document.querySelectorAll('section[id]').forEach((section) => watch.observe(section))
