'use strict';
// ---------- data ----------
// d = minimum diet level allowed: 0 vegan,1 vegetarian,2 eggetarian,3 non-veg. m: b/l/d/s. c: in/intl
const FOODS = [
 // [name, serving, cal, p, c, f, d, m, cuisine]
 ['Poha with peanuts','1 plate',250,6,42,7,0,'b','in'],['Vegetable upma','1 bowl',220,6,35,6,0,'b','in'],
 ['Moong dal chilla (2)','2 pcs',230,14,28,6,0,'b','in'],['Idli + sambar','3 idli',260,9,50,3,0,'b','in'],
 ['Besan chilla w/ paneer','2 pcs',300,17,26,14,1,'b','in'],['Paneer paratha + curd','1 paratha',380,15,40,17,1,'b','in'],
 ['Masala omelette + 2 toast','2 eggs',330,18,26,16,2,'b','in'],['Egg bhurji + roti','2 eggs',320,17,24,16,2,'b','in'],
 ['Oats with banana & nuts','1 bowl',340,11,55,9,1,'b','intl'],['Greek yogurt, berries, granola','1 bowl',280,18,36,7,1,'b','intl'],
 ['Scrambled eggs + avocado toast','2 eggs',390,18,28,22,2,'b','intl'],['Tofu scramble wrap','1 wrap',310,19,32,11,0,'b','intl'],
 ['Dal, rice & sabzi','1 plate',480,16,78,10,0,'l','in'],['Rajma chawal','1 plate',520,17,86,10,0,'l','in'],
 ['Chole + 2 roti','1 plate',520,18,78,14,0,'l','in'],['Paneer bhurji + 2 roti','1 plate',500,24,48,22,1,'l','in'],
 ['Curd rice + veg poriyal','1 plate',420,12,66,10,1,'l','in'],['Chicken curry + rice','1 plate',560,38,66,15,3,'l','in'],
 ['Fish curry + rice','1 plate',520,34,64,13,3,'l','in'],['Egg curry + 2 roti','2 eggs',480,22,52,19,2,'l','in'],
 ['Quinoa chickpea bowl','1 bowl',460,18,64,14,0,'l','intl'],['Grilled chicken salad bowl','1 bowl',430,40,28,18,3,'l','intl'],
 ['Veg burrito bowl','1 bowl',510,17,80,13,0,'l','intl'],['Tuna & whole-wheat sandwich','1 sandwich',420,30,40,14,3,'l','intl'],
 ['Moong dal khichdi + curd','1 bowl',400,16,64,8,1,'d','in'],['Palak paneer + 2 roti','1 plate',500,23,46,24,1,'d','in'],
 ['Tandoori chicken + salad','250 g',420,48,10,20,3,'d','in'],['Soya chunk curry + roti','1 plate',440,34,48,12,0,'d','in'],
 ['Mixed veg + dal + 2 roti','1 plate',450,17,66,11,0,'d','in'],['Tofu stir-fry + brown rice','1 plate',450,24,56,14,0,'d','intl'],
 ['Grilled salmon + veggies','1 fillet',480,38,18,28,3,'d','intl'],['Lentil soup + whole-grain bread','1 bowl',380,20,56,7,0,'d','intl'],
 ['Chicken stir-fry + noodles','1 plate',520,36,56,16,3,'d','intl'],['Whey protein shake','1 scoop',130,25,4,2,1,'s','intl'],
 ['Roasted chana','40 g',150,8,22,3,0,'s','in'],['Fruit + handful of almonds','1 serve',200,5,26,10,0,'s','in'],
 ['Sprouts chaat','1 bowl',160,10,26,2,0,'s','in'],['Buttermilk (chaas)','1 glass',60,3,6,2,1,'s','in'],
 ['Hard-boiled eggs (2)','2 eggs',156,13,1,11,2,'s','intl'],['Peanut butter on apple','1 apple',230,7,28,12,0,'s','intl'],
 // Everyday items: search/logging only (meal type 'x' keeps them out of generated plans). Approximate values.
 ...[
 ['Roti / chapati','1 medium',104,3,18,3,0,'in'],['Phulka','1 small',70,2.5,14,0.5,0,'in'],['Paratha (plain)','1 medium',200,4,28,8,1,'in'],
 ['Naan','1 piece',260,8,45,5,1,'in'],['Puri','1 piece',100,2,12,5,0,'in'],['Dosa (plain)','1 medium',170,4,28,5,0,'in'],
 ['Masala dosa','1 medium',300,6,44,11,1,'in'],['Uttapam','1 medium',200,6,32,5,0,'in'],['Idli','1 piece',60,2,12,0.4,0,'in'],
 ['Vada (medu)','1 piece',130,4,12,7,0,'in'],['Samosa','1 piece',260,4,28,15,0,'in'],['Pav bhaji','1 plate',480,10,62,20,1,'in'],
 ['Vada pav','1 piece',290,6,40,12,0,'in'],['Biryani (chicken)','1 plate',550,28,65,18,3,'in'],['Biryani (veg)','1 plate',450,10,70,14,0,'in'],
 ['Steamed rice','1 cup (160 g)',205,4,45,0.4,0,'in'],['Jeera rice','1 cup',240,4,44,5,0,'in'],['Brown rice','1 cup',215,5,45,1.8,0,'in'],
 ['Dal tadka','1 bowl',180,9,24,5,0,'in'],['Sambar','1 bowl',130,6,20,3,0,'in'],['Kadhi','1 bowl',160,5,14,9,1,'in'],
 ['Paneer (raw)','100 g',265,18,1.2,21,1,'in'],['Paneer butter masala','1 bowl',380,14,12,30,1,'in'],['Butter chicken','1 bowl',400,28,10,28,3,'in'],
 ['Aloo gobi','1 bowl',160,4,20,7,0,'in'],['Bhindi masala','1 bowl',130,3,12,8,0,'in'],['Baingan bharta','1 bowl',140,3,14,8,0,'in'],
 ['Mutton curry','1 bowl',380,28,8,26,3,'in'],['Prawn curry','1 bowl',220,22,8,11,3,'in'],['Egg (boiled)','1 large',78,6,0.6,5,2,'in'],
 ['Omelette (2 eggs)','1 serve',190,13,1,15,2,'in'],['Curd / dahi','1 cup (200 g)',120,7,9,6,1,'in'],['Milk (toned)','1 glass (250 ml)',150,8,12,8,1,'in'],
 ['Lassi (sweet)','1 glass',220,6,36,6,1,'in'],['Masala chai (with sugar)','1 cup',80,2,12,3,1,'in'],['Filter coffee with milk','1 cup',70,2,8,3,1,'in'],
 ['Ghee','1 tsp',45,0,0,5,1,'in'],['Gulab jamun','1 piece',150,2,22,6,1,'in'],['Jalebi','1 piece',150,1,28,5,1,'in'],
 ['Kheer','1 bowl',250,6,38,8,1,'in'],['Laddu (besan)','1 piece',180,3,22,9,1,'in'],['Banana','1 medium',105,1.3,27,0.4,0,'intl'],
 ['Apple','1 medium',95,0.5,25,0.3,0,'intl'],['Mango','1 cup',100,1,25,0.6,0,'in'],['Papaya','1 cup',60,0.9,15,0.2,0,'in'],
 ['Orange','1 medium',62,1.2,15,0.2,0,'intl'],['Almonds','10 pieces',70,2.6,2.5,6,0,'intl'],['Peanuts (roasted)','30 g',175,8,5,15,0,'in'],
 ['Walnuts','4 halves',90,2,2,9,0,'intl'],['Makhana (roasted)','30 g',105,3,22,0.3,0,'in'],['Bread (whole wheat)','1 slice',80,4,14,1,0,'intl'],
 ['Bread (white)','1 slice',75,2.5,14,1,0,'intl'],['Oats (dry)','40 g',150,5,27,3,0,'intl'],['Cornflakes','1 cup',100,2,24,0.2,0,'intl'],
 ['Chicken breast (cooked)','100 g',165,31,0,3.6,3,'intl'],['Fish (rohu, cooked)','100 g',130,22,0,4,3,'in'],['Tofu','100 g',76,8,2,5,0,'intl'],
 ['Soya chunks (dry)','30 g',104,15,10,0.4,0,'in'],['Whey protein','1 scoop',120,24,3,1.5,1,'intl'],['Pizza (cheese)','1 slice',285,12,36,10,1,'intl'],
 ['Burger (chicken)','1 burger',450,25,40,20,3,'intl'],['French fries','medium',365,4,48,17,0,'intl'],['Pasta (cooked)','1 cup',220,8,43,1.3,0,'intl'],
 ['Cola','330 ml',140,0,35,0,0,'intl'],['Beer','330 ml',150,1.6,13,0,0,'intl'],['Coconut water','1 glass',45,0.5,9,0.5,0,'in'],
 ].map(f => [...f.slice(0, 7), 'x', f[7]]),
];
const DIET_LVL = {vegan:0, vegetarian:1, eggetarian:2, nonveg:3};
const EX = { // [gym, home]
 Push:[['Bench press','Push-ups'],['Overhead press','Pike push-ups'],['Incline DB press','Decline push-ups'],['Triceps pushdown','Bench dips'],['Lateral raises','Lateral raises (bottles)']],
 Pull:[['Lat pulldown','Towel/door rows'],['Barbell row','Backpack rows'],['Seated cable row','Superman holds'],['Face pulls','Reverse snow angels'],['Biceps curls','Backpack curls']],
 Legs:[['Squats','Bodyweight squats'],['Romanian deadlift','Single-leg RDL'],['Leg press','Walking lunges'],['Leg curl','Glute bridges'],['Calf raises','Calf raises']],
 Upper:[['Bench press','Push-ups'],['Lat pulldown','Towel rows'],['Overhead press','Pike push-ups'],['Cable row','Backpack rows'],['Curls + triceps','Curls + dips']],
 Lower:[['Squats','Bodyweight squats'],['Deadlift','Single-leg RDL'],['Lunges','Reverse lunges'],['Leg curl','Glute bridges'],['Calf raises','Calf raises']],
 'Full body':[['Squats','Bodyweight squats'],['Bench press','Push-ups'],['Barbell row','Backpack rows'],['Overhead press','Pike push-ups'],['Plank','Plank']],
 Cardio:[['Brisk walk / incline treadmill 30 min','Brisk walk 30 min'],['Cycling or rowing 15 min','Skipping / jumping jacks 10 min'],['Core: crunches + leg raises','Core: crunches + leg raises']],
};
const SPLITS = {2:['Full body','Full body'],3:['Full body','Full body','Full body'],4:['Upper','Lower','Upper','Lower'],
 5:['Push','Pull','Legs','Upper','Lower'],6:['Push','Pull','Legs','Push','Pull','Legs']};
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const ACT = {sedentary:1.2, light:1.375, moderate:1.55, very:1.725};
const MODEL = 'claude-sonnet-5-5';

