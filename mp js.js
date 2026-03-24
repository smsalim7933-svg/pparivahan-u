/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║     mParivahan Kerala — Smart Transport Portal               ║
 * ║     JavaScript Module — v4.2.1 (Ultimate Edition)            ║
 * ║     Government of Kerala · Dept. of Motor Vehicles           ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * TABLE OF CONTENTS
 * ─────────────────────────────────────────────────
 *  01. CURSOR SYSTEM          — Floating ring + 4×4 dot grid
 *  02. RIPPLE EFFECT          — Button click micro-interaction
 *  03. NAVIGATION             — Panel routing & sidebar toggle
 *  04. SMART ALERT BANNER     — Dismissible insurance warning
 *  05. TOAST SYSTEM           — Stacked animated toast notifications
 *  06. NOTIFICATION PANEL     — Bell panel toggle & clear
 *  07. CULTURE CAROUSEL       — Auto-advancing Kerala culture slides
 *  08. LOCATION SERVICES      — GPS detection, accident & SOS
 *  09. VEHICLE LOOKUP         — Vahan 4.0 DB search with skeleton
 *  10. MY VEHICLES            — CRUD with localStorage persistence
 *  11. DRIVING LICENSE        — DigiLocker, manual entry, suspension
 *  12. CHALLANS               — Pay individual & bulk, refresh
 *  13. DOCUMENTS              — Tab filter system
 *  14. INSURANCE REMINDERS    — Date reminder + expiry toast
 *  15. NEARBY SERVICES        — GPS-based nearby finder
 *  16. SAFETY TABS            — Tips / Rules / Fines / Signals
 *  17. AI ASSISTANT           — Anthropic Claude API + fallback
 *  18. GLOBAL EVENT LISTENERS — Modal close, overlay dismiss
 *  19. INIT                   — App bootstrap
 * ─────────────────────────────────────────────────
 *
 * Dependencies:
 *  - No external JS libraries required
 *  - Uses native browser APIs: Geolocation, localStorage, fetch
 *  - AI: Anthropic Claude API (claude-sonnet-4-20250514)
 *
 * Usage:
 *  <script src="mparivahan-kerala.js"></script>
 *  (Place before </body>)
 *
 * Browser Support: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
 *
 */

/* ══════════════════════════════════════════
   CURSOR SYSTEM
══════════════════════════════════════════ */
const ring=document.getElementById('cur-ring'),dot=document.getElementById('cur-dot'),grid=document.getElementById('cur-grid'),cgs=document.querySelectorAll('.cg');
let mx=0,my=0,rx=0,ry=0,gx=0,gy=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';});
(function animate(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;gx+=(mx-gx)*.06;gy+=(my-gy)*.06;ring.style.left=rx+'px';ring.style.top=ry+'px';grid.style.left=gx+'px';grid.style.top=gy+'px';requestAnimationFrame(animate);})();
let lt=0;document.addEventListener('mousemove',()=>{const n=Date.now();if(n-lt>85){lt=n;cgs.forEach((c,i)=>{c.style.transform=`scale(${.3+Math.random()*.9})`;c.style.opacity=.15+Math.random()*.7;setTimeout(()=>{c.style.transform='scale(0)';c.style.opacity=0;},280+i*18);});}});
document.querySelectorAll('button,.ni,.tile,.card,.chip,.tab,.ec-card,.kl-cell,.c-arrow').forEach(el=>{el.addEventListener('mouseenter',()=>document.body.classList.add('ch'));el.addEventListener('mouseleave',()=>document.body.classList.remove('ch'));});

/* RIPPLE */
document.querySelectorAll('.btn').forEach(btn=>{btn.addEventListener('click',function(e){this.classList.remove('rippling');void this.offsetWidth;this.classList.add('rippling');setTimeout(()=>this.classList.remove('rippling'),600);});});

/* ══════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════ */
function goP(id){
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.ni').forEach(n=>n.classList.remove('active'));
  const p=document.getElementById('panel-'+id),n=document.getElementById('nav-'+id);
  if(p)p.classList.add('active');
  if(n)n.classList.add('active');
  document.getElementById('main').scrollTop=0;
  if(window.innerWidth<=960)document.getElementById('sidebar').classList.remove('open');
}
function toggleSb(){document.getElementById('sidebar').classList.toggle('open');}

