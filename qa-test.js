// BeeKit QA — headless jsdom assertions. Run: NODE_PATH=../sundown/node_modules node qa-test.js
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('jsdom');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log('  ok  ' + name); }
  else { fail++; console.log('FAIL  ' + name + (extra ? ' :: ' + extra : '')); }
}
const errors = [];
const dom = new JSDOM(html, {
  url: 'https://abhiramunni.github.io/beekit/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  virtualConsole: new VirtualConsole().on('jsdomError', e => errors.push(e.message))
});
const w = dom.window, d = w.document;
const txt = id => d.getElementById(id).textContent;
function set(id, v) {
  const el = d.getElementById(id); el.value = v;
  el.dispatchEvent(new w.Event('input', { bubbles: true }));
  el.dispatchEvent(new w.Event('change', { bubbles: true }));
}

// Hand-verified defaults:
// Syrup 1:1, sugar 2kg -> water 2.0L, syrup (2+2)/1.23 = 3.25L, per hive (3) = 1.08L
ok('syrup default 3.25 litres', txt('syrupBig').includes('3.25'), txt('syrupBig'));
ok('syrup water 2.0 litres', txt('syrupWater').includes('2.0'));
ok('syrup per hive 1.08 L', txt('syrupPer').includes('1.08'), txt('syrupPer'));
// 2:1 ratio chip -> water 1.0L, syrup 3/1.32 = 2.27L
d.querySelector('[data-ratio="2"]').click();
ok('syrup 2:1 water 1.0', txt('syrupWater').includes('1.0'), txt('syrupWater'));
ok('syrup 2:1 total 2.27', txt('syrupBig').includes('2.27'), txt('syrupBig'));
d.querySelector('[data-ratio="1"]').click();
ok('syrup back to 1:1', txt('syrupBig').includes('3.25'));
// sugar 5kg 1:1 -> (5+5)/1.23 = 8.13L
set('sugarKg', '5');
ok('syrup 5kg sugar = 8.13L', txt('syrupBig').includes('8.13'), txt('syrupBig'));
set('sugarKg', '2');

// Mites default 3/300 = 1.0% watch zone
ok('mite default 1.0%', txt('miteBig').includes('1.0%'), txt('miteBig'));
ok('mite 1% says watch', /Watch closely/.test(txt('miteMeaning')), txt('miteMeaning'));
set('mites', '1'); // 0.3%
ok('mite 1/300 = 0.3% calm', txt('miteBig').includes('0.3%') && /Calm/.test(txt('miteMeaning')), txt('miteBig'));
set('mites', '12'); // 4.0% treat
ok('mite 12/300 = 4.0% treat', txt('miteBig').includes('4.0%') && /Treat now/.test(txt('miteMeaning')), txt('miteBig'));
set('mites', '3');

// Harvest default: 8 frames mellifera 2.5kg, 80% capped = 16.0kg, 32 jars 500g, ₹600/kg = ₹9,600, leave 8
ok('harvest default 16.0 kg', txt('harvBig').includes('16.0'), txt('harvBig'));
ok('harvest 32 jars', txt('harvJars').includes('32'));
ok('harvest ₹9,600', txt('harvMoney').includes('9,600'), txt('harvMoney'));
ok('harvest leaves 8 frames', txt('harvLeave').includes('8 frames'));
ok('harvest kind message at 50%', /kind harvest|generous/.test(txt('harvMeaning')), txt('harvMeaning'));
// greedy: 14 of 16 frames = 87.5% -> warning; kg = 14*2.5*0.8 = 28.0
set('harvFrames', '14');
ok('harvest greedy 28.0 kg', txt('harvBig').includes('28.0'), txt('harvBig'));
ok('harvest greedy warning', /Careful/.test(txt('harvMeaning')), txt('harvMeaning'));
set('harvFrames', '8');
// cerana: 8 * 1.2 * 0.8 = 7.68 -> 7.7 kg
set('harvSpecies', 'cerana');
ok('harvest cerana 7.7 kg', txt('harvBig').includes('7.7'), txt('harvBig'));
set('harvSpecies', 'mellifera');

