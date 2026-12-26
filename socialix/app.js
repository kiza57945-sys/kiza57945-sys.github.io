const URL_ = 'https://fdtpsjfuusdemauzpvxt.supabase.co';
const KEY = 'sb_publishable_D2iNJz_8yzJnJhUgLRW8gA_rZb3gm_P';
const sb = supabase.createClient(URL_, KEY);

const AR = {
  ident:'البريد الإلكتروني', pass:'كلمة المرور', login:'تسجيل الدخول', create:'إنشاء حساب جديد', name:'الاسم', signup:'إنشاء الحساب', have:'لديّ حساب بالفعل', lang:'العربية',
  home:'الرئيسية', friends:'الأصدقاء', explore:'استكشف', more:'المزيد', notifs:'الإشعارات', profile:'حسابي', addStory:'أضف قصة', mind:'بم تفكر؟', post:'نشر', newPost:'منشور جديد', photo:'إضافة صورة', share:'مشاركة', comments:'التعليقات', write:'اكتب تعليقاً…', send:'إرسال', del:'حذف', sure:'هل تريد الحذف؟', empty:'لا يوجد شيء هنا بعد', search:'ابحث عن أشخاص…',
  add:'إضافة صديق', sent:'إلغاء الطلب', accept:'قبول', reject:'رفض', unfriend:'إزالة الصديق', requests:'طلبات الصداقة', myFriends:'أصدقاؤك', suggest:'أشخاص قد تعرفهم',
  like:'أعجب بمنشورك', comment:'علّق على منشورك', friend_request:'أرسل لك طلب صداقة', friend_accept:'قبل طلب صداقتك', edit:'تعديل الحساب', bio:'نبذة عنك', save:'حفظ', avatar:'تغيير الصورة', logout:'تسجيل الخروج',
  bad:'البيانات غير صحيحة', badId:'اكتب بريداً صحيحاً', code:'رمز التحقق', setup:'إرسال البريد لم يُضبط بعد', welcome:'أنشئ حسابك', tagline:'انضم إلى Socialix وشارك لحظاتك', pass2:'تأكيد كلمة المرور', match:'كلمتا المرور غير متطابقتين', hint:'8 أحرف على الأقل', weak:'ضعيفة', mid:'متوسطة', strong:'قوية', sentTo:'أرسلنا رمز التحقق إلى', verify:'تأكيد', resend:'إعادة إرسال الرمز', resent:'أرسلنا الرمز من جديد', badCode:'الرمز خطأ أو انتهت صلاحيته', wait:'انتظر قليلاً ثم حاول', mail:'تعذّر إرسال الرمز إلى هذا البريد', short:'كلمة المرور 8 أحرف على الأقل', needName:'اكتب اسمك', exists:'هذا الحساب مسجل بالفعل', err:'حدث خطأ، حاول مرة أخرى', big:'الصورة أكبر من 5 ميجا', copied:'تم نسخ النص', now:'الآن', back:'رجوع'
};
const EN = {
  ident:'Email', pass:'Password', login:'Log in', create:'Create new account', name:'Name', signup:'Sign up', have:'I already have an account', lang:'English',
  home:'Home', friends:'Friends', explore:'Explore', more:'More', notifs:'Notifications', profile:'Profile', addStory:'Add Story', mind:"What's on your mind?", post:'Post', newPost:'New post', photo:'Add photo', share:'Share', comments:'Comments', write:'Write a comment…', send:'Send', del:'Delete', sure:'Delete this?', empty:'Nothing here yet', search:'Search people…',
  add:'Add friend', sent:'Cancel request', accept:'Accept', reject:'Decline', unfriend:'Unfriend', requests:'Friend requests', myFriends:'Your friends', suggest:'People you may know',
  like:'liked your post', comment:'commented on your post', friend_request:'sent you a friend request', friend_accept:'accepted your friend request', edit:'Edit profile', bio:'Bio', save:'Save', avatar:'Change photo', logout:'Log out',
  bad:'Wrong email or password', badId:'Enter a valid email', code:'Verification code', setup:'Email sending is not set up yet', welcome:'Create your account', tagline:'Join Socialix and share your moments', pass2:'Confirm password', match:'Passwords do not match', hint:'At least 8 characters', weak:'Weak', mid:'Medium', strong:'Strong', sentTo:'We sent a code to', verify:'Verify', resend:'Resend code', resent:'Code sent again', badCode:'Wrong or expired code', wait:'Wait a moment and try again', mail:'Could not send a code to this email', short:'Password needs 8+ characters', needName:'Enter your name', exists:'Account already exists', err:'Something went wrong', big:'Image is larger than 5 MB', copied:'Copied', now:'now', back:'Back'
};
let lang = 'ar';
try { lang = localStorage.getItem('lang') || 'ar'; } catch {}
const t = k => (lang === 'ar' ? AR : EN)[k];
const setDir = () => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; };