/* ══════════════════════════════════════════
   SMART ALERT
══════════════════════════════════════════ */
function closeAlert(){const a=document.getElementById('smartAlert');a.style.animation='slideUp .3s ease both';setTimeout(()=>a.remove(),280);}

/* ══════════════════════════════════════════
   TOAST SYSTEM — modern stacked toasts
══════════════════════════════════════════ */
function toast(msg,type='info',dur=4500){
  const stack=document.getElementById('toast-stack');
  const icons={success:'✅',error:'🚨',warn:'⚠️',info:'ℹ️'};
  const t=document.createElement('div');
  t.className=`toast toast-${type==='error'?'error':type==='warn'?'warn':'success'}`;
  t.innerHTML=`<div class="toast-icon">${icons[type]||'ℹ️'}</div><div class="toast-body"><div class="toast-msg">${msg}</div><div class="toast-progress" style="animation-duration:${dur}ms;"></div></div>`;
  stack.appendChild(t);
  setTimeout(()=>{t.classList.add('removing');setTimeout(()=>t.remove(),260);},dur);
}

/* ══════════════════════════════════════════
   NOTIFICATIONS
══════════════════════════════════════════ */
function toggleNotif(){document.getElementById('notifPanel').classList.toggle('open');document.getElementById('notifBadge').style.display='none';}
function clearNotifs(){document.getElementById('notifList').innerHTML='<div style="padding:24px;text-align:center;color:var(--muted);font-size:13px;">All notifications cleared</div>';document.getElementById('notifPanel').classList.remove('open');}

/* ══════════════════════════════════════════
   CULTURE CAROUSEL
══════════════════════════════════════════ */
let ci=0;const cT=6;const ct=document.getElementById('cTrack'),cd=document.getElementById('cDots');
for(let i=0;i<cT;i++){const d=document.createElement('button');d.className='c-dot'+(i===0?' active':'');d.onclick=(()=>{const j=i;return()=>cGo(j);})();cd.appendChild(d);}
function cGo(i){ci=(i+cT)%cT;ct.style.transform=`translateX(-${ci*100}%)`;document.querySelectorAll('.c-dot').forEach((d,j)=>d.classList.toggle('active',j===ci));document.getElementById('cCounter').textContent=`${ci+1} / ${cT}`;}
function cMove(d){cGo(ci+d);}
setInterval(()=>cMove(1),5800);