// Seeded hives + stats
ok('3 seeded hives rendered', d.querySelectorAll('.hive').length === 3, String(d.querySelectorAll('.hive').length));
ok('stat hives 3', txt('statHives') === '3');
ok('stat due 1 (Banana Patch 16d)', txt('statDue') === '1', txt('statDue'));
ok('stat logs 3', txt('statLogs') === '3');
ok('hive names present', txt('hiveGrid').includes('Marigold Corner') && txt('hiveGrid').includes('Terrace Gold'));
ok('inspection due pill shown', txt('hiveGrid').includes('Inspection due'));
// Health: Marigold 7 frames*4=28 +queen25 +stores5*2=10 +recent15 = 78
ok('Marigold health 78', txt('hiveGrid').includes('78 / 100'), txt('hiveGrid').slice(0, 400));
// Banana: 5*4=20+25+6+4(16d)=55 ; Terrace: 9*4=36+0+16+15(6d)=67
ok('Banana health 55', txt('hiveGrid').includes('55 / 100'));
ok('Terrace health 67', txt('hiveGrid').includes('67 / 100'));

// Add hive
d.getElementById('newHiveName').value = 'Test Hive';
d.getElementById('addHiveBtn').click();
ok('add hive -> 4 cards', d.querySelectorAll('.hive').length === 4);
ok('add hive stat 4', txt('statHives') === '4');
// empty name rejected
d.getElementById('newHiveName').value = '   ';
d.getElementById('addHiveBtn').click();
ok('empty hive name rejected', d.querySelectorAll('.hive').length === 4);

// Log inspection for Banana Patch (h2) -> due clears
d.getElementById('inspHive').value = 'h2';
d.getElementById('inspNote').value = 'QA inspection note';
d.getElementById('saveInspBtn').click();
ok('inspection logged -> stat 4', txt('statLogs') === '4', txt('statLogs'));
ok('due clears after inspection', txt('statDue') === '0', txt('statDue'));
ok('log note rendered', txt('logList').includes('QA inspection note'));

// Queen calendar: set egg date 2026-12-01 -> emerges 2026-12-17, laying ~2026-12-28
set('queenDate', '2026-12-01');
ok('queen emerges 17 Dec', txt('queenBig').includes('17 Dec'), txt('queenBig'));
ok('queen timeline 7 steps', d.querySelectorAll('.tl-item').length === 7);
ok('queen laying mentioned', txt('queenMeaning').includes('28 Dec'), txt('queenMeaning'));

// Season months
ok('12 month buttons', d.querySelectorAll('.month').length === 12);
d.querySelector('[data-month="2"]').click();
ok('March = Spring flow', txt('monthTitle').includes('Spring flow'), txt('monthTitle'));
ok('March tasks shown', txt('monthTasks').includes('supers'));

// Log harvest -> season total 16 kg
d.getElementById('logHarvestBtn').click();
ok('harvest logged stat 16 kg', txt('statHoney').includes('16'), txt('statHoney'));

// Persistence shape
const saved = JSON.parse(w.localStorage.getItem('beekit_v1'));
ok('localStorage persisted hives', saved.hives.length === 4);
ok('localStorage persisted honey', saved.honeyKg === 16, String(saved.honeyKg));

// Intro + coach
ok('intro title letters', d.querySelectorAll('#introTitle span').length === 6);
d.getElementById('intro').click();
ok('intro skips on tap', d.getElementById('intro').classList.contains('gone'));

// No pictographic emoji, no lorem, images referenced with alt
ok('no pictographic emoji', !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/₹/g, '')));
ok('no lorem ipsum', !/lorem/i.test(html));
ok('hero image referenced', html.includes('beekit-hero.webp'));
ok('flatlay image referenced', html.includes('beekit-flatlay.webp'));
ok('zero uncaught JS errors', errors.filter(e => !/scrollIntoView|Not implemented/.test(e)).length === 0, errors.join(' | '));

console.log('\nBeeKit QA: ' + pass + '/' + (pass + fail) + ' passed');
process.exit(fail ? 1 : 0);