const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
const I = {
  user:ic('<circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21v-2c0-3 3.5-5 8-5s8 2 8 5v2z" fill="currentColor"/>'),
  mail:ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>'),
  lock:ic('<rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 018 0v3"/>'),
  eye:ic('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  eyeoff:ic('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 3l16 18"/>'),
  login:ic('<path d="M14 3h5a2 2 0 012 2v14a2 2 0 01-2 2h-5M3 12h12M11 8l4 4-4 4"/>'),
  adduser:ic('<circle cx="10" cy="8" r="4"/><path d="M3 21c0-4 3-6 7-6s7 2 7 6M19 7v6M16 10h6"/>'),
  globe:ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
  home:ic('<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="currentColor"/>'),
  friends:ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 5a3.5 3.5 0 010 6.5M18 14c2.5.8 4 3 4 6"/>'),
  compass:ic('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
  grid:ic('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>'),
  search:ic('<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>'),
  bell:ic('<path d="M18 16V10a6 6 0 00-12 0v6l-2 2h16zM10 21h4"/>'),
  plus:ic('<path d="M12 5v14M5 12h14"/>'),
  image:ic('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>'),
  heart:ic('<path d="M12 21S3 15 3 8.5A4.5 4.5 0 0112 6a4.5 4.5 0 019 2.5C21 15 12 21 12 21z"/>'),
  chat:ic('<path d="M21 12a8 8 0 01-11.5 7.2L3 21l1.8-6A8 8 0 1121 12z"/>'),
  share:ic('<path d="M14 5l7 7-7 7v-4c-6 0-9 2-11 5 0-6 3-11 11-11z"/>'),
  trash:ic('<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>'),
  check:ic('<path d="M12 2l2.6 2 3.3-.1 1 3.100 2.7 1.9-1.100 3.100 1.100 3.100-2.700 1.900-1 3.100-3.300-.1L12 22l-2.6-2-3.3.1-1-3.100-2.700-1.900L3.500 12 2.400 8.900 5.100 7l1-3.100 3.300.1z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
};
const DECO = `<svg class="deco" viewBox="0 0 400 800" preserveAspectRatio="none" style="stroke:none">
<defs><linearGradient id="a" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f74ff"/><stop offset=".55" stop-color="#0a1f5c"/><stop offset="1" stop-color="#040a1c"/></linearGradient></defs>
<path fill="url(#a)" opacity=".5" d="M0 0H150C130 60 50 70 0 120Z"/><path fill="url(#a)" d="M400 250C250 265 190 350 0 355V440C160 360 300 380 400 300Z" opacity=".75"/>
<g fill="#12358c" opacity=".55"><circle cx="355" cy="185" r="33"/><path d="M305 270c0-70 100-75 100-10v10z"/><circle cx="52" cy="245" r="22"/><path d="M5 345c0-90 95-90 95-30L5 350z"/></g>
<path fill="url(#a)" d="M0 750C90 755 150 810 240 785S350 740 400 725V800H0Z"/></svg>`;

let me, profile, tab = 'home', unread = 0;
const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('show'); clearTimeout(e.t); e.t = setTimeout(() => e.classList.remove('show'), 2600); };
const run = async q => { const { data, error } = await q; if (error) { console.error(error); toast(t('err')); throw error; } return data; };
const av = p => p?.avatar_url ? `<img class="av" src="${esc(p.avatar_url)}" alt="">` : `<span class="av">${esc((p?.name || '?')[0])}</span>`;
const who = p => `<span class="who">${esc(p.name)}${p.verified ? I.check : ''}</span>`;
const ago = d => { const s = (Date.now() - new Date(d)) / 1000; if (s < 60) return t('now'); const f = new Intl.RelativeTimeFormat(lang, { numeric:'auto', style:'short' }); return s < 3600 ? f.format(-Math.floor(s/60), 'minute') : s < 86400 ? f.format(-Math.floor(s/3600), 'hour') : f.format(-Math.floor(s/86400), 'day'); };

/* ---------- auth ---------- */
const toEmail = v => { v = v.trim().toLowerCase(); return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? v : null; };
const sendCode = async (email, password, name = '') => {
  const r = await fetch(`${URL_}/functions/v1/signup`, { method:'POST', headers:{ 'Content-Type':'application/json', apikey:KEY }, body:JSON.stringify({ email, password, name }) });
  const j = await r.json().catch(() => ({}));
  if (r.ok) return true;
  toast(t(['setup', 'wait', 'exists', 'mail', 'short'].includes(j.error) ? j.error : 'err'));
  return false;
};

function verify(email, password) {
  setDir();
  app.innerHTML = `${DECO}<form class="auth" novalidate>
    <div class="hero"><img src="logo.png" alt=""><h1 class="brand">Social<b>ix</b></h1></div>
    <p class="mute" style="text-align:center;margin-bottom:18px">${t('sentTo')}<br><bdi>${esc(email)}</bdi></p>
    <label class="field">${I.lock}<input id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="${t('code')}"></label>
    <button class="primary">${t('verify')}</button>
    <button type="button" id="again" style="margin:22px 0">${t('resend')}</button>
    <button type="button" class="ghost" data-a="mode" data-s="">${t('back')}</button>
  </form>`;
  app.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const token = $('#otp').value.replace(/[٠-٩]/g, c => c.charCodeAt(0) - 1632).replace(/\D/g, ''), btn = e.target.querySelector('.primary');
    if (!token) return;
    btn.disabled = true;
    try {
      const { error } = await sb.auth.verifyOtp({ email, token, type:'email' });
      if (error) return toast(t(error.status === 429 ? 'wait' : 'badCode'));
      await sb.auth.updateUser({ password });
      await start();
    } catch { toast(t('err')); } finally { btn.disabled = false; }
  };
  $('#again').onclick = async () => { try { if (await sendCode(email, password)) toast(t('resent')); } catch { toast(t('err')); } };
}

function auth(signup = false) {
  setDir();
  app.innerHTML = `${DECO}<form class="auth ${signup ? 'lux' : ''}" novalidate>
    <button type="button" class="lang" data-a="lang">${I.globe}${t('lang')} ▾</button>
    <div class="hero"><img src="logo.png" alt=""><h1 class="brand">Social<b>ix</b></h1></div>
    ${signup ? `<div class="glass"><h2>${t('welcome')}</h2><p class="sub">${t('tagline')}</p>` : ''}
    ${signup ? `<label class="field">${I.user}<input id="nm" maxlength="60" placeholder="${t('name')}" autocomplete="name"></label>` : ''}
    <label class="field">${I.mail}<input id="id" type="email" dir="auto" placeholder="${t('ident')}" autocomplete="username"></label>
    <label class="field">${I.lock}<input id="pw" type="password" placeholder="${t('pass')}" autocomplete="${signup ? 'new-password' : 'current-password'}"><button type="button" data-a="eye">${I.eyeoff}</button></label>
    ${signup ? `<div class="meter" id="meter"><i></i><i></i><i></i><small>${t('hint')}</small></div>
    <label class="field">${I.lock}<input id="pw2" type="password" placeholder="${t('pass2')}" autocomplete="new-password"></label>` : ''}
    <button class="primary">${signup ? I.adduser + t('signup') : I.login + t('login')}</button>
    ${signup ? '</div>' : ''}<div style="height:20px"></div>
    <button type="button" class="ghost" data-a="mode" data-s="${signup ? '' : 1}">${signup ? t('have') : I.adduser + t('create')}</button>
  </form>`;
  app.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const email = toEmail($('#id').value), password = $('#pw').value, btn = e.target.querySelector('.primary');
    if (!email) return toast(t('badId'));
    if (signup && !$('#nm').value.trim()) return toast(t('needName'));
    if (password.length < (signup ? 8 : 1)) return toast(t(signup ? 'short' : 'bad'));
    if (signup && password !== $('#pw2').value) return toast(t('match'));
    btn.disabled = true;
    try {
      if (signup) {
        if (await sendCode(email, password, $('#nm').value.trim())) verify(email, password);
        return;
      }
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error?.code === 'email_not_confirmed') {
        await sendCode(email, password);
        return verify(email, password);
      }
      if (error) return toast(t(error.code === 'invalid_credentials' ? 'bad' : 'err'));
      await start();
    } catch { toast(t('err')); } finally { btn.disabled = false; }
  };
}