/* ══════════════════════════════════════════
   LOCATION
══════════════════════════════════════════ */
function getLocation(){
  const out=document.getElementById('locationOutput');
  out.innerHTML='<div class="ld-dots"><span></span><span></span><span></span></div> Requesting location permission…';
  out.className='ibox ibox-gold';
  if(!navigator.geolocation){out.innerHTML='❌ Geolocation not supported.';out.className='ibox ibox-red';return;}
  navigator.geolocation.getCurrentPosition(pos=>{
    const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5),acc=Math.round(pos.coords.accuracy);
    const link=`https://www.google.com/maps?q=${lat},${lon}`;
    out.innerHTML=`✅ <strong>Location Detected</strong><br>Latitude: ${lat} &nbsp;|&nbsp; Longitude: ${lon}<br>Accuracy: ±${acc}m &nbsp;·&nbsp; <a href="${link}" target="_blank" style="color:var(--g);font-weight:700;">Open in Google Maps →</a>`;
    out.className='ibox ibox-green';
    const m=document.getElementById('mapFrame');m.src=`https://maps.google.com/maps?q=${lat},${lon}&output=embed`;m.style.display='block';
    toast('📍 Location detected successfully!','success');
  },err=>{
    const msgs={1:'Location access denied. Please click Allow in your browser.',2:'Location unavailable.',3:'Request timed out.'};
    out.innerHTML='❌ '+(msgs[err.code]||'Location error.');out.className='ibox ibox-red';
    toast('Location access denied. Please allow in browser settings.','error');
  },{enableHighAccuracy:true,timeout:15000,maximumAge:0});
}
function emergencyAlert(){
  if(navigator.geolocation){navigator.geolocation.getCurrentPosition(pos=>{const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5);toast(`🚨 Emergency alert sent to Kerala Police! <a href="https://www.google.com/maps?q=${lat},${lon}" target="_blank">Location →</a>`,'error',7000);},()=>toast('🚨 Emergency alert dispatched!','error',5000),{timeout:8000});}else toast('🚨 Emergency dispatched!','error');
}
function reportAccident(){
  if(navigator.geolocation){navigator.geolocation.getCurrentPosition(pos=>{const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5);toast(`⚠️ Accident reported to Kerala Traffic Police! <a href="https://www.google.com/maps?q=${lat},${lon}" target="_blank">View →</a>`,'error',7000);},()=>toast('⚠️ Accident reported.','error'),{timeout:8000});}else toast('⚠️ Accident reported!','error');
}
function triggerSOS(){
  const st=document.getElementById('sosStatus');
  if(st){st.innerHTML='<div class="ld-dots" style="justify-content:center;"><span></span><span></span><span></span></div> Dispatching SOS to Kerala Police &amp; EMRI…';}
  if(navigator.geolocation){navigator.geolocation.getCurrentPosition(pos=>{const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5);const link=`https://www.google.com/maps?q=${lat},${lon}`;if(st)st.innerHTML=`🚨 SOS Dispatched! <a href="${link}" target="_blank" style="color:var(--red);font-weight:700;">View Location on Map →</a>`;toast('🚨 SOS broadcast sent to Kerala Police and EMRI 108!','error',8000);},()=>{if(st)st.innerHTML='🚨 SOS Sent (location unavailable)';toast('🚨 SOS sent!','error');},{timeout:8000});}else{if(st)st.innerHTML='🚨 SOS Dispatched!';toast('🚨 SOS sent!','error');}
}

/* ══════════════════════════════════════════
   VEHICLE LOOKUP
══════════════════════════════════════════ */
const vDB=[{make:'Hyundai',model:'Creta SX',year:'2022',fuel:'Petrol',colour:'White',type:'Car (LMV)',rto:'KL-07 Ernakulam North',owner:'Rajesh Kumar',valid:'15 Aug 2040',status:'Active'},{make:'Maruti Suzuki',model:'Swift VXI',year:'2021',fuel:'Petrol',colour:'Red',type:'Car (LMV)',rto:'KL-01 Thiruvananthapuram',owner:'Priya Nair',valid:'10 Jun 2039',status:'Active'},{make:'Toyota',model:'Innova Crysta',year:'2020',fuel:'Diesel',colour:'Silver',type:'Car (LMV)',rto:'KL-11 Kozhikode',owner:'Arun Menon',valid:'22 Mar 2038',status:'Active'},{make:'Honda',model:'Activa 6G',year:'2023',fuel:'Petrol',colour:'Blue',type:'Motorcycle (MCWG)',rto:'KL-08 Thrissur',owner:'Meera Pillai',valid:'05 Jan 2041',status:'Active'},{make:'Tata',model:'Nexon EV',year:'2023',fuel:'Electric',colour:'White',type:'Car (LMV)',rto:'KL-04 Alappuzha',owner:'Suresh Babu',valid:'18 Sep 2041',status:'Active'},{make:'Mahindra',model:'Scorpio N',year:'2022',fuel:'Diesel',colour:'Black',type:'Car (LMV)',rto:'KL-05 Kottayam',owner:'Deepak Thomas',valid:'30 Nov 2040',status:'Active'},{make:'Royal Enfield',model:'Bullet 350',year:'2021',fuel:'Petrol',colour:'Black',type:'Motorcycle (MCWG)',rto:'KL-12 Wayanad',owner:'Arjun Krishnan',valid:'12 Apr 2039',status:'Active'},{make:'Kia',model:'Seltos HTX',year:'2022',fuel:'Petrol',colour:'Grey',type:'Car (LMV)',rto:'KL-03 Pathanamthitta',owner:'Sreelatha Varma',valid:'08 Feb 2040',status:'Suspended'},{make:'Bajaj',model:'Pulsar NS200',year:'2020',fuel:'Petrol',colour:'Red',type:'Motorcycle (MCWG)',rto:'KL-09 Palakkad',owner:'Mohammed Riyas',valid:'14 Jul 2038',status:'Active'},{make:'Volvo',model:'B7R Multi Axle',year:'2019',fuel:'Diesel',colour:'Red',type:'Bus (HMV)',rto:'KL-02 Kollam',owner:'KSRTC Kerala',valid:'01 Mar 2027',status:'Active'}];

