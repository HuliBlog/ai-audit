'use strict';
const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const copy = JSON.parse(one('#copy').textContent);
const menu = one('.menu');
document.addEventListener('click', e => {
  if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.open) {
    menu.open = false;
    one('summary', menu).focus();
  }
});



const tabs = all('[role=tab]'), plans = all('.plan');
function choose(index, planIndex = index === 2 ? 2 : 1) {
  tabs.forEach((tab, i) => {
    const active = i === index, panel = one('#p' + i);
    tab.tabIndex = active ? 0 : -1;
    tab.setAttribute('aria-selected', String(active));
    panel.hidden = !active;
    panel.setAttribute('role','tabpanel');
    panel.setAttribute('aria-labelledby',tab.id);
    one('h4',panel).hidden = true;
    const role = all('.role')[i];
    role.classList.toggle('selected', active);
    one('.flag',role).hidden = !active;
    const flag = one('.flag',plans[i]);
    plans[i].classList.toggle('selected', i === planIndex);
    flag.hidden = i !== planIndex;
    flag.textContent = i ? copy.quiz[6] + ' · ' + copy.branches[index] : copy.quiz[7];
  });
}
one('.tabs').hidden = false;
tabs.forEach((tab,i) => {
  tab.onclick = () => choose(i);
  tab.onkeydown = e => {
    const next = {ArrowRight:(i+1)%3, ArrowLeft:(i+2)%3, Home:0, End:2}[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose(next);
    tabs[next].focus();
  };
});
choose(0);
const dock = one('.dock');
const small = matchMedia('(max-width:700px)');
function syncDock() {
  const overlaps = selector => {
    const rect = one(selector).getBoundingClientRect();
    return rect.top < innerHeight && rect.bottom > 0;
  };
  dock.hidden = !small.matches || one('.hero').getBoundingClientRect().bottom > 0 ||
    overlaps('#tarify') || overlaps('footer') || overlaps('.final');
}
document.addEventListener('scroll',syncDock,{passive:true});
window.addEventListener('resize',syncDock);
new ResizeObserver(syncDock).observe(document.body);
syncDock();

// Цена до конца декабря: показываем, пока срок не вышел. Без JavaScript остаётся полная цена и строка со сроком.
(function(){
  const end = Date.parse((document.querySelector('meta[name=sale-end]')||{}).content||'');
  const notes = document.querySelectorAll('.plan .sale');
  if(!end || !notes.length) return;
  if(Date.now() >= end){ notes.forEach(n => n.remove()); return; }
  document.querySelectorAll('.plan .price').forEach(p => {
    if(!p.dataset.sale) return;
    p.innerHTML = p.dataset.sale + ' $ <s>' + p.dataset.full + ' $</s>';
    p.setAttribute('aria-label', p.dataset.sale + ' долларов вместо ' + p.dataset.full);
  });
  notes.forEach(n => { n.innerHTML = '<b>' + n.dataset.badge + '</b> ' + n.dataset.live; n.classList.add('live'); });
  const chip = document.querySelector('[data-sale-chip] em');
  if(chip) chip.textContent = chip.parentNode.dataset.saleChip;
})();