// ---------- state ----------
const S = Object.assign({profile:null, plan:null, logs:{}, weights:[], workoutsDone:[], sets:{}, provider:'gemini', geminiKey:'', geminiModel:'gemini-3.5-flash-lite', apiKey:'', chat:[]},
  JSON.parse(localStorage.getItem('fc_state') || '{}'));
if (S.geminiModel === 'gemini-2.5-flash') S.geminiModel = 'gemini-3.5-flash-lite';
const save = () => localStorage.setItem('fc_state', JSON.stringify(S));
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => new Date().toLocaleDateString('en-CA');
let tab = 'today', planDay = (new Date().getDay() + 6) % 7, ui = {};

// ---------- calculations ----------
function targets(p) {
  const bmr = 10*p.weight + 6.25*p.height - 5*p.age + (p.sex === 'male' ? 5 : -161);
  const tdee = bmr * ACT[p.activity];
  const cal = Math.round(tdee + ({lose:-500, gain:300, maintain:0}[p.goal]));
  const protein = Math.round(p.weight * ({lose:2.0, gain:2.0, maintain:1.6}[p.goal]));
  const fat = Math.round(cal * 0.25 / 9);
  const carbs = Math.max(0, Math.round((cal - protein*4 - fat*9) / 4));
  return {cal: Math.max(cal, p.sex === 'male' ? 1500 : 1200), protein, fat, carbs, tdee: Math.round(tdee)};
}
function buildPlan(p) {
  const t = targets(p), lvl = DIET_LVL[p.diet];
  const ok = f => DIET_LVL[p.diet] >= f[6] && (p.cuisine === 'both' || f[8] === p.cuisine);
  const pool = m => { const a = FOODS.filter(f => f[7] === m && ok(f)); return a.length ? a : FOODS.filter(f => f[7] === m && f[6] <= lvl); };
  const share = {b:.25, l:.35, d:.30, s:.10};
  const days = DAYS.map((day, i) => {
    const meals = ['b','l','d','s'].map(m => {
      const a = pool(m), f = a[(i*2 + {b:0,l:1,d:2,s:3}[m]) % a.length];
      const mult = Math.min(2, Math.max(.5, Math.round(t.cal*share[m] / f[2] * 2) / 2));
      return {type:{b:'Breakfast',l:'Lunch',d:'Dinner',s:'Snack'}[m], name:f[0], qty:`${f[1]} × ${mult}`,
        cal:Math.round(f[2]*mult), p:Math.round(f[3]*mult), c:Math.round(f[4]*mult), f:Math.round(f[5]*mult)};
    });
    return {day, meals};
  });
  return {source:'built-in', days, created:today()};
}
function buildWorkout(p) {
  const split = SPLITS[p.days], idx = p.equipment === 'gym' ? 0 : 1;
  const [sets, reps] = {lose:['3','12–15'], gain:['4','8–12'], maintain:['3','10–12']}[p.goal];
  const slots = {2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[0,1,2,3,4,5]}[p.days];
  return DAYS.map((d, i) => {
    const k = slots.indexOf(i);
    if (k < 0) return {day:d, rest:true, extra: p.goal === 'lose' ? 'Optional: 30-min walk' : 'Rest / light stretching'};
    const name = split[k];
    return {day:d, name, ex: EX[name].map(e => ({n:e[idx], sets, reps})), cardio: p.goal === 'lose' ? '+ 15 min cardio finisher' : ''};
  });
}
const dayLog = d => S.logs[d || today()] || [];
const sum = (a, k) => a.reduce((s, x) => s + (+x[k] || 0), 0);