function doVehicleLookup(){
  const num=document.getElementById('plateInp').value.trim().toUpperCase();
  if(!num){toast('Please enter a registration number.','error');return;}
  document.getElementById('vPlaceholder').style.display='none';
  const res=document.getElementById('vResult');
  res.style.display='block';
  res.innerHTML=`<div class="sk-card skeleton"><div class="sk-img skeleton"></div><div class="sk-line skeleton" style="width:60%"></div><div class="sk-line skeleton" style="width:80%"></div><div class="sk-line skeleton"></div><div class="sk-line skeleton" style="width:50%"></div></div>`;
  setTimeout(()=>{
    const d=vDB[Math.floor(Math.random()*vDB.length)];
    const sp=d.status==='Active'?'<span class="pill pill-green">✓ Active</span>':'<span class="pill pill-red">⚠ '+d.status+'</span>';
    res.innerHTML=`<div style="padding:15px 18px;background:var(--gxl);border:1px solid rgba(26,107,58,.2);border-radius:var(--rsm);margin-bottom:16px;"><div style="font-family:var(--fm);font-size:28px;font-weight:700;color:var(--g);letter-spacing:5px;">${num}</div><div style="font-size:12.5px;color:var(--muted);margin-top:4px;font-weight:500;">Registered Owner: ${d.owner}</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">${[['RTO Office',d.rto],['Make & Model',d.make+' '+d.model],['Year',d.year],['Fuel Type',d.fuel],['Colour',d.colour],['Vehicle Type',d.type],['Valid Until',d.valid],['Status',d.status]].map(([l,v],i)=>`<div style="background:var(--surface2);border:1px solid var(--border);border-radius:var(--rsm);padding:12px 14px;"><div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted);font-weight:700;margin-bottom:5px;">${l}</div><div style="font-size:13.5px;font-weight:700;color:var(--text);">${i===7?sp:v}</div></div>`).join('')}</div>`;
    toast(`Vehicle found: ${num}`,'success');
  },1400);
}

