// CopeyCat Studio • CCL 1.0
window.TraceFrame = function start({ color = '#ff832c', duration = 950 } = {}) {
  const host = document.createElement('div')
  host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647'
  host.setAttribute('aria-hidden', 'true')
  const layer = host.attachShadow({mode:'closed'})
  document.body.append(host)
  const events = new AbortController()
  const options = {capture:true, signal:events.signal}
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const sensitive = e => e.composedPath().some(el =>
    el.isContentEditable || el.matches?.('input, textarea, select, [role=textbox], [data-trace-private]'))
  function flash(css, text, ms, scale) {
    const el = document.createElement('div')
    el.style.cssText = 'position:absolute;box-sizing:border-box;' + css
    el.textContent = text
    layer.append(el)
    const end = reduced.matches ? 'none' : 'scale(' + scale + ')'
    el.animate([{opacity:1},{opacity:1,offset:0.55},{opacity:0,transform:end}],
      {duration:ms, easing:'ease-out'}).onfinish = () => el.remove()
    return el
  }
  window.addEventListener('pointerdown', e => {
    if (sensitive(e)) return
    const ring = flash('border:3px solid;border-radius:50%;width:38px;height:38px;box-shadow:0 0 0 1px #0004', '', 460, 2)
    ring.style.borderColor = color
    ring.style.left = e.clientX - 19 + 'px'
    ring.style.top = e.clientY - 19 + 'px'
  }, options)
  let last
  window.addEventListener('keydown', e => {
    if (e.repeat || e.isComposing || sensitive(e) || e.getModifierState('AltGraph')) return
    if (!e.ctrlKey && !e.metaKey && !e.altKey) return
    if (!/^[a-z0-9]$|^(Enter|Escape|Arrow(Up|Down|Left|Right)|Backspace|Tab)$/i.test(e.key)) return
    const keys = [e.metaKey && '⌘', e.ctrlKey && 'Ctrl', e.altKey && 'Alt', e.shiftKey && 'Shift', e.key.toUpperCase()]
    last?.remove()
    last = flash('left:50%;translate:-50% 0;bottom:8%;padding:13px 22px;background:#281127;color:white;border-radius:14px;font:600 18px system-ui;box-shadow:0 6px 20px #0003',keys.filter(Boolean).join(' + '),duration,1.05)
  }, options)
  return () => { events.abort(); host.remove() }
}