// ---------- AI ----------
const claude = (m, s, x) => S.provider === 'gemini' ? geminiCall(m, s, x) : claudeCall(m, s, x); // used by coach, plans, photo
async function geminiCall(messages, system, max = 1500) {
  if (!S.geminiKey) throw new Error('Add your Google Gemini API key in the Profile tab first.');
  const contents = messages.map(m => ({role: m.role === 'assistant' ? 'model' : 'user',
    parts: typeof m.content === 'string' ? [{text:m.content}] : m.content.map(c => c.type === 'image'
      ? {inlineData:{mimeType:c.source.media_type, data:c.source.data}} : {text:c.text})}));
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(S.geminiModel || 'gemini-3.5-flash-lite')}:generateContent`, {
    method:'POST', headers:{'content-type':'application/json', 'x-goog-api-key':S.geminiKey},
    body: JSON.stringify({systemInstruction:{parts:[{text:system}]}, contents, generationConfig:{maxOutputTokens:max}})});
  const j = await r.json();
  if (!r.ok) throw new Error(j.error?.message || 'Gemini API error ' + r.status);
  const t = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
  if (!t) throw new Error('Gemini returned no text (' + (j.candidates?.[0]?.finishReason || j.promptFeedback?.blockReason || 'unknown') + ').');
  return t;
}
async function claudeCall(messages, system, max = 1500) {
  if (!S.apiKey) throw new Error('Add your Anthropic API key in the Profile tab first.');
  const r = await fetch('https://api.anthropic.com/v1/messages', {method:'POST', headers:{
    'content-type':'application/json','x-api-key':S.apiKey,'anthropic-version':'2023-06-01',
    'anthropic-dangerous-direct-browser-access':'true'}, body: JSON.stringify({model:MODEL, max_tokens:max, system, messages})});
  const j = await r.json();
  if (!r.ok) throw new Error(j.error?.message || 'API error ' + r.status);
  return j.content.map(c => c.text || '').join('');
}
const jsonOf = t => JSON.parse(t.slice(t.indexOf(t.match(/[\[{]/)[0]), Math.max(t.lastIndexOf('}'), t.lastIndexOf(']')) + 1));
function profileText() {
  const p = S.profile, t = targets(p);
  return `User: ${p.age}y ${p.sex}, ${p.height}cm, ${p.weight}kg, goal ${p.goal}, activity ${p.activity}, diet ${p.diet}, cuisine ${p.cuisine}, ${p.days} workouts/week at ${p.equipment}. Daily targets: ${t.cal} kcal, ${t.protein}g protein, ${t.carbs}g carbs, ${t.fat}g fat.`;
}

// ---------- views ----------
function render() {
  const ob = !S.profile || ui.editing;
  $('#nav').innerHTML = !ob ? [['today','🏠','Today'],['diet','🥗','Diet'],['workout','🏋️','Workout'],['coach','💬','Coach'],['me','👤','Profile']]
    .map(([k,i,l]) => `<button class="${tab===k?'on':''}" data-tab="${k}"><span>${i}</span>${l}</button>`).join('') : '';
  $('#app').innerHTML = ob ? onboarding() : {today:vToday, diet:vDiet, workout:vWorkout, coach:vCoach, me:vProfile}[tab]();
  if (ob && S.profile) document.querySelectorAll('#ob select').forEach(x => { if (S.profile[x.name] != null) x.value = S.profile[x.name]; });
  if (tab === 'coach') { const c = $('.chat'); if (c) c.scrollTop = c.scrollHeight; }
}
function onboarding() {
  const p = S.profile || {};
  return `<h1>Welcome 👋</h1><p class="mut">Tell me about you and I'll build your diet and workout plan.</p>
  <form class="card" id="ob">
   <div class="grid2"><div><label>Age</label><input name="age" type="number" required min="14" max="90" value="${p.age||''}"></div>
   <div><label>Sex</label><select name="sex"><option value="male">Male</option><option value="female">Female</option></select></div>
   <div><label>Height (cm)</label><input name="height" type="number" required min="120" max="230" value="${p.height||''}"></div>
   <div><label>Weight (kg)</label><input name="weight" type="number" step="0.1" required min="30" max="250" value="${p.weight||''}"></div></div>
   <label>Goal</label><select name="goal"><option value="lose">Weight loss</option><option value="gain">Muscle gain</option><option value="maintain">Maintenance</option></select>
   <label>Activity level (outside workouts)</label><select name="activity"><option value="sedentary">Sedentary (desk job)</option><option value="light">Light</option><option value="moderate" selected>Moderate</option><option value="very">Very active</option></select>
   <label>Food preference</label><select name="diet"><option value="vegetarian">Vegetarian</option><option value="eggetarian">Eggetarian</option><option value="nonveg">Non-vegetarian</option><option value="vegan">Vegan</option></select>
   <label>Cuisine</label><select name="cuisine"><option value="both">Indian + international</option><option value="in">Indian</option><option value="intl">International</option></select>
   <div class="grid2"><div><label>Workout days / week</label><select name="days"><option>2</option><option selected>3</option><option>4</option><option>5</option><option>6</option></select></div>
   <div><label>Where</label><select name="equipment"><option value="gym">Gym</option><option value="home">Home (no equipment)</option></select></div></div>
   <p class="mut">Allergies or medical conditions? Check with a doctor — this app gives general guidance, not medical advice.</p>
   <button style="width:100%">Create my plan</button></form>`;
}
function ring(v, max) {
  const pct = Math.min(1, v / max), r = 52, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 130 130"><circle cx="65" cy="65" r="${r}" fill="none" stroke="#0b1220" stroke-width="12"/>
  <circle cx="65" cy="65" r="${r}" fill="none" stroke="${v>max?'#f87171':'#10b981'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c*pct} ${c}" transform="rotate(-90 65 65)"/>
  <text x="65" y="62" text-anchor="middle" fill="#f1f5f9" font-size="24" font-weight="700">${Math.round(v)}</text>
  <text x="65" y="80" text-anchor="middle" fill="#94a3b8" font-size="11">of ${max} kcal</text></svg>`;
}
const macro = (l, v, m, col) => `<div style="margin:6px 0"><div class="row sp mut"><span>${l}</span><span>${Math.round(v)} / ${m} g</span></div><div class="bar"><i style="width:${Math.min(100,v/m*100)}%;background:${col}"></i></div></div>`;
function weightChart() {
  const w = S.weights.slice(-30); if (w.length < 2) return '<p class="mut">Log at least two weigh-ins to see your trend.</p>';
  const vs = w.map(x => x.kg), lo = Math.min(...vs) - .5, hi = Math.max(...vs) + .5;
  const pts = w.map((x, i) => `${10 + i * 280 / (w.length - 1)},${90 - (x.kg - lo) / (hi - lo) * 80}`).join(' ');
  return `<svg viewBox="0 0 300 100" width="100%"><polyline points="${pts}" fill="none" stroke="#10b981" stroke-width="2.5"/></svg>
  <div class="row sp mut"><span>${w[0].date}: ${w[0].kg} kg</span><span>${w.at(-1).date}: ${w.at(-1).kg} kg</span></div>`;
}
function vToday() {
  const t = targets(S.profile), log = dayLog(), eaten = sum(log, 'cal');
  const wk = S.workoutsDone.filter(d => (Date.now() - new Date(d)) / 864e5 < 7).length;
  const wo = buildWorkout(S.profile)[(new Date().getDay() + 6) % 7];
  return `<h1>Today</h1>
  <div class="card row">${ring(eaten, t.cal)}<div class="grow">${macro('Protein', sum(log,'p'), t.protein, 'var(--p)')}${macro('Carbs', sum(log,'c'), t.carbs, 'var(--c)')}${macro('Fat', sum(log,'f'), t.fat, 'var(--f)')}</div></div>
  <div class="card"><div class="row sp"><b>Food log</b><button class="sm" data-act="addfood">+ Add</button></div>
   ${log.length ? log.map((e, i) => `<div class="meal row sp"><div>${esc(e.name)}<div class="mut">${e.cal} kcal · P${e.p} C${e.c} F${e.f}</div></div><button class="sm sec" data-act="delfood" data-i="${i}">✕</button></div>`).join('') : '<p class="mut">Nothing logged yet.</p>'}
   ${ui.add ? addForm() : ''}</div>
  <div class="card"><b>Today's workout</b> ${wo.rest ? `<p class="mut">Rest day. ${esc(wo.extra)}</p>` : `<p>${wo.name} — ${wo.ex.length} exercises</p>`}
   ${wo.rest ? '' : S.workoutsDone.includes(today()) ? '<p>✅ Done today</p>' : '<button class="sm" data-act="wdone">Mark workout done</button>'}
   <p class="mut">${wk} workout${wk===1?'':'s'} in the last 7 days (goal ${S.profile.days})</p></div>
  <div class="card"><div class="row sp"><b>Weight</b><button class="sm" data-act="weigh">Log weight</button></div>${weightChart()}</div>`;
}
function addForm() {
  const q = (ui.q || '').toLowerCase(), hits = q ? FOODS.filter(f => f[0].toLowerCase().includes(q)).slice(0, 6) : [];
  const f = ui.draft || {};
  return `<hr style="border-color:var(--line)"><label>Search foods</label><input id="fq" value="${esc(ui.q||'')}" placeholder="e.g. dal, omelette, oats">
  ${hits.map(h => `<div class="meal row sp"><span>${h[0]} <span class="mut">(${h[1]}, ${h[2]} kcal)</span></span><button class="sm" data-act="pick" data-n="${FOODS.indexOf(h)}">Add</button></div>`).join('')}
  ${q ? `<button class="sm sec" style="margin-top:6px" data-act="online" ${ui.searching?'disabled':''}>${ui.searching?'Searching…':'🌐 Search online (Open Food Facts)'}</button>` : ''}
  ${(ui.online||[]).map((o, i) => `<div class="meal"><div>${esc(o.name)}${o.brand?` <span class="mut">· ${esc(o.brand)}</span>`:''}<div class="mut">per 100 g: ${o.cal} kcal · P${o.p} C${o.c} F${o.f}</div></div>
   <div class="row" style="margin-top:4px"><input id="g${i}" type="number" value="${o.serv||100}" min="1" style="width:90px"><span class="mut">grams</span><button class="sm" data-act="addon" data-i="${i}">Add</button></div></div>`).join('')}
  ${ui.online && !ui.online.length ? '<p class="mut">No matches online — enter it manually below.</p>' : ''}
  <label>Or enter manually</label><form id="mf"><input name="name" placeholder="Food name" required value="${esc(f.name||'')}">
  <div class="grid2" style="margin-top:6px"><input name="cal" type="number" placeholder="kcal" required value="${f.cal??''}"><input name="p" type="number" placeholder="protein g" value="${f.p??''}"><input name="c" type="number" placeholder="carbs g" value="${f.c??''}"><input name="f" type="number" placeholder="fat g" value="${f.f??''}"></div>
  <div class="row" style="margin-top:8px"><button>Save</button><label class="sm sec" style="margin:0;border:1px solid var(--line);border-radius:10px;padding:10px;cursor:pointer">📷 Estimate from photo<input id="photo" type="file" accept="image/*" hidden></label></div></form>
  ${ui.msg ? `<p class="${ui.err?'err':'mut'}">${esc(ui.msg)}</p>` : ''}`;
}
function vDiet() {
  if (!S.plan) S.plan = buildPlan(S.profile), save();
  const t = targets(S.profile), d = S.plan.days[planDay];
  return `<h1>Diet plan</h1><p class="mut">Target ${t.cal} kcal · ${t.protein}g protein · ${t.carbs}g carbs · ${t.fat}g fat (${S.plan.source})</p>
  <div class="days">${S.plan.days.map((x, i) => `<button class="sm ${i===planDay?'on':''}" data-act="pday" data-i="${i}">${x.day}</button>`).join('')}</div>
  <div class="card">${d.meals.map(m => `<div class="meal row sp"><div><b>${m.type}</b> · ${esc(m.name)}<div class="mut">${esc(m.qty||'')} · ${m.cal} kcal · P${m.p} C${m.c} F${m.f}</div></div><button class="sm sec" data-act="eat" data-t="${m.type}">Log</button></div>`).join('')}
   <div class="mut" style="margin-top:8px">Day total: ${sum(d.meals,'cal')} kcal</div></div>
  <div class="row"><button class="sec grow" data-act="regen">Rebuild (built-in)</button><button class="grow" data-act="aiplan" ${ui.busy?'disabled':''}>${ui.busy?'Generating…':'✨ Generate with AI'}</button></div>
  ${ui.msg ? `<p class="${ui.err?'err':'mut'}">${esc(ui.msg)}</p>` : ''}`;
}
function vWorkout() {
  const w = buildWorkout(S.profile);
  return `<h1>Workout</h1>` + logger(w[(new Date().getDay() + 6) % 7]) + progressCard() + `<h2>Weekly plan <span class="mut">· ${S.profile.days} days · ${S.profile.equipment}</span></h2>` + w.map(d => `<div class="card"><b>${d.day}${d.rest ? '' : ' — ' + d.name}</b>
   ${d.rest ? `<p class="mut">${esc(d.extra)}</p>` : d.ex.map(e => `<div class="meal row sp"><span>${esc(e.n)}</span><span class="mut">${e.sets} × ${e.reps}</span></div>`).join('') + (d.cardio ? `<p class="mut">${d.cardio}</p>` : '')}</div>`).join('');
}
const doneSets = a => (a || []).filter(s => +s[1] > 0);
function lastSets(ex) { // most recent earlier session with data
  const d = Object.keys(S.sets).filter(k => k < today() && doneSets(S.sets[k][ex]).length).sort().pop();
  return d ? doneSets(S.sets[d][ex]) : null;
}
function bestWeight(ex) {
  return Math.max(0, ...Object.values(S.sets).flatMap(day => doneSets(day[ex]).map(s => +s[0] || 0)));
}
function logger(d) {
  if (d.rest) return `<div class="card"><b>Today: rest day</b><p class="mut">${esc(d.extra)}</p></div>`;
  const day = (S.sets[today()] ||= {}), done = S.workoutsDone.includes(today());
  let vol = 0;
  const body = d.ex.map(e => {
    const cur = day[e.n] ||= Array.from({length:+e.sets}, () => ['', '']);
    cur.forEach(s => vol += (+s[0] || 0) * (+s[1] || 0));
    const last = lastSets(e.n), pr = bestWeight(e.n), x = esc(e.n);
    return `<div class="meal"><div class="row sp"><b>${x}</b><span class="mut">target ${e.sets} × ${e.reps}</span></div>
     ${last ? `<div class="mut">Last: ${last.map(s => (+s[0] ? s[0] + 'kg' : 'BW') + '×' + s[1]).join(', ')}${pr ? ` · best ${pr} kg` : ''}</div>` : ''}
     ${cur.map((s, i) => `<div class="row" style="margin:4px 0"><span class="mut" style="width:46px">Set ${i + 1}</span>
       <input type="number" inputmode="decimal" step="0.5" min="0" placeholder="${last?.[i]?.[0] || 'kg'}" value="${s[0]}" data-ex="${x}" data-i="${i}" data-k="0">
       <input type="number" inputmode="numeric" min="0" placeholder="${last?.[i]?.[1] || 'reps'}" value="${s[1]}" data-ex="${x}" data-i="${i}" data-k="1"></div>`).join('')}
     <button class="sm sec" data-act="addset" data-ex="${x}">+ set</button></div>`;
  }).join('');
  return `<div class="card"><div class="row sp"><b>Today — ${d.name}</b>${done ? '<span>✅ Done</span>' : ''}</div>
   <p class="mut">Enter weight (kg, leave blank for bodyweight) and reps. Greyed numbers are your last session.</p>${body}
   ${d.cardio ? `<p class="mut">${d.cardio}</p>` : ''}
   <div class="row sp" style="margin-top:8px"><span class="mut">Volume: ${Math.round(vol)} kg</span>
   <button data-act="wfinish" ${done ? 'disabled' : ''}>${done ? 'Finished' : 'Finish workout'}</button></div></div>`;
}
function progressCard() {
  const names = [...new Set(Object.values(S.sets).flatMap(d => Object.keys(d).filter(k => doneSets(d[k]).length)))].sort();
  if (!names.length) return '';
  const ex = names.includes(ui.progEx) ? ui.progEx : names[0];
  const pts = Object.keys(S.sets).sort().filter(d => doneSets(S.sets[d][ex]).length).map(d => {
    const ss = doneSets(S.sets[d][ex]), weighted = ss.some(s => +s[0] > 0);
    // Epley estimated 1RM for weighted sets; best reps for bodyweight
    const v = weighted ? Math.max(...ss.map(s => +s[0] * (1 + +s[1] / 30))) : Math.max(...ss.map(s => +s[1]));
    return {d, v: Math.round(v * 10) / 10, weighted};
  });
  const unit = pts.at(-1).weighted ? 'kg est. 1RM' : 'best reps';
  let chart = '<p class="mut">Log this exercise in two or more sessions to see a trend.</p>';
  if (pts.length > 1) {
    const vs = pts.map(p => p.v), lo = Math.min(...vs), hi = Math.max(...vs), rng = hi - lo || 1;
    const xy = pts.map((p, i) => [10 + i * 280 / (pts.length - 1), 90 - (p.v - lo) / rng * 75]);
    chart = `<svg viewBox="0 0 300 100" width="100%"><polyline points="${xy.map(p => p.join(',')).join(' ')}" fill="none" stroke="#60a5fa" stroke-width="2.5"/>
      ${xy.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#60a5fa"/>`).join('')}</svg>`;
  }
  const first = pts[0], last = pts.at(-1), diff = Math.round((last.v - first.v) * 10) / 10;
  return `<h2>Strength progress</h2><div class="card"><select id="pex">${names.map(n => `<option ${n === ex ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
   <div style="margin-top:8px">${chart}</div>
   <div class="row sp mut"><span>${pts.length} session${pts.length === 1 ? '' : 's'} · ${unit}</span><span>${first.v} → ${last.v}${pts.length > 1 ? ` (${diff >= 0 ? '+' : ''}${diff})` : ''}</span></div></div>`;
}
function vCoach() {
  return `<h1>AI coach</h1><div class="card chat">${S.chat.length ? S.chat.map(m => `<div class="msg ${m.r==='user'?'u':'a'}">${esc(m.c)}</div>`).join('') : '<p class="mut">Ask about meals, workouts, plateaus, swaps… I know your profile and today\'s log.</p>'}${ui.busy ? '<div class="msg a">…</div>' : ''}</div>
  <form id="cf" class="row"><input name="q" class="grow" placeholder="Ask your coach" autocomplete="off" required><button ${ui.busy?'disabled':''}>Send</button></form>
  ${ui.msg ? `<p class="err">${esc(ui.msg)}</p>` : ''}`;
}
function vProfile() {
  const p = S.profile, t = targets(p);
  return `<h1>Profile</h1><div class="card"><p>${p.age}y · ${p.height} cm · ${p.weight} kg · goal: ${p.goal}</p><p class="mut">Maintenance ${t.tdee} kcal → target ${t.cal} kcal/day</p>
  <button class="sec" data-act="edit">Edit profile & rebuild plans</button></div>
  <div class="card"><b>AI features</b><p class="mut">Pick a provider and add its API key to enable the coach, AI diet plans and photo estimates. Keys are stored only in this browser and sent only to that provider (Anthropic or Google).</p>
  <label>Provider</label><select id="prov"><option value="claude" ${S.provider!=='gemini'?'selected':''}>Claude (Anthropic)</option><option value="gemini" ${S.provider==='gemini'?'selected':''}>Gemini (Google)</option></select>
  <label>Anthropic API key</label><input id="key" type="password" placeholder="sk-ant-..." value="${esc(S.apiKey)}">
  <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="display:block;margin-top:10px"><button type="button" class="sec" style="width:100%">🔑 Get a free Gemini API key ↗</button></a>
  <a href="https://aistudio.google.com/api-keys" target="_blank" rel="noopener" style="display:block;margin-top:8px"><button type="button" class="sec" style="width:100%">🗝️ Manage my API keys ↗</button></a>
  <label>Gemini API key</label><input id="gkey" type="password" placeholder="AIza..." value="${esc(S.geminiKey)}">
  <label>Gemini model</label><input id="gmodel" value="${esc(S.geminiModel)}"><div class="row" style="margin-top:10px"><button data-act="savekey">Save</button><button class="sec" data-act="setuplink">Copy setup link</button></div>
  <p class="mut">Setup link: open it on another device of yours to copy these AI settings there automatically. It contains your key — don't share it.</p></div>
  <div class="card"><button class="sec" data-act="reset">Erase all data</button></div>`;
}

// ---------- events ----------
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-tab],[data-act]'); if (!b) return;
  if (b.dataset.tab) { tab = b.dataset.tab; ui = {}; return render(); }
  const a = b.dataset.act, i = +b.dataset.i;
  if (a === 'addfood') ui.add = !ui.add;
  else if (a === 'pick') { const f = FOODS[+b.dataset.n]; addLog({name:`${f[0]} (${f[1]})`, cal:f[2], p:f[3], c:f[4], f:f[5]}); }
  else if (a === 'addset') { const arr = S.sets[today()][b.dataset.ex]; arr.push(['', '']); save(); }
  else if (a === 'wfinish') { if (!S.workoutsDone.includes(today())) S.workoutsDone.push(today()); save(); }
  else if (a === 'setuplink') {
    if (!S.geminiKey && !S.apiKey) return alert('Save an API key first.');
    const pack = btoa(JSON.stringify({provider:S.provider, geminiKey:S.geminiKey, geminiModel:S.geminiModel, apiKey:S.apiKey}));
    const link = location.origin + location.pathname + '#setup=' + encodeURIComponent(pack);
    try { await navigator.clipboard.writeText(link); alert('Setup link copied. Open it on your other device, then delete it from your messages/notes.'); }
    catch { prompt('Copy this setup link:', link); }
    return;
  }
  else if (a === 'online') return onlineSearch();
  else if (a === 'addon') { const o = ui.online[i], g = Math.max(1, +$('#g' + i).value || 100), k = g / 100;
    addLog({name:`${o.name} (${g} g)`, cal:Math.round(o.cal*k), p:Math.round(o.p*k), c:Math.round(o.c*k), f:Math.round(o.f*k)}); ui.online = null; }
  else if (a === 'delfood') { dayLog().splice(i, 1); save(); }
  else if (a === 'wdone') { S.workoutsDone.push(today()); save(); }
  else if (a === 'weigh') { const v = parseFloat(prompt('Weight today (kg)?')); if (v > 20) { S.weights = S.weights.filter(w => w.date !== today()); S.weights.push({date:today(), kg:v}); S.profile.weight = v; S.plan = null; save(); } }
  else if (a === 'pday') planDay = i;
  else if (a === 'eat') { const m = S.plan.days[planDay].meals.find(x => x.type === b.dataset.t); addLog({name:m.name, cal:m.cal, p:m.p, c:m.c, f:m.f}); alert('Logged to today.'); }
  else if (a === 'regen') { S.plan = buildPlan(S.profile); ui.msg = ''; save(); }
  else if (a === 'aiplan') return aiPlan();
  else if (a === 'savekey') { S.apiKey = $('#key').value.trim(); S.geminiKey = $('#gkey').value.trim(); S.geminiModel = $('#gmodel').value.trim() || 'gemini-3.5-flash-lite'; S.provider = $('#prov').value; save(); alert('Saved.'); return; }
  else if (a === 'edit') ui.editing = true;
  else if (a === 'reset') { if (confirm('Erase everything on this device?')) { localStorage.removeItem('fc_state'); location.reload(); return; } }
  render();
});
function addLog(x) { (S.logs[today()] ||= []).push(x); ui.add = false; ui.q = ''; ui.draft = null; ui.msg = ''; save(); }
document.addEventListener('input', e => {
  if (e.target.id === 'fq') { ui.q = e.target.value; const pos = e.target.selectionStart; render(); const el = $('#fq'); el.focus(); el.setSelectionRange(pos, pos); }
});
document.addEventListener('change', async e => {
  const d = e.target.dataset; // set-logger input: save without re-rendering (keeps keyboard focus)
  if (d && d.ex !== undefined && d.k !== undefined) { S.sets[today()][d.ex][+d.i][+d.k] = e.target.value; save(); return; }
  if (e.target.id === 'pex') { ui.progEx = e.target.value; return render(); }
  if (e.target.id !== 'photo' || !e.target.files[0]) return;
  ui.msg = 'Analysing photo…'; ui.err = false; render();
  try {
    const b64 = await shrink(e.target.files[0]);
    const t = await claude([{role:'user', content:[{type:'image', source:{type:'base64', media_type:'image/jpeg', data:b64}},
      {type:'text', text:'Estimate this meal. Reply with ONLY JSON: {"name":string,"cal":number,"p":number,"c":number,"f":number} (grams for macros, whole portion shown).'}]}], 'You are a nutrition estimator.', 300);
    ui.draft = jsonOf(t); ui.msg = 'Estimate filled in — adjust if needed, then Save.';
  } catch (err) { ui.msg = err.message; ui.err = true; }
  render();
});
document.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'ob') {
    const d = Object.fromEntries(new FormData(f));
    for (const k of ['age','height','weight','days']) d[k] = +d[k];
    S.profile = d; S.plan = null; ui = {};
    if (!S.weights.length) S.weights.push({date:today(), kg:d.weight}); save(); tab = 'today';
  } else if (f.id === 'mf') {
    const d = Object.fromEntries(new FormData(f)); addLog({name:d.name, cal:+d.cal, p:+d.p||0, c:+d.c||0, f:+d.f||0});
  } else if (f.id === 'cf') {
    const q = f.q.value.trim(); if (!q) return;
    S.chat.push({r:'user', c:q}); ui = {busy:true}; render();
    try {
      const log = dayLog(), sys = `You are a friendly, practical fitness and nutrition coach. ${profileText()} Today so far: ${sum(log,'cal')} kcal, ${sum(log,'p')}g protein (${log.map(x=>x.name).join(', ')||'nothing logged'}). Prefer Indian-friendly options when the user's cuisine allows. Be concise. Not medical advice; suggest a doctor for medical issues.`;
      const r = await claude(S.chat.slice(-12).map(m => ({role:m.r, content:m.c})), sys, 700);
      S.chat.push({r:'assistant', c:r}); ui = {};
    } catch (err) { ui = {msg:err.message}; }
    save();
  }
  render();
});
async function onlineSearch() {
  ui.searching = true; ui.msg = ''; render();
  try {
    const url = 'https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=12&fields=product_name,brands,nutriments,serving_quantity&search_terms=' + encodeURIComponent(ui.q);
    const j = await (await fetch(url)).json();
    ui.online = (j.products || []).filter(p => p.product_name && p.nutriments && p.nutriments['energy-kcal_100g'] != null).slice(0, 8).map(p => {
      const n = p.nutriments, r = x => Math.round((+x || 0) * 10) / 10;
      return {name:p.product_name, brand:(p.brands || '').split(',')[0], cal:Math.round(n['energy-kcal_100g']),
        p:r(n.proteins_100g), c:r(n.carbohydrates_100g), f:r(n.fat_100g), serv:Math.round(+p.serving_quantity) || 100};
    });
  } catch (err) { ui.msg = 'Online search failed (check your connection). You can still enter foods manually.'; ui.err = true; }
  ui.searching = false; render();
  const el = $('#fq'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
}
async function aiPlan() {
  ui = {busy:true}; render();
  try {
    const t = await claude([{role:'user', content:`Create a 7-day meal plan (Mon..Sun), each day with Breakfast, Lunch, Dinner, Snack. ${profileText()} Hit the calorie target within ~5%. Reply ONLY JSON: {"days":[{"day":"Mon","meals":[{"type":"Breakfast","name":string,"qty":string,"cal":number,"p":number,"c":number,"f":number}]}]}`}],
      'You are a dietitian. Output valid JSON only, no prose.', 6000);
    const j = jsonOf(t); if (j.days?.length !== 7) throw new Error('AI returned an incomplete plan — try again.');
    S.plan = {source:'AI', days:j.days, created:today()}; ui = {}; save();
  } catch (err) { ui = {msg:err.message, err:true}; }
  render();
}
function shrink(file) {
  return new Promise((res, rej) => { const img = new Image(); img.onload = () => {
    const s = Math.min(1, 1024 / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    res(c.toDataURL('image/jpeg', .8).split(',')[1]); }; img.onerror = rej; img.src = URL.createObjectURL(file); });
}
// Import AI settings from a setup link (#setup=...), then wipe the hash so the key isn't left in the address bar/history
if (location.hash.startsWith('#setup=')) {
  try {
    const d = JSON.parse(atob(decodeURIComponent(location.hash.slice(7))));
    for (const k of ['provider', 'geminiKey', 'geminiModel', 'apiKey']) if (typeof d[k] === 'string' && d[k]) S[k] = d[k];
    save(); setTimeout(() => alert('AI settings imported.'), 300);
  } catch {}
  history.replaceState(null, '', location.pathname + location.search);
}
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