/* ---------- shell ---------- */
async function start() {
  const { data:{ session } } = await sb.auth.getSession();
  if (!session) return auth();
  me = session.user.id;
  try { profile = await run(sb.from('profiles').select('*').eq('id', me).single()); }
  catch { await sb.auth.signOut(); return auth(); }
  go('home');
}

async function go(to, arg) {
  tab = to; setDir(); document.querySelector('.sheet')?.remove();
  const { count } = await sb.from('notifications').select('id', { count:'exact', head:true }).eq('read', false);
  unread = count || 0;
  const bell = unread ? `<em>${unread > 99 ? '99+' : unread}</em>` : '';
  const item = (id, icon, label, extra = '') => `<button class="${tab === id ? 'on' : ''}" data-a="go" data-to="${id}"><span class="badge">${icon}${extra}</span>${label}</button>`;
  const title = { friends:t('friends'), explore:t('explore'), notifs:t('notifs'), profile:t('profile') }[tab];
  app.innerHTML = `<header><div class="top">${title ? `<h2>${title}</h2>` : '<h1 class="brand">Social<b>ix</b></h1>'}
    <button data-a="go" data-to="explore" aria-label="${t('search')}">${I.search}</button><button class="badge" data-a="go" data-to="notifs" aria-label="${t('notifs')}">${I.bell}${bell}</button></div>
    <div class="tabs">${item('home', I.home, t('home'))}${item('friends', I.friends, t('friends'))}${item('explore', I.compass, t('explore'))}${item('profile', I.grid, t('more'))}</div></header>
    <main><div class="empty"><span class="spin" style="display:inline-block;margin:0"></span></div></main>
    <nav>${item('home', I.home, t('home'))}${item('friends', I.friends, t('friends'))}<button class="plus" data-a="compose" aria-label="${t('newPost')}"><span>${I.plus}</span></button>${item('notifs', I.bell, t('notifs'), bell)}${item('profile', I.user, t('profile'))}</nav>`;
  scrollTo(0, 0);
  const main = app.querySelector('main');
  const html = await views[to](arg);
  if (main.isConnected) main.innerHTML = html;
}
const refresh = () => go(tab, tab === 'profile' ? viewing : undefined);

