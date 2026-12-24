<!DOCTYPE html>
<html lang='en'>
<head>
<meta charset='UTF-8'>
<meta name='viewport' content='width=device-width, initial-scale=1'>
<title>Arise</title>
<style>
*{box-sizing:border-box;margin:0;padding:0;font-family:Arial,sans-serif}
html,body{height:100%}
body{background:#0d0d14;color:#fff}
.screen{display:none;height:100%;flex-direction:column}
.screen.active{display:flex}
.center{justify-content:center;align-items:center;padding:20px;gap:12px}
input{padding:12px;border-radius:8px;border:1px solid #333;background:#1a1a26;color:#fff;font-size:16px;width:100%;min-width:0}
button{padding:12px 16px;border:none;border-radius:8px;background:#6c3df4;color:#fff;font-size:16px;cursor:pointer}
h1{font-size:34px;letter-spacing:4px;color:#8f6bff}
.bar{background:#161622;padding:12px;display:flex;gap:8px;align-items:center}
.bar b{flex:1}
.list{flex:1;min-height:0;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:6px}
.contact{background:#1a1a26;padding:14px;border-radius:8px;cursor:pointer}
.msg{max-width:75%;padding:9px 12px;border-radius:12px;word-wrap:break-word}
.me{align-self:flex-end;background:#6c3df4}
.other{align-self:flex-start;background:#26263a}
.send{display:flex;gap:8px;padding:10px;background:#161622}
.small{font-size:13px;color:#aaa}
.err{color:#ff6b6b;font-size:14px;min-height:18px}
</style>
</head>
<body>

<div id='login' class='screen active center'>
<h1>ARISE</h1>
<input id='u' placeholder='Username' autocapitalize='none' autocomplete='off'>
<input id='p' type='password' placeholder='Password (min 6 characters)'>
<button onclick='doLogin()'>Login / Sign up</button>
<div class='err' id='err'></div>
<div class='small'>New username? An account is created automatically.</div>
</div>

<div id='home' class='screen'>
<div class='bar'><b id='who'></b><button onclick='logout()'>Logout</button></div>
<div class='bar'><input id='search' placeholder='Search a username' autocapitalize='none' autocomplete='off'><button onclick='connectUser()'>Connect</button></div>
<div class='err' id='err2' style='padding:0 12px'></div>
<div class='list' id='contacts'></div>
</div>

<div id='chat' class='screen'>
<div class='bar'><button onclick='goHome()'>Back</button><b id='chatwith'></b></div>
<div class='list' id='msgs'></div>
<div class='send'><input id='text' placeholder='Type a message' autocomplete='off'><button onclick='sendMsg()'>Send</button></div>
</div>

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
const OWNER = 'god_father';
let me = null, current = null, unsubMsgs = null, unsubContacts = null;

function $(id){return document.getElementById(id)}
function show(id){document.querySelectorAll('.screen').forEach(function(s){s.classList.remove('active')});$(id).classList.add('active')}
function clean(n){return n.trim().toLowerCase().replace(/ +/g,'_').replace(/[^a-z0-9_]/g,'').replace(/_+/g,'_').replace(/^_+|_+$/g,'')}
function chatId(a,b){return [a,b].sort().join('__')}

async function doLogin(){
  const name = clean($('u').value);
  const pass = $('p').value;
  const err = $('err'); err.textContent = '';
  if(!name){err.textContent = 'Enter a username (letters and numbers)'; return}
  if(pass.length < 6){err.textContent = 'Password must be at least 6 characters'; return}
  const email = name + '@arise.app';
  try{
    await auth.signInWithEmailAndPassword(email, pass);
  }catch(e){
    if(e.code === 'auth/user-not-found' || e.code === 'auth/invalid-credential' || e.code === 'auth/invalid-login-credentials'){
      try{
        await auth.createUserWithEmailAndPassword(email, pass);
      }catch(e2){
        err.textContent = (e2.code === 'auth/email-already-in-use') ? 'Wrong password for this username' : e2.message;
      }
    }else if(e.code === 'auth/wrong-password'){
      err.textContent = 'Wrong password for this username';
    }else{
      err.textContent = e.message;
    }
  }
}

auth.onAuthStateChanged(function(u){
  if(u){
    me = u.email.replace('@arise.app','');
    $('who').textContent = (me === OWNER) ? 'God father (Owner)' : me;
    db.collection('users').doc(me).set({name: me, uid: u.uid}, {merge: true}).catch(function(e){console.log(e)});
    show('home');
    loadContacts();
  }else{
    me = null;
    if(unsubContacts) unsubContacts();
    if(unsubMsgs) unsubMsgs();
    show('login');
  }
});

function logout(){ $('p').value = ''; auth.signOut() }
function goHome(){ if(unsubMsgs) unsubMsgs(); unsubMsgs = null; current = null; show('home') }

async function connectUser(){
  const t = clean($('search').value);
  const err = $('err2'); err.textContent = '';
  if(!t) return;
  if(t === me){err.textContent = 'That is you'; return}
  try{
    const snap = await db.collection('users').doc(t).get();
    if(!snap.exists){err.textContent = 'No user found with that username'; return}
    await db.collection('contacts').doc(me + '__' + t).set({owner: me, other: t});
    await db.collection('contacts').doc(t + '__' + me).set({owner: t, other: me});
    $('search').value = '';
  }catch(e){err.textContent = e.message}
}

function loadContacts(){
  if(unsubContacts) unsubContacts();
  unsubContacts = db.collection('contacts').where('owner','==',me).onSnapshot(function(s){
    const box = $('contacts'); box.innerHTML = '';
    if(s.empty){
      const d0 = document.createElement('div');
      d0.className = 'small'; d0.style.padding = '10px';
      d0.textContent = 'No contacts yet. Search a username above and tap Connect.';
      box.appendChild(d0); return;
    }
    s.forEach(function(d){
      const o = d.data().other;
      const div = document.createElement('div');
      div.className = 'contact'; div.textContent = o;
      div.onclick = function(){openChat(o)};
      box.appendChild(div);
    });
  }, function(e){$('err2').textContent = e.message});
}

function openChat(other){
  current = other; $('chatwith').textContent = other; show('chat');
  if(unsubMsgs) unsubMsgs();
  unsubMsgs = db.collection('chats').doc(chatId(me, other)).collection('messages').orderBy('time').onSnapshot(function(s){
    const box = $('msgs'); box.innerHTML = '';
    s.forEach(function(d){
      const m = d.data();
      const div = document.createElement('div');
      div.className = 'msg ' + (m.from === me ? 'me' : 'other');
      div.textContent = m.text;
      box.appendChild(div);
    });
    box.scrollTop = box.scrollHeight;
  }, function(e){alert(e.message)});
}

async function sendMsg(){
  const inp = $('text'); const t = inp.value.trim();
  if(!t || !current) return;
  inp.value = '';
  try{
    await db.collection('chats').doc(chatId(me, current)).collection('messages').add({from: me, text: t, time: firebase.firestore.FieldValue.serverTimestamp()});
  }catch(e){alert(e.message)}
}

$('p').addEventListener('keydown', function(e){if(e.key === 'Enter') doLogin()});
$('search').addEventListener('keydown', function(e){if(e.key === 'Enter') connectUser()});
$('text').addEventListener('keydown', function(e){if(e.key === 'Enter') sendMsg()});
</script>
</body>
</html>