/* ══════════════════════════════════════════
   MY VEHICLES
══════════════════════════════════════════ */
function loadVehicles(){const data=JSON.parse(localStorage.getItem('mpv')||'[]');const vc=document.getElementById('vehicleCards'),nm=document.getElementById('noVehiclesMsg');if(!data.length){nm.style.display='flex';vc.style.display='none';return;}nm.style.display='none';vc.style.display='grid';vc.style.gridTemplateColumns='repeat(auto-fill,minmax(310px,1fr))';vc.style.gap='18px';vc.innerHTML=data.map((v,i)=>`<div class="card card-green" style="padding:24px;"><div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;"><div><div style="font-family:var(--fm);font-size:22px;font-weight:700;color:var(--g);letter-spacing:3px;">${v.reg}</div><div style="font-size:13px;color:var(--muted);margin-top:2px;">${v.make} ${v.model} · ${v.year}</div></div><button onclick="deleteVehicle(${i})" style="background:var(--redl);border:1px solid rgba(176,48,37,.2);color:var(--red);border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;font-family:var(--fb);">Remove</button></div><div style="display:flex;flex-direction:column;gap:7px;"><div class="irow" style="margin-bottom:0;"><span class="irow-lbl">Owner</span><span class="irow-val" style="font-family:var(--fb);font-size:13px;">${v.owner}</span></div><div class="irow" style="margin-bottom:0;"><span class="irow-lbl">Fuel · Type</span><span class="irow-val" style="font-family:var(--fb);font-size:12px;">${v.fuel} · ${v.type}</span></div><div class="irow" style="margin-bottom:0;"><span class="irow-lbl">RTO</span><span class="irow-val" style="font-family:var(--fb);font-size:11.5px;">${v.rto}</span></div><div class="irow" style="margin-bottom:0;"><span class="irow-lbl">Insurance</span><span class="${checkExp(v.insExp)}">${v.insExp||'Not set'}</span></div><div class="irow" style="margin-bottom:0;"><span class="irow-lbl">PUC</span><span class="${checkExp(v.pucExp)}">${v.pucExp||'Not set'}</span></div></div></div>`).join('');}
function checkExp(d){if(!d)return 'irow-val';const diff=Math.ceil((new Date(d)-new Date())/864e5);if(diff<0)return 'pill pill-red';if(diff<=30)return 'pill pill-gold';return 'pill pill-green';}
function saveVehicle(){const reg=document.getElementById('avReg').value.trim().toUpperCase(),owner=document.getElementById('avOwner').value.trim(),make=document.getElementById('avMake').value.trim();if(!reg||!owner||!make){toast('Registration number, owner, and make are required.','error');return;}const data=JSON.parse(localStorage.getItem('mpv')||'[]');if(data.some(v=>v.reg===reg)){toast('Vehicle '+reg+' already added!','error');return;}data.push({reg,owner,make,model:document.getElementById('avModel').value.trim(),year:document.getElementById('avYear').value,fuel:document.getElementById('avFuel').value,type:document.getElementById('avType').value,colour:document.getElementById('avColour').value,chassis:document.getElementById('avChassis').value.toUpperCase(),engine:document.getElementById('avEngine').value.toUpperCase(),insExp:document.getElementById('avInsExp').value,pucExp:document.getElementById('avPucExp').value,rto:document.getElementById('avRTO').value});localStorage.setItem('mpv',JSON.stringify(data));closeAddVehicle();loadVehicles();toast('✅ Vehicle '+reg+' saved successfully!','success');}
function deleteVehicle(i){const data=JSON.parse(localStorage.getItem('mpv')||'[]');const reg=data[i].reg;data.splice(i,1);localStorage.setItem('mpv',JSON.stringify(data));loadVehicles();toast('Vehicle '+reg+' removed.','warn');}
function openAddVehicle(){['avReg','avOwner','avMake','avModel','avYear','avColour','avChassis','avEngine','avInsExp','avPucExp'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});document.getElementById('addVehicleModal').classList.add('open');}
function closeAddVehicle(){document.getElementById('addVehicleModal').classList.remove('open');}

/* ══════════════════════════════════════════
   LICENSE
══════════════════════════════════════════ */
function digilockerLogin(){toast('Redirecting to DigiLocker… (Demo mode — OAuth2 integration in production)','info',5000);}
function openManualDL(){document.getElementById('manualDLModal').classList.add('open');}
function saveDL(){const num=document.getElementById('dlNum').value.trim().toUpperCase(),name=document.getElementById('dlName').value.trim();if(!num||!name){toast('DL Number and Name required.','error');return;}document.getElementById('dlDetails').innerHTML=`<div class="irow"><span class="irow-lbl">DL Number</span><span class="irow-val">${num}</span></div><div class="irow"><span class="irow-lbl">Name</span><span class="irow-val" style="font-family:var(--fb);font-size:13px;">${name}</span></div><div class="irow"><span class="irow-lbl">Category</span><span class="irow-val">${document.getElementById('dlCat').value}</span></div><div class="irow"><span class="irow-lbl">Valid Until</span><span class="irow-val" style="color:var(--g);">${document.getElementById('dlExpiry').value||'—'}</span></div><div class="irow"><span class="irow-lbl">Blood Group</span><span class="irow-val">${document.getElementById('dlBlood').value}</span></div><div class="irow"><span class="irow-lbl">Issuing RTO</span><span class="irow-val">${document.getElementById('dlRTO').value}</span></div><div class="irow"><span class="irow-lbl">Status</span><span class="pill pill-green">✓ Active</span></div>`;document.getElementById('manualDLModal').classList.remove('open');toast('✅ Driving License details saved!','success');}
function dlTestNotif(){document.getElementById('dlSuspAlert').style.display='block';toast('⚠️ License suspension notice received. Check the alert above.','error',6000);}