/* ---------- views ---------- */
const POST = '*, author:profiles!posts_user_id_fkey(*), likes(user_id), comments(count)';
const postCard = p => {
  const mine = p.likes.some(l => l.user_id === me);
  return `<article class="card" data-id="${p.id}"><div class="row"><button data-a="user" data-u="${p.user_id}">${av(p.author)}</button><div class="grow">${who(p.author)}<small>${ago(p.created_at)}</small></div>
    ${p.user_id === me ? `<button data-a="delpost" aria-label="${t('del')}">${I.trash}</button>` : ''}</div>
    ${p.body ? `<div class="text" dir="auto">${esc(p.body)}</div>` : ''}${p.image_url ? `<img class="pimg" src="${esc(p.image_url)}" alt="" loading="lazy">` : ''}
    <div class="acts"><button data-a="like" class="${mine ? 'liked' : ''}">${I.heart}<span>${p.likes.length}</span></button><button data-a="comments">${I.chat}<span>${p.comments[0]?.count || 0}</span></button><button data-a="share">${I.share}${t('share')}</button></div></article>`;
};
const feed = posts => posts.length ? posts.map(postCard).join('') : `<div class="empty">${t('empty')}</div>`;

let stories = [], viewing;
const relations = async () => {
  const rows = await run(sb.from('friendships').select('*, a:profiles!friendships_requester_fkey(*), b:profiles!friendships_addressee_fkey(*)'));
  return new Map(rows.map(r => [r.requester === me ? r.addressee : r.requester, { ...r, other: r.requester === me ? r.b : r.a }]));
};
const friendBtns = (id, r) =>
  !r ? `<button class="btn" data-a="add" data-u="${id}">${t('add')}</button>`
  : r.status === 'accepted' ? `<button class="btn alt" data-a="remove" data-u="${id}">${t('unfriend')}</button>`
  : r.requester === me ? `<button class="btn alt" data-a="remove" data-u="${id}">${t('sent')}</button>`
  : `<button class="btn" data-a="accept" data-u="${id}">${t('accept')}</button> <button class="btn alt" data-a="remove" data-u="${id}">${t('reject')}</button>`;
