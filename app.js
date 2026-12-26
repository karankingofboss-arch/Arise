import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, onSnapshot, query, orderBy, serverTimestamp, arrayUnion, arrayRemove } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const app = initializeApp({
  apiKey: 'AIzaSyAM-EIe5dG5A-PIR9H11_OGGJxc_6dR3S4',
  authDomain: 'arise-cd414.firebaseapp.com',
  projectId: 'arise-cd414',
  storageBucket: 'arise-cd414.firebasestorage.app',
  messagingSenderId: '823932973208',
  appId: '1:823932973208:web:db284e2b161875e4fb60ed'
});
const auth = getAuth(app), db = getFirestore(app);
const $ = id => document.getElementById(id);
$('lerr').textContent = 'Ready. Login karo.';
const OWNER = 'god father';
let me = null, my = {}, peer = null, peerData = {}, unMsgs = null, started = false, pendingName = '';

function show(id){ document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id)); }
function el(tag, cls, text){ const e = document.createElement(tag); if(cls) e.className = cls; if(text !== undefined) e.textContent = text; return e; }
function avatar(e, u){ const p = u.photo || ''; e.style.backgroundImage = p.startsWith('data:image') ? `url("${p}")` : ''; e.textContent = p ? '' : (u.nick || u.username || '?')[0].toUpperCase(); }
function sheet(items){
  const b = $('sheetbody'); b.textContent = '';
  items.forEach(([label, fn]) => { const x = el('button', '', label); x.onclick = () => { $('sheet').classList.remove('show'); fn(); }; b.append(x); });
  $('sheet').classList.add('show');
}
$('sheet').onclick = e => { if(e.target === $('sheet')) $('sheet').classList.remove('show'); };
document.querySelectorAll('.back').forEach(b => b.onclick = () => show('home'));
const fail = e => alert('Error: ' + (e.code || e.message));
window.addEventListener('unhandledrejection', e => fail(e.reason || {}));

/* LOGIN */
const toEmail = u => u.replace(/[^a-z0-9._]/g, '') + '@arise.app';
$('lbtn').onclick = async () => {
  const u = $('lu').value.trim().toLowerCase(), p = $('lp').value;
  if(!/^[a-z0-9_. ]{3,20}$/.test(u) || p.length < 6){ $('lerr').textContent = 'Username 3-20 letters, password 6 se zyada'; return; }
  $('lerr').textContent = 'Wait...';
  pendingName = u;
  localStorage.setItem('arise_user', u);
  try { await signInWithEmailAndPassword(auth, toEmail(u), p); }
  catch(e){
    try { await createUserWithEmailAndPassword(auth, toEmail(u), p); }
    catch(e2){ $('lerr').textContent = e2.code === 'auth/email-already-in-use' ? 'Password galat hai' : 'Error: ' + e2.code; }
  }
};
$('outbtn').onclick = async () => { await signOut(auth); localStorage.removeItem('arise_user'); location.reload(); };

onAuthStateChanged(auth, async user => {
  if(!user || started) return;
  try {
    me = localStorage.getItem('arise_user') || pendingName || user.email.split('@')[0];
    const ref = doc(db, 'users', me), snap = await getDoc(ref);
    if(!snap.exists()) await setDoc(ref, { username: me, nick: me, uid: user.uid, blocked: false, photo: '', friends: [], blockedUsers: [], createdAt: serverTimestamp() });
    started = true;
    onSnapshot(ref, s => {
      my = s.data() || {};
      if(my.blocked){ alert('Account blocked'); signOut(auth).then(() => location.reload()); return; }
      avatar($('myav'), my); avatar($('pav'), my);
      $('nickin').value = my.nick || me; $('uid').textContent = me;
      renderFriends();
    }, fail);
    listenCalls();
    $('ownerbtn').style.display = me === OWNER ? '' : 'none';
    show('home');
  } catch(e){ $('lerr').textContent = 'Database error: ' + (e.code || e.message); }
});