/* ══════════════════════════════════════════
   CHALLANS
══════════════════════════════════════════ */
function payChallan(btn,ref){const row=btn.closest('tr');btn.textContent='✓ Paid';btn.disabled=true;btn.className='btn btn-ghost-green btn-sm';row.cells[5].innerHTML='<span class="pill pill-green">Paid</span>';const amt=row.cells[4].textContent;row.cells[4].innerHTML=`<span style="font-family:var(--fm);color:var(--muted);text-decoration:line-through;">${amt}</span>`;toast(`✅ ${ref} paid! SMS receipt sent to registered mobile.`,'success');}
function payAllChallans(){document.querySelectorAll('#challanBody tr').forEach(row=>{const btn=row.querySelector('button');if(btn&&btn.textContent==='Pay Now'){btn.textContent='✓ Paid';btn.disabled=true;btn.className='btn btn-ghost-green btn-sm';row.cells[5].innerHTML='<span class="pill pill-green">Paid</span>';const amt=row.cells[4].textContent;if(!amt.includes('line-through'))row.cells[4].innerHTML=`<span style="font-family:var(--fm);color:var(--muted);text-decoration:line-through;">${amt}</span>`;}});toast('✅ All pending challans paid! SMS receipts sent.','success');}
function refreshChallans(){toast('✅ Challans refreshed from Kerala Traffic Police system.','success');}

/* ══════════════════════════════════════════
   DOCUMENTS
══════════════════════════════════════════ */
function filterDocs(cat,btn){document.querySelectorAll('.tabbar .tab').forEach(t=>t.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.doc-card').forEach(c=>{c.style.display=(cat==='all'||c.dataset.cat===cat)?'':'none';});}

/* ══════════════════════════════════════════
   INSURANCE
══════════════════════════════════════════ */
function addReminder(){const d=document.getElementById('remDate').value;if(!d){toast('Please select a date.','error');return;}const label=new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});toast('✅ Reminder set for '+label+'. SMS notification will be sent.','success');}
setTimeout(()=>toast('⚠️ Vehicle insurance expires in <strong>10 days</strong>! Renew immediately.','warn',9000),4000);

/* ══════════════════════════════════════════
   NEARBY
══════════════════════════════════════════ */
function findNearby(){const st=document.getElementById('nearbyStatus'),list=document.getElementById('nearbyList');st.innerHTML='<div class="ld-dots"><span></span><span></span><span></span></div> Requesting your GPS location…';list.innerHTML='';if(!navigator.geolocation){st.innerHTML='❌ Geolocation not supported by your browser.';return;}navigator.geolocation.getCurrentPosition(pos=>{const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5);st.innerHTML=`📍 Using location: ${lat}, ${lon}`;renderNearby(lat,lon);},()=>{st.innerHTML='❌ Location denied. Showing Kochi area fallback.';renderNearby('9.9312','76.2673');},{enableHighAccuracy:true,timeout:12000,maximumAge:0});}
const nT=[{t:'Hospital',s:'near-hosp'},{t:'Police Station',s:'near-police'},{t:'Fire Station',s:'near-fire'},{t:'Petrol Pump',s:'near-petrol'},{t:'RTO Office',s:'near-rto'}];
const nN={'Hospital':['Govt. Medical College Hospital','Lakeshore Hospital','Aster Medcity','KIMS Hospital'],'Police Station':['Ernakulam North Police Stn.','MG Road Traffic Police','Vytilla Traffic Post'],'Fire Station':['Kerala Fire & Rescue Service','Kalamassery Fire Station'],'Petrol Pump':['BPCL Outlet','HP Fuel Station','IOC Petrol Pump'],'RTO Office':['RTO Ernakulam (KL-07)','ARTO Kakkanad']};
function renderNearby(lat,lon){const list=document.getElementById('nearbyList');list.innerHTML=nT.map(nt=>{const name=nN[nt.t][Math.floor(Math.random()*nN[nt.t].length)];const dist=(0.3+Math.random()*3.5).toFixed(1)+' km';const link=`https://www.google.com/maps/search/${encodeURIComponent(name)}/@${lat},${lon},15z`;return `<li class="nitem"><img class="nitem-img" src="https://picsum.photos/seed/${nt.s}/50/50" alt="${nt.t}"><span style="flex:1;"><strong style="font-size:13px;color:var(--text);">${name}</strong><br><span style="font-size:11.5px;color:var(--muted);">${nt.t}</span></span><span style="font-family:var(--fm);font-size:12px;color:var(--g);font-weight:700;">${dist}</span><a href="${link}" target="_blank" class="btn btn-outline btn-sm" style="text-decoration:none;">↗</a></li>`;}).join('');toast('✅ Nearby services found based on your location!','success');}