const person = (p, r) => `<div class="card row"><button data-a="user" data-u="${p.id}">${av(p)}</button><button class="grow" data-a="user" data-u="${p.id}">${who(p)}<small dir="auto">${esc(p.bio)}</small></button>${friendBtns(p.id, r)}</div>`;

const views = {
  async home() {
    const [posts, st] = await Promise.all([
      run(sb.from('posts').select(POST).order('created_at', { ascending:false }).limit(50)),
      run(sb.from('stories').select('*, author:profiles!stories_user_id_fkey(*)').gt('created_at', new Date(Date.now() - 864e5).toISOString()).order('created_at', { ascending:false }).limit(60))
    ]);
    stories = st;
    return `<div class="stories"><button data-a="addstory"><span class="ring add">${I.plus}</span><span class="t">${t('addStory')}</span></button>
      ${st.map((s, i) => `<button data-a="story" data-i="${i}"><span class="ring">${av(s.author)}</span><span class="t">${esc(s.author.name)}</span></button>`).join('')}</div>
      <button class="card row" style="width:100%" data-a="compose">${av(profile)}<span class="grow mute">${t('mind')}</span>${I.image}</button>${feed(posts)}`;
  },
  async friends() {
    const rel = [...(await relations()).values()];
    const req = rel.filter(r => r.status === 'pending' && r.addressee === me);
    const fr = rel.filter(r => r.status === 'accepted');
    return `${req.length ? `<h3>${t('requests')}</h3>${req.map(r => person(r.other, r)).join('')}` : ''}<h3>${t('myFriends')}</h3>${fr.length ? fr.map(r => person(r.other, r)).join('') : `<div class="empty">${t('empty')}</div>`}`;
  },
  async explore() {
    return `<input class="input" id="q" placeholder="${t('search')}"><div id="results">${await people('')}</div>`;
  },
  async notifs() {
    const n = await run(sb.from('notifications').select('*, actor:profiles!notifications_actor_id_fkey(*)').order('created_at', { ascending:false }).limit(50));
    if (unread) sb.from('notifications').update({ read:true }).eq('read', false).then(() => {});
    return n.length ? n.map(x => `<button class="card row" style="width:100%" data-a="${x.post_id ? 'open' : 'user'}" data-u="${x.actor_id}" data-p="${x.post_id || ''}">${av(x.actor)}<span class="grow"><b>${esc(x.actor.name)}</b> ${t(x.kind)}<br><small>${ago(x.created_at)}</small></span>${x.read ? '' : '<b style="color:var(--blue)">●</b>'}</button>`).join('') : `<div class="empty">${t('empty')}</div>`;
  },
  async profile(id = me) {
    viewing = id;
    const [p, posts, rel] = await Promise.all([
      run(sb.from('profiles').select('*').eq('id', id).single()),
      run(sb.from('posts').select(POST).eq('user_id', id).order('created_at', { ascending:false }).limit(50)),
      relations()
    ]);
    return `<div class="profile">${av(p)}${who(p)}<p class="text mute" dir="auto">${esc(p.bio)}</p>
      ${id === me ? `<button class="btn" data-a="edit">${t('edit')}</button> <button class="btn alt" data-a="lang">${lang === 'ar' ? 'English' : 'العربية'}</button> <button class="btn alt" data-a="logout">${t('logout')}</button>` : friendBtns(id, rel.get(id))}</div>${feed(posts)}`;
  }
};
async function people(q) {
  let query = sb.from('profiles').select('*').neq('id', me).order('created_at', { ascending:false }).limit(30);
  if (q) query = query.ilike('name', `%${q.replace(/[%_\\]/g, '\\$&')}%`);
  const [list, rel] = await Promise.all([run(query), relations()]);
  return list.length ? list.map(p => person(p, rel.get(p.id))).join('') : `<div class="empty">${t('empty')}</div>`;
}

