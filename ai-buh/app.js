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

function animateAudit() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rows = all('.audit-row');
  function score(n) {
    all('.count').forEach(el => el.textContent = n);
    one('.progress').setAttribute('stroke-dasharray', n + ' 6');
  }
  score(0);
  rows.forEach(el => el.classList.add('wait'));
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    rows.forEach((row, i) => setTimeout(() => {
      row.classList.remove('wait');
      score(Math.min(5, i + 1));
    }, 140 + i * 320));
  });
  observer.observe(one('.audit'));
}
animateAudit();

const m = copy.demo;
const entries = all('.entry');
const records = all('.record');
const marked = btn => btn.getAttribute('aria-pressed') === 'true';
function updateTotal() {
  one('#selected').textContent = m[3] + ' · ' + records.filter(marked).length;
}
function resetLedger() {
  records.forEach((btn, i) => {
    btn.disabled = false;
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-describedby', 'columns');
    one('p', entries[i]).hidden = true;
    entries[i].classList.remove('wrong');
  });
  updateTotal();
  one('.controls').hidden = false;
  one('#result').hidden = one('#after').hidden = true;
}
resetLedger();
records.forEach(btn => btn.onclick = () => {
  btn.setAttribute('aria-pressed', String(!marked(btn)));
  updateTotal();
});
one('#grade').onclick = () => {
  let found = 0, extra = 0, total = 0;
  entries.forEach((entry, i) => {
    const btn = records[i], selected = marked(btn), bad = entry.dataset.type === 'bad';
    if (bad) total++;
    if (selected) bad ? found++ : extra++;
    btn.disabled = true;
    btn.setAttribute('aria-describedby', one('p', entry).id);
    entry.classList.toggle('wrong', bad !== selected);
    one('p b', entry).textContent = m[bad ? (selected ? 13 : 11) : (selected ? 12 : 10)] + '.';
    one('p', entry).hidden = false;
  });
  one('.controls').hidden = true;
  one('#result').hidden = one('#after').hidden = false;
  const title = one('#result h3');
  title.textContent = [m[6], m[7] + ' ' + found + ' ' + m[9] + ' ' + total, m[8] + ' ' + extra].join(' · ');
  title.focus({preventScroll:true});
  title.scrollIntoView({block:'start'});
};
one('#retry').onclick = () => {
  resetLedger();
  records[0].focus();
};

const q = copy.quiz, tabs = all('[role=tab]'), plans = all('.plan');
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
    flag.textContent = i ? q[6] + ' · ' + copy.branches[index] : q[7];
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
const answers = [], box = one('.question'), back = one('#back');
function showQuestion(moveFocus = true) {
  const pos = answers.length, question = copy.questions[pos];
  const options = one('#options'), title = one('h3',box);
  options.replaceChildren();
  back.hidden = !pos;
  back.textContent = question ? q[1] : q[3];
  if (question) {
    one('small',box).textContent = q[0] + ' ' + (pos+1) + ' / ' + copy.questions.length;
    title.textContent = question[0];
    question.slice(1).forEach((label,i) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.append(one('#grade svg').cloneNode(true));
      button.onclick = () => {answers.push(i);showQuestion()};
      options.append(button);
    });
  } else {
    const [role, work, responsibility] = answers;
    const scores = [0,0,0];
    if (role < 3) scores[role] += 2;
    scores[work] += 3;
    if (responsibility < 4) scores[Math.max(0,responsibility-1)] += 2;
    const branch = scores.indexOf(Math.max(...scores));
    const level = responsibility === 4 ? 2 : responsibility === 0 ? 0 : 1;
    choose(branch,level);
    const plan = plans[level];
    one('small',box).textContent = q[2];
    title.textContent = copy.branches[branch];
    const label = document.createElement('b'), reason = document.createElement('p');
    label.textContent = [q[5],one('h3',plan).textContent,one('strong',plan).textContent].join(' · ');
    reason.textContent = copy.reasons[level];
    const link = one('a',plan).cloneNode(true), jump = document.createElement('a');
    link.className = 'btn';
    jump.href = '#t' + branch;
    jump.textContent = q[4];
    jump.onclick = () => choose(branch,level);
    options.append(label,reason,link,jump);
  }
  if (moveFocus) title.focus();
}
back.onclick = () => {
  if (answers.length === 3) answers.length = 0;
  else answers.pop();
  showQuestion();
};
one('.quiz').classList.add('active');
showQuestion(false);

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