/* FRIENDS */
let renderNo = 0;
async function renderFriends(){
  const n = ++renderNo;
  const all = await Promise.all((my.friends || []).map(f => getDoc(doc(db, 'users', f))));
  if(n !== renderNo) return;
  $('clist').textContent = '';
  all.filter(s => s.exists()).forEach(s => {
    const u = s.data(), c = el('div', 'card'), a = el('div', 'avatar'), g = el('div', 'grow');
    avatar(a, u); g.append(el('b', '', u.nick || u.username), el('div', 'sub', '@' + u.username));
    c.append(a, g); c.onclick = () => openChat(u); $('clist').append(c);
  });
}
$('addbtn').onclick = async () => {
  const u = $('search').value.trim().toLowerCase();
  if(!u || u === me || u.includes('/')) return;
  const s = await getDoc(doc(db, 'users', u));
  if(!s.exists()){ $('serr').textContent = 'User nahi mila'; return; }
  $('serr').textContent = ''; $('search').value = '';
  await updateDoc(doc(db, 'users', me), { friends: arrayUnion(u) });
  await updateDoc(doc(db, 'users', u), { friends: arrayUnion(me) });
};

/* CHAT */
const chatId = () => [me, peer].sort().join('__');
const msgsRef = () => collection(db, 'chats', chatId(), 'messages');
function openChat(u){
  peer = u.username; peerData = u;
  avatar($('cav'), u); $('cname').textContent = u.nick || u.username;
  $('msgs').style.backgroundImage = localStorage.getItem('bg_' + chatId()) || '';
  show('chatscr');
  if(unMsgs) unMsgs();
  let first = true;
  unMsgs = onSnapshot(query(msgsRef(), orderBy('at')), snap => {
    $('msgs').textContent = '';
    snap.forEach(d => drawMsg(d.id, d.data()));
    $('msgs').scrollTop = $('msgs').scrollHeight;
    if(!first && document.hidden && window.Notification?.permission === 'granted' && snap.docChanges().some(c => c.type === 'added' && c.doc.data().from !== me))
      new Notification('Arise', { body: 'Naya message' });
    first = false;
  }, fail);
}
function drawMsg(id, m){
  if((m.hidden || []).includes(me)) return;
  const d = el('div', 'msg ' + (m.from === me ? 'me' : 'them'));
  if(m.type === 'image'){ const i = el('img'); i.src = m.data; d.append(i); }
  else if(m.type === 'audio'){ const a = el('audio'); a.controls = true; a.src = m.data; d.append(a); }
  else d.append(el('span', '', m.text));
  const time = m.at ? m.at.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
  d.append(el('small', '', (m.react || '') + ' ' + time));
  let t;
  const hold = () => {
    const ref = doc(msgsRef(), id);
    const items = ['\u2764\uFE0F','\uD83D\uDE02','\uD83D\uDC4D','\uD83D\uDE4F'].map(r => [r, () => updateDoc(ref, { react: r })]);
    if(m.text) items.push(['Copy', () => navigator.clipboard.writeText(m.text)]);
    items.push(['Delete for me', () => updateDoc(ref, { hidden: arrayUnion(me) })]);
    if(m.from === me) items.push(['Delete for everyone', () => deleteDoc(ref)]);
    sheet(items);
  };
  d.onpointerdown = () => t = setTimeout(hold, 500);
  d.onpointerup = d.onpointerleave = d.onpointercancel = () => clearTimeout(t);
  d.oncontextmenu = e => e.preventDefault();
  $('msgs').append(d);
}
async function send(data){
  const s = await getDoc(doc(db, 'users', peer));
  if((s.data().blockedUsers || []).includes(me) || (my.blockedUsers || []).includes(peer)){ alert('Blocked hai'); return; }
  await addDoc(msgsRef(), { from: me, at: serverTimestamp(), ...data });
}
$('sendbtn').onclick = () => { const t = $('msgin').value.trim(); if(!t) return; $('msgin').value = ''; send({ type: 'text', text: t }); };
$('msgin').onkeydown = e => { if(e.key === 'Enter') $('sendbtn').click(); };
$('cback').onclick = () => { if(unMsgs) unMsgs(); unMsgs = null; show('home'); };