/* ---------- sheets & uploads ---------- */
function sheet(html) {
  document.querySelector('.sheet')?.remove();
  const s = document.createElement('div');
  s.className = 'sheet'; s.innerHTML = `<div>${html}</div>`;
  s.onclick = e => { if (e.target === s) s.remove(); };
  app.append(s); return s;
}
const pick = () => new Promise(res => {
  const f = $('#file'); f.value = '';
  f.onchange = () => { const x = f.files[0]; if (x && x.size > 5242880) { toast(t('big')); return res(null); } res(x || null); };
  f.oncancel = () => res(null);
  f.click();
});
async function upload(file) {
  const ext = { 'image/png':'png', 'image/webp':'webp', 'image/gif':'gif' }[file.type] || 'jpg';
  const path = `${me}/${crypto.randomUUID()}.${ext}`;
  await run(sb.storage.from('media').upload(path, file, { contentType:file.type }));
  return sb.storage.from('media').getPublicUrl(path).data.publicUrl;
}

function compose() {
  let file = null;
  const s = sheet(`<h3>${t('newPost')}</h3><textarea class="input" maxlength="5000" placeholder="${t('mind')}" dir="auto"></textarea><div class="row" style="margin-top:12px"><button class="btn alt" id="ph">${t('photo')}</button><span class="grow mute" id="fn" dir="auto"></span><button class="btn" id="pub">${t('post')}</button></div>`);
  s.querySelector('#ph').onclick = async () => { file = await pick(); s.querySelector('#fn').textContent = file?.name || ''; };
  s.querySelector('#pub').onclick = async e => {
    const body = s.querySelector('textarea').value.trim();
    if (!body && !file) return;
    e.target.disabled = true;
    try { await run(sb.from('posts').insert({ body, image_url: file ? await upload(file) : null })); s.remove(); go('home'); }
    catch { e.target.disabled = false; }
  };
}

async function comments(post) {
  const list = await run(sb.from('comments').select('*, author:profiles!comments_user_id_fkey(*)').eq('post_id', post).order('created_at').limit(200));
  const s = sheet(`<h3>${t('comments')}</h3>${list.map(c => `<div class="card row">${av(c.author)}<div class="grow">${who(c.author)}<div class="text" dir="auto" style="margin:2px 0">${esc(c.body)}</div><small>${ago(c.created_at)}</small></div></div>`).join('') || `<div class="empty">${t('empty')}</div>`}
    <form class="row"><input class="input grow" maxlength="1000" placeholder="${t('write')}" dir="auto"><button class="btn" style="margin-top:10px">${t('send')}</button></form>`);
  s.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const body = e.target.querySelector('input').value.trim(), btn = e.target.querySelector('button');
    if (!body || btn.disabled) return;
    btn.disabled = true;
    try {
      await run(sb.from('comments').insert({ post_id:post, body }));
      const n = document.querySelector(`main article[data-id="${post}"] [data-a=comments] span`);
      if (n) n.textContent = list.length + 1;
      await comments(post);
    } catch { btn.disabled = false; }
  };
}

function editProfile() {
  let avatar = profile.avatar_url;
  const s = sheet(`<h3>${t('edit')}</h3><input class="input" id="en" maxlength="60" value="${esc(profile.name)}" placeholder="${t('name')}"><textarea class="input" id="eb" maxlength="300" placeholder="${t('bio')}" dir="auto">${esc(profile.bio)}</textarea><div class="row" style="margin-top:12px"><button class="btn alt" id="ea">${t('avatar')}</button><span class="grow"></span><button class="btn" id="es">${t('save')}</button></div>`);
  s.querySelector('#ea').onclick = async e => { const f = await pick(); if (!f) return; avatar = await upload(f); e.target.textContent = '✓ ' + t('avatar'); };
  s.querySelector('#es').onclick = async () => {
    const name = s.querySelector('#en').value.trim();
    if (!name) return toast(t('needName'));
    profile = await run(sb.from('profiles').update({ name, bio:s.querySelector('#eb').value.trim(), avatar_url:avatar }).eq('id', me).select().single());
    s.remove(); go('profile');
  };
}

