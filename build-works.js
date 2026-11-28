// 관리자 페이지(admin.html)에서 올린 포트폴리오(portfolio 폴더)를 모아서
// 홈페이지가 읽는 works.json 한 파일로 만듭니다. Netlify가 올릴 때마다 자동으로 실행해요.
const fs = require('fs');
const dir = 'portfolio';
if (!fs.existsSync(dir)) { console.log('portfolio 폴더가 없어 works.json 을 그대로 둡니다.'); process.exit(0); }
const CAT = { '주방': 'kitchen', '욕실': 'bath', '수납': 'storage', '전체 리모델링': 'whole', '기타': 'etc' };
// 파일 이름(20261128-153000.json)에서 올린 시각을 읽어요.
function fileTime(f) { const m = f.match(/^(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})/); return m ? `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}` : ''; }
const items = [];
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
  let w;
  try { w = JSON.parse(fs.readFileSync(dir + '/' + f, 'utf8')); } catch (e) { console.log('읽기 실패, 건너뜀:', f); continue; }
  if (!w || !w.title || !w.image) continue;
  const more = w.more || {}, show = w.show || {};
  if (show.hide === true) continue; // 숨기기
  items.push({
    title: w.title,
    category: CAT[w.category] || w.category || 'etc',
    image: w.image,
    summary: w.summary || '',
    gallery: w.gallery || [],
    size: more.size || w.size || '',
    location: more.location || w.location || '',
    tags: more.tags || w.tags || [],
    link: more.link || w.link || '',
    _pin: show.pin === true,
    _time: String(show.date || w.date || fileTime(f) || '')
  });
}
items.sort((a, b) => (b._pin - a._pin) || b._time.localeCompare(a._time));
items.forEach(w => { delete w._pin; delete w._time; });
fs.writeFileSync('works.json', JSON.stringify({ items }, null, 2));
console.log('works.json 에 포트폴리오 ' + items.length + '개를 모았습니다.');