function shrink(file, max){
  return new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => { const r = Math.min(1, max / Math.max(i.width, i.height)), c = el('canvas'); c.width = i.width * r; c.height = i.height * r; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .7)); };
    i.onerror = no; i.src = URL.createObjectURL(file);
  });
}
function pick(input, fn){ $(input).onchange = async () => { const f = $(input).files[0]; $(input).value = ''; if(f) fn(f); }; }
$('imgbtn').onclick = () => $('imgfile').click();
pick('imgfile', async f => send({ type: 'image', data: await shrink(f, 900) }));
pick('dpfile', async f => updateDoc(doc(db, 'users', me), { photo: await shrink(f, 300) }));
pick('bgfile', async f => {
  const v = `url("${await shrink(f, 900)}")`;
  $('msgs').style.backgroundImage = v;
  try { localStorage.setItem('bg_' + chatId(), v); } catch(e){}
});

/* VOICE MESSAGE: tap to start, tap again to send */
let rec = null;
$('micbtn').onclick = async () => {
  if(rec){ rec.stop(); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), parts = [], to = peer;
    rec = new MediaRecorder(stream, { audioBitsPerSecond: 24000 });
    rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach(t => t.stop()); $('micbtn').textContent = '\uD83C\uDF99'; const type = rec.mimeType; rec = null;
      const fr = new FileReader();
      fr.onload = () => { if(to === peer) send({ type: 'audio', data: fr.result }); };
      fr.readAsDataURL(new Blob(parts, { type }));
    };
    rec.start(); $('micbtn').textContent = '\u23F9';
    const r = rec; setTimeout(() => { if(r.state === 'recording') r.stop(); }, 60000);
  } catch(e){ alert('Mic permission nahi mili'); }
};

$('cmore').onclick = () => {
  const blocked = (my.blockedUsers || []).includes(peer);
  sheet([
    [blocked ? 'Unblock' : 'Block', () => updateDoc(doc(db, 'users', me), { blockedUsers: (blocked ? arrayRemove : arrayUnion)(peer) })],
    ['Clear chat (mere liye)', async () => { const s = await getDocs(msgsRef()); s.forEach(d => updateDoc(d.ref, { hidden: arrayUnion(me) })); }],
    ['Theme photo', () => $('bgfile').click()],
    ['Default theme', () => { localStorage.removeItem('bg_' + chatId()); $('msgs').style.backgroundImage = ''; }]
  ]);
};

/* SETTINGS */
$('tset').onclick = () => { $('nstate').textContent = window.Notification ? Notification.permission : 'Is phone app mein support nahi'; show('settings'); };
$('myav').onclick = () => $('tset').click();
$('nicksave').onclick = () => updateDoc(doc(db, 'users', me), { nick: $('nickin').value.trim() || me });
if(localStorage.getItem('arise_light')) document.body.classList.add('light');
$('darkbtn').onclick = () => localStorage.setItem('arise_light', document.body.classList.toggle('light') ? '1' : '');
$('notifbtn').onclick = async () => { if(window.Notification) $('nstate').textContent = await Notification.requestPermission(); };

/* OWNER */
$('ownerbtn').onclick = async () => {
  show('owner'); $('olist').textContent = '';
  (await getDocs(collection(db, 'users'))).forEach(s => {
    const u = s.data(), c = el('div', 'card'), b = el('button', 'iconbtn', u.blocked ? 'Unblock' : 'Block');
    b.onclick = async () => { await updateDoc(s.ref, { blocked: !u.blocked }); $('ownerbtn').click(); };
    c.append(el('div', 'grow', s.id)); if(s.id !== me) c.append(b); $('olist').append(c);
  });
};

