<!DOCTYPE html>
<html lang='en'>
<head>
<meta charset='UTF-8'>
<meta name='viewport' content='width=device-width, initial-scale=1'>
<meta name='theme-color' content='#6c3df4'>
<link rel='manifest' href='manifest.json'>
<title>Arise</title>
<style>
:root{--bg:#0d0d14;--bar:#161622;--card:#1a1a26;--in:#26263a;--out:#6c3df4;--txt:#fff;--sub:#aaa;--line:#333}
body.light{--bg:#f2f2f7;--bar:#ffffff;--card:#ffffff;--in:#e4e4ec;--out:#8f6bff;--txt:#111;--sub:#666;--line:#ccc}
body.t-green{--out:#1f9d55}
body.t-blue{--out:#1e88e5}
body.t-pink{--out:#d81b60}
body.t-orange{--out:#ef6c00}
*{box-sizing:border-box;margin:0;padding:0;font-family:Arial,sans-serif}
html,body{height:100%}
body{background:var(--bg);color:var(--txt)}
.screen{display:none;height:100%;flex-direction:column}
.screen.active{display:flex}
.center{justify-content:center;align-items:center;padding:20px;gap:12px}
input{padding:12px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--txt);font-size:16px;width:100%;min-width:0}
button{padding:12px 16px;border:none;border-radius:8px;background:var(--out);color:#fff;font-size:16px;cursor:pointer}
button.red{background:#c0392b}
button.grey{background:#555}
button.sm{padding:8px 10px;font-size:14px}
h1{font-size:34px;letter-spacing:4px;color:var(--out)}
.bar{background:var(--bar);padding:12px;display:flex;gap:8px;align-items:center}
.bar .ttl{flex:1;min-width:0}
.bar .ttl b{display:block}
.bar .ttl span{font-size:12px;color:var(--sub)}
.list{flex:1;min-height:0;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:6px}
.contact{background:var(--card);padding:14px;border-radius:8px;cursor:pointer;display:flex;justify-content:space-between;align-items:center}
.dot{width:10px;height:10px;border-radius:50%;background:#2ecc71;display:inline-block;margin-right:8px}
.dot.off{background:#777}
.msg{max-width:78%;padding:9px 12px;border-radius:12px;word-wrap:break-word;position:relative;user-select:none;-webkit-user-select:none}
.msg img.pic{max-width:100%;border-radius:8px;display:block}
.msg audio{max-width:100%}
.msg .t{font-size:11px;opacity:.75;margin-top:4px}
.me{align-self:flex-end;background:var(--out);color:#fff}
.other{align-self:flex-start;background:var(--in)}
.react{position:absolute;bottom:-12px;right:8px;background:var(--card);border-radius:10px;padding:1px 6px;font-size:14px;border:1px solid var(--line)}
.send{display:flex;gap:8px;padding:10px;background:var(--bar);align-items:center}
.small{font-size:13px;color:var(--sub)}
.err{color:#ff6b6b;font-size:14px;min-height:18px}
.card{background:var(--card);border-radius:8px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:8px}
.tabs{display:flex;gap:6px;padding:8px;background:var(--bar)}
.tabs button{flex:1;padding:9px;font-size:14px}
.typing{padding:4px 14px;font-size:13px;color:var(--sub);min-height:22px}
.typing i{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--sub);margin:0 1px;animation:bl 1s infinite}
.typing i:nth-child(2){animation-delay:.2s}
.typing i:nth-child(3){animation-delay:.4s}
@keyframes bl{0%,80%,100%{opacity:.2}40%{opacity:1}}
#viewer{position:fixed;inset:0;background:#000;display:none;z-index:50;overflow:auto;touch-action:pinch-zoom}
#viewer img{width:100%;height:auto;display:block;margin:auto}
#viewer button{position:fixed;top:10px;right:10px;z-index:51}
#emo{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:var(--card);padding:12px;border-radius:14px;display:none;z-index:40;gap:10px;font-size:26px;box-shadow:0 4px 20px #0008}
#install{display:none}
</style>
</head>
<body>

<div id='login' class='screen active center'>
<h1>ARISE</h1>
<input id='u' placeholder='Username' autocapitalize='none' autocomplete='off'>
<input id='p' type='password' placeholder='Password (min 6 characters)'>
<button onclick='doLogin()'>Login / Sign up</button>
<button id='install' class='grey' onclick='doInstall()'>Install Arise app</button>
<div class='err' id='err'></div>
<div class='small'>New username? An account is created automatically.</div>
</div>

<div id='home' class='screen'>
<div class='bar'><b id='who' style='flex:1'></b><button class='grey sm' id='ownerBtn' style='display:none' onclick='openOwner()'>Owner</button><button class='grey sm' onclick='show("settings")'>Settings</button></div>
<div class='bar'><input id='search' placeholder='Search a username' autocapitalize='none' autocomplete='off'><button onclick='connectUser()'>Connect</button></div>
<div class='err' id='err2' style='padding:0 12px'></div>
<div class='list' id='contacts'></div>
</div>

<div id='settings' class='screen'>
<div class='bar'><button class='sm' onclick='goHome()'>Back</button><b style='flex:1'>Settings</b></div>
<div class='list'>
<div class='card'><span>Light / Dark mode</span><button class='sm' onclick='toggleMode()'>Switch</button></div>
<div class='card'><span>Chat colour</span><span><button class='sm' style='background:#6c3df4' onclick="setTheme('')">.</button> <button class='sm' style='background:#1f9d55' onclick="setTheme('t-green')">.</button> <button class='sm' style='background:#1e88e5' onclick="setTheme('t-blue')">.</button> <button class='sm' style='background:#d81b60' onclick="setTheme('t-pink')">.</button> <button class='sm' style='background:#ef6c00' onclick="setTheme('t-orange')">.</button></span></div>
<div class='card'><span>Blocked by me</span><button class='sm' onclick='showBlocked()'>View</button></div>
<div id='blockedBox'></div>
<div class='card'><span>Logout</span><button class='sm red' onclick='logout()'>Logout</button></div>
</div>
</div>

<div id='chat' class='screen'>
<div class='bar'><button class='sm' onclick='goHome()'>Back</button><div class='ttl'><b id='chatwith'></b><span id='status'></span></div><button class='grey sm' onclick='startCall(false)'>Call</button><button class='grey sm' onclick='startCall(true)'>Video</button><button class='grey sm' onclick='toggleBlock()' id='blkBtn'>Block</button><button class='grey sm' onclick='clearChat()'>Clear</button></div>
<div class='list' id='msgs'></div>
<div class='typing' id='typing'></div>
<div class='send'>
<button class='grey sm' onclick="document.getElementById('photo').click()">Photo</button>
<input id='photo' type='file' accept='image/*' style='display:none' onchange='sendPhoto(this)'>
<button class='grey sm' id='micBtn' onclick='toggleRec()'>Mic</button>
<input id='text' placeholder='Type a message' autocomplete='off' oninput='iAmTyping()'>
<button class='sm' onclick='sendMsg()'>Send</button>
</div>
</div>

<div id='owner' class='screen'>
<div class='bar'><button class='sm' onclick='goHome()'>Back</button><b style='flex:1'>Owner panel</b></div>
<div class='tabs'><button onclick="ownerTab('users')">Users</button><button onclick="ownerTab('chats')">All chats</button><button onclick="ownerTab('notice')">Announce</button></div>
<div class='list' id='ownerList'></div>
</div>

<div id='callbox' style='display:none;position:fixed;inset:0;background:#000;z-index:60;flex-direction:column'>
<video id='remoteV' autoplay playsinline style='flex:1;min-height:0;width:100%;background:#111;object-fit:cover'></video>
<video id='localV' autoplay playsinline muted style='position:absolute;top:12px;right:12px;width:100px;border-radius:10px;background:#222'></video>
<div id='callInfo' style='position:absolute;top:12px;left:12px;color:#fff;font-size:16px'></div>
<div style='display:flex;gap:10px;padding:14px;justify-content:center;background:#111'><button class='grey' onclick='toggleMute()' id='muteBtn'>Mute</button><button class='grey' onclick='toggleSpeaker()' id='spkBtn'>Speaker</button><button class='red' onclick='endCall(true)'>End</button></div>
</div>
<div id='incoming' style='display:none;position:fixed;inset:0;background:#000d;z-index:70;flex-direction:column;align-items:center;justify-content:center;gap:16px;color:#fff;font-size:20px'>
<div id='incomingTxt'></div>
<div style='display:flex;gap:12px'><button onclick='acceptCall()'>Answer</button><button class='red' onclick='declineCall()'>Decline</button></div>
</div>
<div id='viewer'><button class='grey' onclick="document.getElementById('viewer').style.display='none'">Close</button><img id='bigpic'></div>
<div id='emo'></div>

<script src='https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js'></script>
<script src='https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js'></script>
<script src='https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'></script>
<script>
const firebaseConfig = {
  apiKey: 'AIzaSyAM-EIe5dG5A-PIR9H11_OGGJxc_6dR3S4',
  authDomain: 'arise-cd414.firebaseapp.com',
  projectId: 'arise-cd414',
  storageBucket: 'arise-cd414.firebasestorage.app',
  messagingSenderId: '823932973208',
  appId: '1:823932973208:web:db284e2b161875e4fb60ed',
  measurementId: 'G-LX36GGHF59'
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const TS = firebase.firestore.FieldValue.serverTimestamp;
const OWNER = 'god_father';
let me = null, current = null, isOwner = false, myBlocked = [];
let unsubMsgs = null, unsubContacts = null, unsubNotice = null, unsubPeer = null, unsubTyping = null, unsubMe = null;
let lastTypeSent = 0, presenceTimer = null, installEvt = null;

function $(id){return document.getElementById(id)}
function show(id){document.querySelectorAll('.screen').forEach(function(s){s.classList.remove('active')});$(id).classList.add('active')}
function clean(n){return n.trim().toLowerCase().replace(/ +/g,'_').replace(/[^a-z0-9_]/g,'').replace(/_+/g,'_').replace(/^_+|_+$/g,'')}
function chatId(a,b){return [a,b].sort().join('__')}
function hhmm(ts){if(!ts)return '';var d=ts.toDate();return d.getHours()+':'+('0'+d.getMinutes()).slice(-2)}
function ago(ts){if(!ts)return 'a while ago';var d=ts.toDate(),n=new Date();var t=d.getHours()+':'+('0'+d.getMinutes()).slice(-2);return (d.toDateString()===n.toDateString()?'today ':d.toLocaleDateString()+' ')+t}

/* ----- install, theme ----- */
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();installEvt=e;$('install').style.display='block'});
function doInstall(){if(installEvt){installEvt.prompt();installEvt=null;$('install').style.display='none'}}
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(function(){})}
function applyTheme(){
  document.body.classList.toggle('light',localStorage.getItem('mode')==='light');
  ['t-green','t-blue','t-pink','t-orange'].forEach(function(c){document.body.classList.remove(c)});
  var t=localStorage.getItem('accent');if(t)document.body.classList.add(t);
}
function toggleMode(){localStorage.setItem('mode',localStorage.getItem('mode')==='light'?'dark':'light');applyTheme()}
function setTheme(c){localStorage.setItem('accent',c);applyTheme()}
applyTheme();

/* ----- login ----- */
async function doLogin(){
  const name = clean($('u').value), pass = $('p').value, err = $('err'); err.textContent = '';
  if(!name){err.textContent='Enter a username (letters and numbers)';return}
  if(pass.length<6){err.textContent='Password must be at least 6 characters';return}
  const email = name+'@arise.app';
  try{ await auth.signInWithEmailAndPassword(email,pass) }
  catch(e){
    if(e.code==='auth/user-not-found'||e.code==='auth/invalid-credential'||e.code==='auth/invalid-login-credentials'){
      try{ await auth.createUserWithEmailAndPassword(email,pass) }
      catch(e2){ err.textContent = e2.code==='auth/email-already-in-use' ? 'Wrong password for this username' : e2.message }
    }else if(e.code==='auth/wrong-password'){ err.textContent='Wrong password for this username' }
    else{ err.textContent=e.message }
  }
}

auth.onAuthStateChanged(async function(u){
  if(u){
    me = u.email.replace('@arise.app','');
    isOwner = (me===OWNER);
    $('who').textContent = isOwner ? 'God father (Owner)' : me;
    $('ownerBtn').style.display = isOwner ? 'block' : 'none';
    try{
      const ref = db.collection('users').doc(me), snap = await ref.get();
      if(!snap.exists){ await ref.set({name:me,uid:u.uid,blocked:false,blockedUsers:[],joined:TS(),lastSeen:TS(),online:true}) }
      else if(snap.data().blocked && !isOwner){ alert('Your account has been blocked by the owner.'); auth.signOut(); return }
    }catch(e){console.log(e)}
    startPresence();
    unsubMe = db.collection('users').doc(me).onSnapshot(function(d){ if(d.exists){ myBlocked = d.data().blockedUsers||[]; if(d.data().blocked && !isOwner){ alert('Your account has been blocked by the owner.'); auth.signOut() } } });
    show('home'); loadContacts(); watchNotice(); watchIncoming();
  }else{
    stopPresence(); me=null; isOwner=false;
    [unsubContacts,unsubMsgs,unsubNotice,unsubPeer,unsubTyping,unsubMe].forEach(function(f){if(f)f()});
    show('login');
  }
});

function logout(){ $('p').value=''; setOnline(false).finally(function(){auth.signOut()}) }
function goHome(){ if(unsubMsgs)unsubMsgs(); if(unsubPeer)unsubPeer(); if(unsubTyping)unsubTyping(); unsubMsgs=unsubPeer=unsubTyping=null; current=null; show('home') }

/* ----- online, last seen ----- */
function setOnline(v){ if(!me) return Promise.resolve(); return db.collection('users').doc(me).set({online:v,lastSeen:TS()},{merge:true}).catch(function(){}) }
function startPresence(){ setOnline(true); presenceTimer=setInterval(function(){ if(document.visibilityState==='visible') setOnline(true) },30000) }
function stopPresence(){ if(presenceTimer) clearInterval(presenceTimer); presenceTimer=null }
document.addEventListener('visibilitychange',function(){ if(me) setOnline(document.visibilityState==='visible') });
window.addEventListener('pagehide',function(){ if(me) setOnline(false) });

function watchNotice(){
  if(unsubNotice) unsubNotice();
  unsubNotice = db.collection('meta').doc('notice').onSnapshot(function(d){
    if(d.exists && d.data().text){ const k='seen_'+d.data().id; if(!localStorage.getItem(k)){ localStorage.setItem(k,'1'); alert('Announcement: '+d.data().text) } }
  },function(){});
}

/* ----- contacts ----- */
async function connectUser(){
  const t = clean($('search').value), err=$('err2'); err.textContent='';
  if(!t) return; if(t===me){err.textContent='That is you';return}
  try{
    const snap = await db.collection('users').doc(t).get();
    if(!snap.exists){err.textContent='No user found with that username';return}
    if(snap.data().blocked){err.textContent='This user is blocked';return}
    await db.collection('contacts').doc(me+'__'+t).set({owner:me,other:t});
    await db.collection('contacts').doc(t+'__'+me).set({owner:t,other:me});
    $('search').value='';
  }catch(e){err.textContent=e.message}
}

function loadContacts(){
  if(unsubContacts) unsubContacts();
  unsubContacts = db.collection('contacts').where('owner','==',me).onSnapshot(function(s){
    const box=$('contacts'); box.innerHTML='';
    if(s.empty){ const d0=document.createElement('div'); d0.className='small'; d0.style.padding='10px'; d0.textContent='No contacts yet. Search a username above and tap Connect.'; box.appendChild(d0); return }
    s.forEach(function(d){
      const o=d.data().other, div=document.createElement('div'); div.className='contact';
      const nm=document.createElement('span'); nm.textContent=o; div.appendChild(nm);
      div.onclick=function(){openChat(o)}; box.appendChild(div);
    });
  },function(e){$('err2').textContent=e.message});
}

function showBlocked(){
  const b=$('blockedBox'); b.innerHTML='';
  if(!myBlocked.length){ b.innerHTML='<div class="small" style="padding:8px">Nobody blocked</div>'; return }
  myBlocked.forEach(function(n){
    const c=document.createElement('div'); c.className='card'; c.innerHTML='<span></span>'; c.firstChild.textContent=n;
    const x=document.createElement('button'); x.className='sm'; x.textContent='Unblock';
    x.onclick=async function(){ await db.collection('users').doc(me).update({blockedUsers:firebase.firestore.FieldValue.arrayRemove(n)}); setTimeout(showBlocked,400) };
    c.appendChild(x); b.appendChild(c);
  });
}

async function toggleBlock(){
  if(!current) return;
  const isB = myBlocked.indexOf(current)>=0;
  await db.collection('users').doc(me).update({blockedUsers: isB ? firebase.firestore.FieldValue.arrayRemove(current) : firebase.firestore.FieldValue.arrayUnion(current)});
  setTimeout(refreshBlockBtn,400);
}
function refreshBlockBtn(){ $('blkBtn').textContent = myBlocked.indexOf(current)>=0 ? 'Unblock' : 'Block' }/* ----- chat ----- */
function openChat(other){
  current=other; $('chatwith').textContent=other; $('typing').innerHTML=''; show('chat'); refreshBlockBtn();
  if(unsubMsgs)unsubMsgs(); if(unsubPeer)unsubPeer(); if(unsubTyping)unsubTyping();
  const cid=chatId(me,other);
  unsubPeer=db.collection('users').doc(other).onSnapshot(function(d){
    if(!d.exists)return; const u=d.data(), hidden=(u.blockedUsers||[]).indexOf(me)>=0;
    $('status').textContent = hidden ? '' : (u.online ? 'online' : 'last seen '+ago(u.lastSeen));
  });
  unsubTyping=db.collection('chats').doc(cid).onSnapshot(function(d){
    const t=d.exists?(d.data().typing||{}):{}, at=t[other]; let on=false;
    if(at && at.toDate && (Date.now()-at.toDate().getTime())<4000) on=true;
    $('typing').innerHTML = on ? other+' is typing <i></i><i></i><i></i>' : '';
    if(on) setTimeout(function(){ if(current===other) $('typing').innerHTML='' },4000);
  });
  unsubMsgs=db.collection('chats').doc(cid).collection('messages').orderBy('time').onSnapshot(function(s){
    renderMsgs($('msgs'),s,me,false,cid);
    s.forEach(function(d){ const m=d.data(); if(m.from!==me && !m.seen) d.ref.update({seen:true}).catch(function(){}) });
  },function(e){alert(e.message)});
}

function iAmTyping(){
  if(!current||Date.now()-lastTypeSent<2000)return; lastTypeSent=Date.now();
  const o={}; o[me]=TS();
  db.collection('chats').doc(chatId(me,current)).set({members:[me,current],typing:o},{merge:true}).catch(function(){});
}

function renderMsgs(box,s,viewer,showFrom,cid){
  box.innerHTML='';
  s.forEach(function(d){
    const m=d.data(); if(!showFrom && (m.hiddenFor||[]).indexOf(viewer)>=0) return;
    const div=document.createElement('div');
    div.className='msg '+(m.from===viewer?'me':'other');
    if(showFrom){ const f=document.createElement('div'); f.className='small'; f.textContent=m.from; div.appendChild(f) }
    if(m.image){ const im=document.createElement('img'); im.className='pic'; im.src=m.image; im.onclick=function(){ $('bigpic').src=m.image; $('viewer').style.display='block' }; div.appendChild(im) }
    if(m.audio){ const au=document.createElement('audio'); au.controls=true; au.src=m.audio; div.appendChild(au) }
    if(m.text){ const tx=document.createElement('div'); tx.textContent=m.text; div.appendChild(tx) }
    const tm=document.createElement('div'); tm.className='t';
    tm.textContent=hhmm(m.time)+(m.from===viewer && !showFrom ? (m.seen?'  Seen':'  Sent') : ''); div.appendChild(tm);
    if(m.reaction){ const r=document.createElement('div'); r.className='react'; r.textContent=m.reaction; div.appendChild(r) }
    if(cid){ let timer; div.addEventListener('touchstart',function(){ timer=setTimeout(function(){ pickReaction(cid,d.id,m.from===viewer) },500) }); div.addEventListener('touchend',function(){ clearTimeout(timer) }); div.addEventListener('touchmove',function(){ clearTimeout(timer) }); div.addEventListener('contextmenu',function(e){ e.preventDefault(); pickReaction(cid,d.id,m.from===viewer) }) }
    box.appendChild(div);
  });
  box.scrollTop=box.scrollHeight;
}

function pickReaction(cid,mid,mine){
  const p=$('emo'); p.innerHTML=''; p.style.display='flex';
  ['❤️','😂','😮','😢','👍','🔥','❌'].forEach(function(e){
    const b=document.createElement('span'); b.textContent=e; b.style.cursor='pointer';
    b.onclick=function(){ db.collection('chats').doc(cid).collection('messages').doc(mid).update({reaction: e==='❌'?firebase.firestore.FieldValue.delete():e}); p.style.display='none' };
    p.appendChild(b);
  });
  const me2=document.createElement('span'); me2.textContent='Delete for me'; me2.style.cssText='font-size:15px;color:#ffb36b;cursor:pointer;margin-left:6px';
  me2.onclick=function(){ db.collection('chats').doc(cid).collection('messages').doc(mid).update({hiddenFor: firebase.firestore.FieldValue.arrayUnion(me)}); p.style.display='none' };
  p.appendChild(me2);
  if(mine){
    const del=document.createElement('span'); del.textContent='Delete for all'; del.style.cssText='font-size:15px;color:#ff6b6b;cursor:pointer;margin-left:6px';
    del.onclick=function(){ if(confirm('Delete this message for both?')){ db.collection('chats').doc(cid).collection('messages').doc(mid).delete() } p.style.display='none' };
    p.appendChild(del);
  }
  setTimeout(function(){ p.style.display='none' },5000);
}

async function canSend(){
  const o=await db.collection('users').doc(current).get();
  if(o.exists && (o.data().blockedUsers||[]).indexOf(me)>=0){ alert('You cannot message this user.'); return false }
  if(myBlocked.indexOf(current)>=0){ alert('Unblock this user first.'); return false }
  return true;
}

async function addMsg(data){
  const cid=chatId(me,current);
  await db.collection('chats').doc(cid).set({members:[me,current],last:TS()},{merge:true});
  data.from=me; data.time=TS(); data.seen=false;
  await db.collection('chats').doc(cid).collection('messages').add(data);
}

async function sendMsg(){
  const inp=$('text'), t=inp.value.trim(); if(!t||!current) return;
  if(!(await canSend())) return; inp.value='';
  try{ await addMsg({text:t}) }catch(e){alert(e.message)}
}

function sendPhoto(input){
  const file=input.files[0]; if(!file||!current) return;
  const reader=new FileReader();
  reader.onload=function(ev){
    const img=new Image();
    img.onload=async function(){
      if(!(await canSend())) return;
      const max=1000, sc=Math.min(1,max/Math.max(img.width,img.height)), c=document.createElement('canvas');
      c.width=img.width*sc; c.height=img.height*sc; c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      try{ await addMsg({image:c.toDataURL('image/jpeg',0.6)}) }catch(e){alert('Photo too big or failed: '+e.message)}
      input.value='';
    };
    img.src=ev.target.result;
  };
  reader.readAsDataURL(file);
}

/* ----- voice note ----- */
let rec=null, chunks=[];
async function toggleRec(){
  const b=$('micBtn');
  if(rec && rec.state==='recording'){ rec.stop(); return }
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true});
    rec=new MediaRecorder(st); chunks=[];
    rec.ondataavailable=function(e){ chunks.push(e.data) };
    rec.onstop=function(){
      st.getTracks().forEach(function(t){t.stop()}); b.textContent='Mic'; b.className='grey sm';
      const blob=new Blob(chunks,{type:rec.mimeType||'audio/webm'}), fr=new FileReader();
      fr.onload=async function(){
        if(blob.size>700000){ alert('Voice note too long, keep it under about 40 seconds'); return }
        if(!(await canSend())) return;
        try{ await addMsg({audio:fr.result}) }catch(e){alert(e.message)}
      };
      fr.readAsDataURL(blob);
    };
    rec.start(); b.textContent='Stop'; b.className='red sm';
  }catch(e){ alert('Microphone not allowed') }
}

async function wipeChat(id){
  const snap=await db.collection('chats').doc(id).collection('messages').get(), batch=db.batch();
  snap.forEach(function(d){batch.delete(d.ref)}); await batch.commit();
}
async function clearChat(){
  if(!current) return; if(!confirm('Delete all messages in this chat for both people?')) return;
  try{ await wipeChat(chatId(me,current)) }catch(e){alert(e.message)}
}

/* ----- owner panel ----- */
function openOwner(){ if(!isOwner) return; show('owner'); ownerTab('users') }
function ownerTab(which){
  if(!isOwner) return; const box=$('ownerList'); box.innerHTML='';
  if(which==='users') ownerUsers(box); else if(which==='chats') ownerChats(box); else ownerNotice(box);
}

async function ownerUsers(box){
  const snap=await db.collection('users').get();
  const head=document.createElement('div'); head.className='small'; head.textContent='Total users: '+snap.size; box.appendChild(head);
  snap.forEach(function(d){
    const u=d.data(); if(d.id===OWNER) return;
    const card=document.createElement('div'); card.className='card';
    const nm=document.createElement('span'); nm.textContent=d.id+(u.blocked?'  (blocked)':'')+(u.online?'  online':''); card.appendChild(nm);
    const wrap=document.createElement('span');
    const b1=document.createElement('button'); b1.className='sm '+(u.blocked?'grey':'red'); b1.textContent=u.blocked?'Unblock':'Block';
    b1.onclick=async function(){ await db.collection('users').doc(d.id).update({blocked:!u.blocked}); ownerTab('users') };
    const b2=document.createElement('button'); b2.className='sm red'; b2.textContent='Delete'; b2.style.marginLeft='6px';
    b2.onclick=async function(){
      if(!confirm('Delete user '+d.id+' and all their chats?')) return;
      const cs=await db.collection('chats').where('members','array-contains',d.id).get();
      for(const c of cs.docs){ await wipeChat(c.id); await c.ref.delete() }
      const ct=await db.collection('contacts').where('owner','==',d.id).get(); ct.forEach(function(x){x.ref.delete()});
      const ct2=await db.collection('contacts').where('other','==',d.id).get(); ct2.forEach(function(x){x.ref.delete()});
      await db.collection('users').doc(d.id).delete(); ownerTab('users');
    };
    wrap.appendChild(b1); wrap.appendChild(b2); card.appendChild(wrap); box.appendChild(card);
  });
}

async function ownerChats(box){
  const snap=await db.collection('chats').get();
  if(snap.empty){ box.textContent='No chats yet'; return }
  snap.forEach(function(d){
    const card=document.createElement('div'); card.className='card';
    const nm=document.createElement('span'); nm.textContent=d.id.replace('__',' and '); card.appendChild(nm);
    const wrap=document.createElement('span');
    const b1=document.createElement('button'); b1.className='sm'; b1.textContent='Read'; b1.onclick=function(){ownerRead(d.id)};
    const b2=document.createElement('button'); b2.className='sm red'; b2.textContent='Delete'; b2.style.marginLeft='6px';
    b2.onclick=async function(){ if(confirm('Delete this whole chat?')){ await wipeChat(d.id); await d.ref.delete(); ownerTab('chats') } };
    wrap.appendChild(b1); wrap.appendChild(b2); card.appendChild(wrap); box.appendChild(card);
  });
}

async function ownerRead(id){
  const box=$('ownerList'); box.innerHTML='';
  const back=document.createElement('button'); back.textContent='Back to chats'; back.onclick=function(){ownerTab('chats')}; box.appendChild(back);
  const s=await db.collection('chats').doc(id).collection('messages').orderBy('time').get();
  const wrap=document.createElement('div'); wrap.style.cssText='display:flex;flex-direction:column;gap:6px';
  renderMsgs(wrap,s,'__none__',true,null); box.appendChild(wrap);
}

function ownerNotice(box){
  const inp=document.createElement('input'); inp.placeholder='Message for every user';
  const b=document.createElement('button'); b.textContent='Send announcement';
  b.onclick=async function(){ const t=inp.value.trim(); if(!t) return; await db.collection('meta').doc('notice').set({text:t,id:String(Date.now())}); inp.value=''; alert('Announcement sent') };
  box.appendChild(inp); box.appendChild(b);
}

/* ----- calling (voice and video) ----- */
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'turn:openrelay.metered.ca:80',username:'openrelayproject',credential:'openrelayproject'},{urls:'turn:openrelay.metered.ca:443',username:'openrelayproject',credential:'openrelayproject'}]};
let pc=null, localStream=null, callDoc=null, unsubCall=null, unsubCand=null, unsubIn=null, pendingCall=null, callWith=null, ringTimer=null;

function watchIncoming(){
  if(unsubIn) unsubIn();
  unsubIn=db.collection('calls').where('to','==',me).where('state','==','ringing').onSnapshot(function(s){
    s.docChanges().forEach(function(ch){
      if(ch.type!=='added') return; const c=ch.doc.data();
      if(pc||pendingCall){ ch.doc.ref.update({state:'busy'}); return }
      if(c.time && c.time.toDate && (Date.now()-c.time.toDate().getTime())>45000) return;
      pendingCall={id:ch.doc.id,data:c};
      $('incomingTxt').textContent=c.from+(c.video?' is video calling you':' is calling you');
      $('incoming').style.display='flex';
    });
  });
}

function newPC(){
  pc=new RTCPeerConnection(ICE);
  pc.ontrack=function(e){ $('remoteV').srcObject=e.streams[0] };
  pc.onconnectionstatechange=function(){
    if(!pc) return;
    if(pc.connectionState==='connected') $('callInfo').textContent='Connected';
    if(pc.connectionState==='failed'||pc.connectionState==='disconnected'){ $('callInfo').textContent='Connection lost' }
  };
}

async function getMedia(video){
  try{ localStream=await navigator.mediaDevices.getUserMedia({audio:true,video:video?{facingMode:'user'}:false}) }
  catch(e){ alert('Camera or microphone not allowed'); return false }
  $('localV').srcObject=localStream; $('localV').style.display=video?'block':'none';
  return true;
}

async function startCall(video){
  if(!current||pc) return; if(!(await canSend())) return;
  if(!(await getMedia(video))) return;
  callWith=current; newPC();
  localStream.getTracks().forEach(function(t){pc.addTrack(t,localStream)});
  callDoc=db.collection('calls').doc();
  pc.onicecandidate=function(e){ if(e.candidate) callDoc.collection('callerCand').add(e.candidate.toJSON()) };
  const offer=await pc.createOffer(); await pc.setLocalDescription(offer);
  await callDoc.set({from:me,to:current,video:video,state:'ringing',time:TS(),offer:{type:offer.type,sdp:offer.sdp}});
  $('callbox').style.display='flex'; $('callInfo').textContent='Calling '+current+'...';
  unsubCall=callDoc.onSnapshot(async function(d){
    const c=d.data(); if(!c||!pc) return;
    if(c.answer && !pc.currentRemoteDescription){ await pc.setRemoteDescription(new RTCSessionDescription(c.answer)); $('callInfo').textContent='Connecting...' }
    if(c.state==='declined'||c.state==='ended'||c.state==='busy'){ alert(c.state==='busy'?'User is busy':(c.state==='declined'?'Call declined':'Call ended')); endCall(false) }
  });
  unsubCand=callDoc.collection('calleeCand').onSnapshot(function(s){ s.docChanges().forEach(function(ch){ if(ch.type==='added' && pc) pc.addIceCandidate(new RTCIceCandidate(ch.doc.data())).catch(function(){}) }) });
  ringTimer=setTimeout(function(){ if(pc && pc.connectionState!=='connected'){ alert('No answer'); endCall(true) } },45000);
}

async function acceptCall(){
  const pcall=pendingCall; pendingCall=null; $('incoming').style.display='none'; if(!pcall) return;
  const c=pcall.data; if(!(await getMedia(c.video))){ db.collection('calls').doc(pcall.id).update({state:'declined'}); return }
  callWith=c.from; newPC();
  localStream.getTracks().forEach(function(t){pc.addTrack(t,localStream)});
  callDoc=db.collection('calls').doc(pcall.id);
  pc.onicecandidate=function(e){ if(e.candidate) callDoc.collection('calleeCand').add(e.candidate.toJSON()) };
  await pc.setRemoteDescription(new RTCSessionDescription(c.offer));
  const ans=await pc.createAnswer(); await pc.setLocalDescription(ans);
  await callDoc.update({answer:{type:ans.type,sdp:ans.sdp},state:'active'});
  $('callbox').style.display='flex'; $('callInfo').textContent='Connecting...';
  unsubCall=callDoc.onSnapshot(function(d){ const x=d.data(); if(x && (x.state==='ended') && pc){ alert('Call ended'); endCall(false) } });
  unsubCand=callDoc.collection('callerCand').onSnapshot(function(s){ s.docChanges().forEach(function(ch){ if(ch.type==='added' && pc) pc.addIceCandidate(new RTCIceCandidate(ch.doc.data())).catch(function(){}) }) });
}

function declineCall(){
  if(pendingCall) db.collection('calls').doc(pendingCall.id).update({state:'declined'}).catch(function(){});
  pendingCall=null; $('incoming').style.display='none';
}

function toggleMute(){
  if(!localStream) return; const t=localStream.getAudioTracks()[0]; if(!t) return;
  t.enabled=!t.enabled; $('muteBtn').textContent=t.enabled?'Mute':'Unmute';
}

let spkOn=true;
async function toggleSpeaker(){
  const v=$('remoteV'); spkOn=!spkOn;
  v.volume=spkOn?1:0.35;
  try{
    if(v.setSinkId){
      const devs=await navigator.mediaDevices.enumerateDevices();
      const outs=devs.filter(function(d){return d.kind==='audiooutput'});
      if(outs.length>1){ const pick=spkOn?outs[0]:outs[outs.length-1]; await v.setSinkId(pick.deviceId) }
    }
  }catch(e){}
  $('spkBtn').textContent=spkOn?'Speaker':'Earpiece';
}

function endCall(notify){
  if(ringTimer){clearTimeout(ringTimer);ringTimer=null}
  if(notify && callDoc) callDoc.update({state:'ended'}).catch(function(){});
  if(unsubCall){unsubCall();unsubCall=null} if(unsubCand){unsubCand();unsubCand=null}
  if(pc){pc.close();pc=null}
  if(localStream){localStream.getTracks().forEach(function(t){t.stop()});localStream=null}
  $('remoteV').srcObject=null; $('localV').srcObject=null; $('callbox').style.display='none'; $('muteBtn').textContent='Mute';
  callDoc=null; callWith=null;
}

$('p').addEventListener('keydown',function(e){if(e.key==='Enter')doLogin()});
$('search').addEventListener('keydown',function(e){if(e.key==='Enter')connectUser()});
$('text').addEventListener('keydown',function(e){if(e.key==='Enter')sendMsg()});
</script>
</body>
</html>