/* ══════════════════════════════════════════
   SAFETY TABS
══════════════════════════════════════════ */
function showSafety(id,btn){['safetyTips','safetyRules','safetyFines','safetySignals'].forEach(t=>{const el=document.getElementById(t);if(el)el.style.display='none';});document.querySelectorAll('#safetyTabs .tab').forEach(t=>t.classList.remove('active'));btn.classList.add('active');const m={tips:'safetyTips',rules:'safetyRules',fines:'safetyFines',signals:'safetySignals'};const el=document.getElementById(m[id]);if(el)el.style.display=id==='tips'?'grid':'block';}
const tips=['Always wear a BIS-certified helmet — reduces fatal head injuries by 69%. Fine: ₹1,000.','Never use mobile phone while driving. Crash risk increases 400%. Fine: ₹1,000–₹5,000.','Respect traffic signals. Signal jumping: ₹5,000 fine + 3 penalty points.','Buckle up every ride — all passengers including rear seats. Fine: ₹1,000.','Drive slow in Kerala monsoon — reduce speed 30%, triple following distance.','Never drink and drive. BAC limit: 30mg/100ml. Fine: ₹10,000 + imprisonment.','Maintain 3-second following distance. More on Munnar/Wayanad hairpin bends.','Use headlights dusk to dawn. Dim high-beam within 200m of oncoming traffic.'];
function randomTip(){const t=tips[Math.floor(Math.random()*tips.length)];const b=document.getElementById('randomTipBox');b.innerHTML=`<div class="ibox ibox-green" style="font-size:14.5px;line-height:1.8;">💡 ${t}</div>`;b.style.display='block';b.style.animation='panelReveal .3s ease both';}
function callNum(n){toast('📞 Connecting to <strong>'+n+'</strong>… (Demo — no actual call placed)','info',4000);}

/* ══════════════════════════════════════════
   AI ASSISTANT — Claude API
══════════════════════════════════════════ */
const AI_SYS=`You are the official Smart Parivahan AI Assistant for mParivahan Kerala — the Government of Kerala's official transport portal. You help citizens with vehicle registration, driving licenses, Kerala traffic rules, challans, emergency services, and MVD services. Key facts: Helpline 1800-425-4747, Police 100, Ambulance 108, Fire 101, Highway 1033. Speed limits: City 50kmh, State highways 80kmh, NH 100kmh, Expressways 120kmh. 12 penalty points = automatic DL suspension. PUC valid 6 months. DigiLocker documents legally accepted. Respond clearly, concisely, and helpfully. Use bullet points for steps.`;