function viewStory(i) {
  const s = stories[i], v = document.createElement('div');
  v.className = 'viewer';
  v.innerHTML = `<img src="${esc(s.image_url)}" alt=""><div class="row">${av(s.author)}<div class="grow">${who(s.author)}<small>${ago(s.created_at)}</small></div>${s.user_id === me ? `<button id="ds">${I.trash}</button>` : ''}<button id="cl" style="font-size:28px">✕</button></div>`;
  app.append(v);
  v.querySelector('#cl').onclick = () => v.remove();
  v.querySelector('#ds')?.addEventListener('click', async () => { if (!confirm(t('sure'))) return; await run(sb.from('stories').delete().eq('id', s.id)); v.remove(); go('home'); });
}

/* ---------- actions ---------- */
const actions = {
  lang() { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('lang', lang); } catch {} me ? go(tab) : auth(); },
  eye(el) { const p = $('#pw'); p.type = p.type === 'password' ? 'text' : 'password'; if ($('#pw2')) $('#pw2').type = p.type; el.innerHTML = p.type === 'password' ? I.eyeoff : I.eye; },
  mode(el) { auth(!!el.dataset.s); },
  go(el) { return go(el.dataset.to); },
  user(el) { return go('profile', el.dataset.u); },
  compose, edit: editProfile,
  async logout() { await sb.auth.signOut(); me = profile = null; auth(); },
  async addstory() { const f = await pick(); if (!f) return; await run(sb.from('stories').insert({ image_url: await upload(f) })); go('home'); },
  story(el) { viewStory(+el.dataset.i); },
  async like(el) {
    const post = el.closest('article').dataset.id, on = el.classList.contains('liked'), n = el.querySelector('span');
    el.disabled = true;
    try {
      await run(on ? sb.from('likes').delete().eq('post_id', post).eq('user_id', me) : sb.from('likes').insert({ post_id:+post }));
      el.classList.toggle('liked'); n.textContent = +n.textContent + (on ? -1 : 1);
    } finally { el.disabled = false; }
  },
  comments(el) { return comments(+el.closest('article').dataset.id); },
  async share(el) {
    const a = el.closest('article'), text = a.querySelector('.text')?.textContent || a.querySelector('.pimg')?.src;
    try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast(t('copied')); } } catch {}
  },
  async delpost(el) { if (!confirm(t('sure'))) return; const a = el.closest('article'); await run(sb.from('posts').delete().eq('id', a.dataset.id)); a.remove(); },
  async open(el) {
    const p = await run(sb.from('posts').select(POST).eq('id', el.dataset.p).single());
    app.querySelector('main').innerHTML = `<button class="btn alt" data-a="go" data-to="notifs">${t('back')}</button>${postCard(p)}`;
  },
  async add(el) { await run(sb.from('friendships').insert({ addressee:el.dataset.u })); refresh(); },
  async accept(el) { await run(sb.from('friendships').update({ status:'accepted' }).eq('requester', el.dataset.u).eq('addressee', me)); refresh(); },
  async remove(el) { const u = el.dataset.u; await run(sb.from('friendships').delete().or(`and(requester.eq.${me},addressee.eq.${u}),and(requester.eq.${u},addressee.eq.${me})`)); refresh(); }
};
app.addEventListener('click', async e => {
  const el = e.target.closest('[data-a]');
  if (!el || el.busy) return;
  el.busy = true;
  try { await actions[el.dataset.a](el); } catch (err) { console.error(err); } finally { el.busy = false; }
});
let timer;
app.addEventListener('input', e => {
  const m = $('#meter');
  if (e.target.id === 'pw' && m) {
    const v = e.target.value;
    const n = !v ? 0 : v.length < 8 ? 1 : (v.length >= 12) + /\d/.test(v) + /[^\p{L}\d]/u.test(v) >= 2 ? 3 : 2;
    m.dataset.n = n;
    m.querySelector('small').textContent = t(['hint', 'weak', 'mid', 'strong'][n]);
  }
  if (e.target.id !== 'q') return;
  clearTimeout(timer);
  timer = setTimeout(async () => { const q = e.target.value.trim(), html = await people(q); const r = $('#results'); if (r && e.target.value.trim() === q) r.innerHTML = html; }, 300);
});

setTimeout(() => start().catch(() => auth()), 700);