/* CALLS (WebRTC) */
let pc = null, local = null, callRef = null, incoming = null, unCall = [];
const stun = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
async function setup(video, mine, theirs){
  local = await navigator.mediaDevices.getUserMedia({ audio: true, video });
  $('localv').srcObject = local;
  pc = new RTCPeerConnection(stun);
  local.getTracks().forEach(t => pc.addTrack(t, local));
  pc.ontrack = e => { $('remotev').srcObject = e.streams[0]; $('callstate').textContent = 'Connected'; };
  const ref = callRef;
  pc.onicecandidate = e => { if(e.candidate) addDoc(collection(ref, mine), e.candidate.toJSON()); };
  return () => unCall.push(onSnapshot(collection(ref, theirs), s => s.docChanges().forEach(c => { if(c.type === 'added') pc.addIceCandidate(c.doc.data()); })));
}
function callUI(name, state, ringing){ $('callname').textContent = name; $('callstate').textContent = state; $('btnans').style.display = ringing ? '' : 'none'; show('callscr'); }
async function startCall(video){
  if((my.blockedUsers || []).includes(peer)) return alert('Blocked hai');
  try {
    callRef = doc(collection(db, 'calls'));
    callUI(peerData.nick || peer, 'Calling...', false);
    const listen = await setup(video, 'a', 'b');
    const offer = await pc.createOffer(); await pc.setLocalDescription(offer);
    await setDoc(callRef, { from: me, to: peer, video, offer: { type: offer.type, sdp: offer.sdp }, status: 'ringing', at: Date.now() });
    unCall.push(onSnapshot(callRef, async s => {
      const d = s.data();
      if(!d || d.status === 'ended') return cleanup();
      if(d.answer && pc && !pc.currentRemoteDescription){ await pc.setRemoteDescription(d.answer); listen(); }
    }));
  } catch(e){ alert('Call start nahi hua: ' + e.message); endCall(); }
}
function listenCalls(){
  onSnapshot(collection(db, 'calls'), s => s.docChanges().forEach(c => {
    const d = c.doc.data();
    if(d.to !== me) return;
    if(d.status === 'ringing' && !callRef && Date.now() - d.at < 60000 && !(my.blockedUsers || []).includes(d.from)){
      callRef = c.doc.ref; incoming = d;
      callUI(d.from, d.video ? 'Incoming video call' : 'Incoming call', true);
      navigator.vibrate?.([500, 300, 500]);
    } else if(d.status === 'ended' && callRef && callRef.id === c.doc.id) cleanup();
  }), fail);
}
$('btnans').onclick = async () => {
  try {
    $('btnans').style.display = 'none';
    const listen = await setup(incoming.video, 'b', 'a');
    await pc.setRemoteDescription(incoming.offer);
    const ans = await pc.createAnswer(); await pc.setLocalDescription(ans);
    await updateDoc(callRef, { answer: { type: ans.type, sdp: ans.sdp }, status: 'active' });
    listen();
  } catch(e){ alert('Call connect nahi hua: ' + e.message); endCall(); }
};
function cleanup(){
  if(!callRef) return;
  unCall.forEach(f => f()); unCall = [];
  if(pc) pc.close(); if(local) local.getTracks().forEach(t => t.stop());
  pc = local = callRef = incoming = null;
  $('remotev').srcObject = $('localv').srcObject = null;
  show(unMsgs ? 'chatscr' : 'home');
}
async function endCall(){ const r = callRef; cleanup(); if(r) await setDoc(r, { status: 'ended' }, { merge: true }); }
$('btnend').onclick = endCall;
$('btnmute').onclick = () => local?.getAudioTracks().forEach(t => { t.enabled = !t.enabled; $('btnmute').textContent = t.enabled ? '\uD83C\uDF99' : '\uD83D\uDD07'; });
$('acall').onclick = () => startCall(false);
$('vcall').onclick = () => startCall(true);