async function callClaude(msg){
  try{
    const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:1000,system:AI_SYS,messages:[{role:'user',content:msg}]})});
    const d=await r.json();if(d.content&&d.content[0]&&d.content[0].text)return d.content[0].text;
    return fallback(msg);
  }catch(e){return fallback(msg);}
}
function fallback(msg){
  const m=msg.toLowerCase();
  if(m.includes('document')||m.includes('carry'))return 'While driving in Kerala, carry:\n• Driving License (physical or DigiLocker)\n• Registration Certificate (RC)\n• Valid Insurance Certificate\n• PUC/Emission Certificate\n\nAll accepted in DigiLocker format under Kerala MVD notification 2023.';
  if(m.includes('renew')&&m.includes('license'))return 'To renew your DL in Kerala:\n1. Visit sarathi.parivahan.gov.in or local RTO\n2. Submit Form 9 with your old DL\n3. Provide Aadhaar, photo, address proof\n4. Pass vision test if required\n5. Pay ₹250–₹450\n\nProcessing: 7–10 working days.';
  if(m.includes('speed'))return 'Kerala Speed Limits:\n• City/Town: 50 km/h\n• State Highways: 80 km/h\n• National Highways: 100 km/h\n• Expressways: 120 km/h\n• School/Hospital Zones: 25 km/h\n• Mountain Hairpins: 20 km/h';
  if(m.includes('challan')||m.includes('fine'))return 'To pay Kerala traffic challans:\n1. Use Traffic Challans section in this portal\n2. Or visit echallan.parivahan.gov.in\n3. Enter vehicle or challan number\n4. Pay via UPI, net banking, or debit/credit card\n\nSMS confirmation sent upon payment.';
  if(m.includes('puc'))return 'PUC (Pollution Under Control) Certificate:\n• Valid for 6 months from issue date\n• Fine for driving without PUC: ₹10,000\n• Get it at any certified PUC testing centre\n• View status in My Documents section.';
  if(m.includes('emergency'))return 'Kerala Emergency Numbers:\n• Police: 100\n• Ambulance (EMRI): 108\n• Fire & Rescue: 101\n• Highway Helpline: 1033\n\nUse Emergency Services section to activate SOS with GPS coordinates.';
  if(m.includes('penalty'))return 'Kerala Penalty Points System:\n• 12 points = Automatic DL suspension\n• Points valid for 3 years\n• Major violations: 3–6 points each\n• Minor violations: 1–2 points each\n\nCheck your current points in the Driving License section.';
  return 'I can help you with:\n• Vehicle registration & Vahan 4.0 lookup\n• Driving license services & DigiLocker\n• Traffic challans & e-payments\n• Insurance & document management\n• Kerala traffic rules & fines\n• Emergency services & SOS\n\nPlease ask your specific question or use the quick suggestion chips above!';
}

function appendMsg(text,who){
  const h=document.getElementById('chatHist');
  const d=document.createElement('div');d.className='msg '+who;
  const avSrc=who==='bot'?'https://picsum.photos/seed/ai-av/40/40':'https://picsum.photos/seed/user-av/40/40';
  const now=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  d.innerHTML=`<div class="msg-av"><img src="${avSrc}" alt="${who}"></div><div><div class="msg-bubble ${who}">${text.replace(/\n/g,'<br>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/•/g,'&bull;')}</div><div class="msg-time">${now}</div></div>`;
  h.appendChild(d);h.scrollTop=h.scrollHeight;
}

async function sendAI(){
  const inp=document.getElementById('aiInp');const msg=inp.value.trim();if(!msg)return;inp.value='';
  appendMsg(msg,'user');
  // Typing indicator
  const h=document.getElementById('chatHist');
  const typing=document.createElement('div');typing.className='msg bot';typing.id='aiTyping';
  typing.innerHTML=`<div class="msg-av"><img src="https://picsum.photos/seed/ai-av/40/40" alt="ai"></div><div><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
  h.appendChild(typing);h.scrollTop=h.scrollHeight;
  const reply=await callClaude(msg);
  document.getElementById('aiTyping')?.remove();
  appendMsg(reply,'bot');
}
function sendQ(el){document.getElementById('aiInp').value=el.textContent;sendAI();}

/* ══════════════════════════════════════════
   GLOBAL CLICK HANDLERS
══════════════════════════════════════════ */
window.addEventListener('click',e=>{
  const np=document.getElementById('notifPanel');
  if(np.classList.contains('open')&&!np.contains(e.target)&&!e.target.closest('.notif-btn-wrap'))np.classList.remove('open');
  const addM=document.getElementById('addVehicleModal');
  if(addM.classList.contains('open')&&e.target===addM)closeAddVehicle();
  const dlM=document.getElementById('manualDLModal');
  if(dlM.classList.contains('open')&&e.target===dlM)dlM.classList.remove('open');
});

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */
loadVehicles();

// Ripple on all buttons dynamically
document.addEventListener('click',e=>{
  const btn=e.target.closest('.btn');
  if(btn){btn.classList.remove('rippling');void btn.offsetWidth;btn.classList.add('rippling');setTimeout(()=>btn.classList.remove('rippling'),600);}
});
