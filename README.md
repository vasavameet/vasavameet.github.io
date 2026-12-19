<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#070914">
<title>MEET | Neural Learning Command Center</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Orbitron:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{
 --bg:#070914;--panel:rgba(16,22,42,.78);
 --line:rgba(113,139,255,.16);--cyan:#48eaff;
 --purple:#a477ff;--pink:#ff58c8;--text:#edf2ff;
 --muted:#8792b0;
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{
 background:var(--bg);color:var(--text);
 font-family:Inter,sans-serif;min-height:100vh;
 overflow-x:hidden;
}
body:before{
 content:"";position:fixed;inset:0;pointer-events:none;z-index:-2;
 background:
 radial-gradient(ellipse at 15% 10%,rgba(72,234,255,.13),transparent 35%),
 radial-gradient(ellipse at 85% 30%,rgba(164,119,255,.13),transparent 35%),
 radial-gradient(ellipse at 50% 100%,rgba(255,88,200,.08),transparent 40%);
}
#particles{position:fixed;inset:0;pointer-events:none;z-index:-1;overflow:hidden}
.particle{
 position:absolute;width:3px;height:3px;border-radius:50%;
 background:var(--cyan);box-shadow:0 0 12px var(--cyan);
 animation:float linear infinite;opacity:.55;
}
@keyframes float{
 from{transform:translateY(110vh) translateX(0);opacity:0}
 15%{opacity:.7}to{transform:translateY(-10vh) translateX(80px);opacity:0}
}
.layout{display:grid;grid-template-columns:255px 1fr;min-height:100vh}
.sidebar{
 position:sticky;top:0;height:100vh;padding:28px 20px;
 border-right:1px solid var(--line);
 background:rgba(7,9,20,.82);backdrop-filter:blur(25px);
 display:flex;flex-direction:column;z-index:5;
}
.logo{font:800 18px Orbitron;color:var(--cyan);letter-spacing:2px}
.logo span{color:var(--purple)}
.logo-sub{font-size:9px;color:var(--muted);letter-spacing:3px;margin-top:8px}
.profile{
 margin:35px 0 25px;padding:18px;border:1px solid var(--line);
 background:linear-gradient(135deg,rgba(72,234,255,.08),rgba(164,119,255,.08));
 border-radius:15px;
}
.avatar{
 width:44px;height:44px;border-radius:13px;
 display:grid;place-items:center;font:800 19px Orbitron;
 color:var(--cyan);background:rgba(72,234,255,.12);
 border:1px solid rgba(72,234,255,.35);margin-bottom:13px;
}
.profile h3{font-size:14px}
.profile p{font-size:10px;color:var(--muted);margin-top:5px}
.status{display:inline-flex;align-items:center;gap:6px;color:#62efb0;font-size:10px;margin-top:12px}
.dot{width:7px;height:7px;border-radius:50%;background:#62efb0;box-shadow:0 0 10px #62efb0}
.nav-title{font-size:9px;color:#64708e;letter-spacing:2px;margin:15px 0 12px 10px}
nav{display:grid;gap:7px}
nav a{
 text-decoration:none;color:#98a3c0;padding:13px 12px;
 border-radius:10px;font-size:12px;font-weight:600;
 display:flex;gap:12px;align-items:center;transition:.3s;
}
nav a:hover,nav a.active{
 color:var(--cyan);background:rgba(72,234,255,.09);
 box-shadow:inset 3px 0 var(--cyan);
}
.nav-icon{font-size:16px}
.sidebar-bottom{margin-top:auto;color:#65708e;font-size:10px;line-height:2}
main{padding:30px clamp(18px,4vw,55px);max-width:1600px;width:100%;margin:auto}
.topbar{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:38px}
.breadcrumb{font-size:11px;color:var(--muted)}
.breadcrumb b{color:var(--cyan)}
.top-right{display:flex;align-items:center;gap:15px}
.live{font-size:10px;color:#65eeb5;letter-spacing:1px}
.clock{font:12px Orbitron;color:var(--cyan);background:rgba(72,234,255,.07);border:1px solid var(--line);padding:10px 13px;border-radius:9px}
.hero{margin-bottom:32px;position:relative}
.eyebrow{font:10px Orbitron;color:var(--cyan);letter-spacing:3px;margin-bottom:14px}
.hero h1{font-size:clamp(29px,4vw,48px);font-weight:900;letter-spacing:-2px;line-height:1.2}
.gradient{
 background:linear-gradient(90deg,var(--cyan),var(--purple),var(--pink));
 background-clip:text;-webkit-background-clip:text;color:transparent;
}
.hero p{color:var(--muted);font-size:13px;margin-top:13px;line-height:1.8}
.hero-actions{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}
.btn{
 border:1px solid rgba(72,234,255,.4);padding:11px 17px;border-radius:9px;
 background:rgba(72,234,255,.09);color:var(--cyan);
 font-size:11px;font-weight:700;cursor:pointer;transition:.3s;
}
.btn:hover{background:var(--cyan);color:#07101c;box-shadow:0 0 25px rgba(72,234,255,.3);transform:translateY(-2px)}
.btn.secondary{border-color:var(--line);color:#aeb9d6;background:rgba(255,255,255,.025)}
.section-heading{display:flex;align-items:center;justify-content:space-between;margin:36px 0 16px;gap:10px}
.section-heading h2{font:600 13px Orbitron;letter-spacing:1px}
.section-heading span{font-size:10px;color:var(--muted)}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}
.panel{
 border:1px solid var(--line);border-radius:16px;
 background:linear-gradient(145deg,rgba(20,27,51,.86),rgba(10,14,30,.88));
 backdrop-filter:blur(15px);padding:20px;position:relative;overflow:hidden;
 transition:transform .3s,border-color .3s,box-shadow .3s;
}
.panel:after{
 content:"";position:absolute;width:130px;height:130px;
 right:-65px;top:-65px;border-radius:50%;
 background:rgba(72,234,255,.06);filter:blur(20px);pointer-events:none;
}
.panel:hover{transform:translateY(-5px);border-color:rgba(72,234,255,.45);box-shadow:0 12px 35px rgba(0,0,0,.25),0 0 20px rgba(72,234,255,.06)}
.stat-label{font-size:10px;color:var(--muted);letter-spacing:1px}
.stat-number{font:700 27px Orbitron;margin-top:13px}
.stat-note{font-size:10px;color:#75e8c0;margin-top:9px}
.stat-icon{position:absolute;right:18px;top:18px;font-size:21px;opacity:.8}
.stat-line{height:3px;background:rgba(255,255,255,.06);margin-top:17px;border-radius:5px;overflow:hidden}
.stat-line div{height:100%;background:linear-gradient(90deg,var(--cyan),var(--purple));width:0;transition:1.2s}
.content-grid{display:grid;grid-template-columns:1.5fr 1fr;gap:17px}
.skill-list{display:grid;gap:18px}
.skill-top{display:flex;justify-content:space-between;align-items:center;font-size:11px;margin-bottom:9px}
.skill-top span:last-child{font:600 11px Orbitron;color:var(--cyan)}
.track{height:7px;background:rgba(255,255,255,.07);border-radius:10px;overflow:hidden}
.fill{height:100%;border-radius:10px;background:linear-gradient(90deg,var(--cyan),var(--purple),var(--pink));width:0;transition:width 1s ease}
.skill-controls{display:flex;align-items:center;gap:12px;margin-top:10px}
.skill-controls input{width:100%;accent-color:var(--cyan);cursor:pointer}
.skill-controls small{font-size:9px;color:var(--muted);white-space:nowrap}
.ring-wrap{display:flex;justify-content:center;align-items:center;gap:20px;flex-wrap:wrap}
.ring{
 width:175px;height:175px;border-radius:50%;display:grid;place-items:center;
 background:conic-gradient(var(--cyan) var(--degree),rgba(255,255,255,.07) 0);
 position:relative;box-shadow:0 0 35px rgba(72,234,255,.08);
}
.ring:before{content:"";position:absolute;inset:11px;border-radius:50%;background:#101629;border:1px solid var(--line)}
.ring-content{position:relative;text-align:center}
.ring-content strong{font:700 29px Orbitron;color:var(--cyan)}
.ring-content small{display:block;color:var(--muted);font-size:9px;margin-top:6px;letter-spacing:1px}
.ring-details{display:grid;gap:13px}
.ring-details div{font-size:10px;color:var(--muted)}
.ring-details b{display:block;color:var(--text);font-size:15px;margin-top:4px}
.mission{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.mission-item{padding:16px;border-radius:12px;background:rgba(255,255,255,.025);border:1px solid var(--line)}
.mission-item span{font-size:20px}
.mission-item h4{font-size:11px;margin-top:12px}
.mission-item p{font-size:10px;color:var(--muted);margin-top:6px;line-height:1.6}
.activity{display:grid;grid-template-columns:repeat(14,1fr);gap:5px;margin-top:16px}
.activity i{aspect-ratio:1;border-radius:3px;background:rgba(72,234,255,.08);border:1px solid rgba(72,234,255,.05)}
.activity i:nth-child(3n){background:rgba(72,234,255,.22)}
.activity i:nth-child(5n){background:rgba(164,119,255,.35)}
.activity i:nth-child(7n){background:rgba(255,88,200,.28)}
.quote{font-size:16px;font-weight:700;line-height:1.7}
.quote span{color:var(--cyan)}
footer{text-align:center;color:#65708e;font-size:9px;letter-spacing:2px;padding:35px 0 10px}
.toast{
 position:fixed;bottom:25px;right:25px;background:#17243b;
 border:1px solid rgba(72,234,255,.4);color:var(--cyan);
 padding:14px 20px;border-radius:10px;font-size:11px;
 opacity:0;transform:translateY(15px);transition:.3s;pointer-events:none;z-index:10
}
.toast.show{opacity:1;transform:translateY(0)}
@media(max-width:1050px){.grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:750px){
 .layout{grid-template-columns:1fr}
 .sidebar{position:relative;height:auto;padding:17px;display:block}
 .profile,.nav-title,.sidebar-bottom{display:none}
 nav{display:flex;overflow-x:auto;margin-top:17px;padding-bottom:4px}
 nav a{white-space:nowrap;padding:10px;font-size:10px}
 .topbar{margin-bottom:28px}
 main{padding:22px 16px}
 .content-grid{grid-template-columns:1fr}
 .mission{grid-template-columns:1fr}
 .hero h1{letter-spacing:-1px}
}
@media(max-width:430px){.grid{grid-template-columns:1fr 1fr;gap:9px}.panel{padding:14px}.stat-number{font-size:20px}.ring{width:145px;height:145px}}
</style>
</head>
<body>
<div id="particles"></div>
<div class="layout">
<aside class="sidebar">
 <div class="logo">MEET<span>.OS</span></div>
 <div class="logo-sub">NEURAL COMMAND CENTER</div>
 <div class="profile">
  <div class="avatar">MV</div>
  <h3>MEETKUMAR VASAVA</h3>
  <p>Developer · AI Enthusiast</p>
  <div class="status"><i class="dot"></i> SYSTEM ONLINE</div>
 </div>
 <div class="nav-title">WORKSPACE</div>
 <nav>
  <a href="#overview" class="active"><span class="nav-icon">◈</span> Overview</a>
  <a href="#skills"><span class="nav-icon">⌘</span> Skill Matrix</a>
  <a href="#analytics"><span class="nav-icon">◉</span> Analytics</a>
  <a href="#missions"><span class="nav-icon">✧</span> My Missions</a>
 </nav>
 <div class="sidebar-bottom">SYSTEM VERSION 2.0<br>DESIGNED FOR GROWTH<br>© 2026 MEET VASAVA</div>
</aside>

<main>
 <div class="topbar">
  <div class="breadcrumb">WORKSPACE / <b>OVERVIEW</b></div>
  <div class="top-right"><span class="live">● LIVE SYSTEM</span><div class="clock" id="clock">00:00:00</div></div>
 </div>

 <section class="hero" id="overview">
  <div class="eyebrow">WELCOME BACK, DEVELOPER</div>
  <h1>BUILD YOUR <span class="gradient">NEXT LEVEL.</span></h1>
  <p>Your personal growth command center. Track your skills, measure your progress,<br>and turn your learning goals into real-world capabilities.</p>
  <div class="hero-actions">
   <button class="btn" onclick="document.getElementById('skills').scrollIntoView({behavior:'smooth'})">⚡ UPDATE MY SKILLS</button>
   <button class="btn secondary" onclick="resetAll()">↻ RESET TRACKER</button>
  </div>
 </section>

 <div class="section-heading"><h2>◈ PERFORMANCE OVERVIEW</h2><span>PERSONAL ANALYTICS</span></div>
 <div class="grid">
  <div class="panel">
   <span class="stat-icon">⚡</span><div class="stat-label">TOTAL PROGRESS</div>
   <div class="stat-number gradient" id="statTotal">0%</div>
   <div class="stat-note">Your combined skill growth</div>
   <div class="stat-line"><div id="lineTotal"></div></div>
  </div>
  <div class="panel">
   <span class="stat-icon">◈</span><div class="stat-label">ACTIVE SKILLS</div>
   <div class="stat-number" id="statSkills">05</div>
   <div class="stat-note">Skills in your learning journey</div>
   <div class="stat-line"><div style="width:100%"></div></div>
  </div>
  <div class="panel">
   <span class="stat-icon">✧</span><div class="stat-label">SKILLS MASTERED</div>
   <div class="stat-number" id="statMastered">00</div>
   <div class="stat-note">Skills reaching 100%</div>
   <div class="stat-line"><div id="lineMastered"></div></div>
  </div>
  <div class="panel">
   <span class="stat-icon">🎯</span><div class="stat-label">NEXT MILESTONE</div>
   <div class="stat-number" id="statNext">50%</div>
   <div class="stat-note">Next overall progress target</div>
   <div class="stat-line"><div id="lineNext"></div></div>
  </div>
 </div>

 <div class="section-heading" id="skills"><h2>⌘ SKILL MATRIX</h2><span>MOVE SLIDERS TO UPDATE</span></div>
 <div class="content-grid">
  <section class="panel">
   <div class="section-heading" style="margin:0 0 22px"><h2>CORE TECHNOLOGY SKILLS</h2><span>01—05</span></div>
   <div class="skill-list" id="skillList"></div>
  </section>
  <section class="panel" id="analytics">
   <div class="section-heading" style="margin:0 0 22px"><h2>GROWTH ANALYTICS</h2></div>
   <div class="ring-wrap">
    <div class="ring" id="ring" style="--degree:0deg">
     <div class="ring-content"><strong id="ringValue">0%</strong><small>OVERALL LEVEL</small></div>
    </div>
    <div class="ring-details">
     <div>AVERAGE PROGRESS<b id="average">0%</b></div>
     <div>REMAINING<b id="remaining">100%</b></div>
     <div>COMPLETED SKILLS<b id="completed">0 / 5</b></div>
    </div>
   </div>
   <div style="margin-top:25px;padding:15px;border-radius:10px;background:rgba(72,234,255,.05);border:1px solid var(--line)">
    <div class="stat-label">SYSTEM INSIGHT</div>
    <p id="insight" style="font-size:11px;color:#b9c5df;line-height:1.7;margin-top:8px">Your learning journey starts here.</p>
   </div>
  </section>
 </div>

 <div class="section-heading" id="missions"><h2>✧ DEVELOPMENT MISSIONS</h2><span>YOUR CURRENT FOCUS</span></div>
 <div class="mission">
  <div class="mission-item"><span>🤖</span><h4>AI & MACHINE LEARNING</h4><p>Explore intelligent systems, model training and AI innovation.</p></div>
  <div class="mission-item"><span>🛡️</span><h4>CYBERSECURITY</h4><p>Build security awareness and develop AI-powered protection tools.</p></div>
  <div class="mission-item"><span>💻</span><h4>FULL STACK DEVELOPMENT</h4><p>Create professional websites and powerful web applications.</p></div>
 </div>

 <div class="section-heading"><h2>◉ ACTIVITY VISUALIZER</h2><span>DECORATIVE VISUAL · NOT REAL ACTIVITY DATA</span></div>
 <div class="panel">
  <div class="stat-label">YOUR DEVELOPER JOURNEY</div>
  <div class="activity" id="activity"></div>
  <p style="font-size:10px;color:var(--muted);margin-top:12px">A visual reminder to keep learning and building consistently.</p>
 </div>

 <div class="panel" style="margin-top:17px;text-align:center">
  <div class="quote">"DON'T JUST LEARN TECHNOLOGY.<br><span>BUILD THE FUTURE WITH IT.</span>"</div>
  <p style="font-size:10px;color:var(--muted);margin-top:12px">— MEET VASAVA</p>
 </div>

 <footer>MEET.OS · NEURAL LEARNING COMMAND CENTER · MADE BY VASAVA MEET</footer>
</main>
</div>
<div class="toast" id="toast">✓ Progress saved successfully</div>

<script>
const defaultSkills=[
 {name:"Artificial Intelligence",icon:"🤖",value:35},
 {name:"Machine Learning",icon:"🧠",value:25},
 {name:"Cybersecurity",icon:"🛡️",value:30},
 {name:"Full Stack Development",icon:"💻",value:60},
 {name:"Advanced Web Technologies",icon:"🌐",value:45}
];

let skills=defaultSkills.map(s=>({...s}));
try{
 const saved=JSON.parse(localStorage.getItem("meetOSSkills"));
 if(Array.isArray(saved)&&saved.length===skills.length){
  saved.forEach((v,i)=>{if(Number.isFinite(v))skills[i].value=Math.max(0,Math.min(100,v));});
 }
}catch(e){}

const $=id=>document.getElementById(id);
function renderSkills(){
 $("skillList").innerHTML=skills.map((s,i)=>`
 <div>
  <div class="skill-top"><span>${s.icon} &nbsp;${s.name}</span><span id="val${i}">${s.value}%</span></div>
  <div class="track"><div class="fill" id="fill${i}" style="width:${s.value}%"></div></div>
  <div class="skill-controls">
   <small>0%</small>
   <input type="range" min="0" max="100" value="${s.value}" aria-label="${s.name} progress" oninput="changeSkill(${i},this.value)">
   <small>100%</small>
  </div>
 </div>`).join("");
}
function changeSkill(i,v){
 skills[i].value=Number(v);
 $("val"+i).textContent=v+"%";
 $("fill"+i).style.width=v+"%";
 try{localStorage.setItem("meetOSSkills",JSON.stringify(skills.map(s=>s.value)));}catch(e){}
 updateDashboard();
 showToast();
}
function updateDashboard(){
 const total=Math.round(skills.reduce((a,s)=>a+s.value,0)/skills.length);
 const mastered=skills.filter(s=>s.value===100).length;
 const next=Math.min(100,(Math.floor(total/10)+1)*10);
 $("statTotal").textContent=total+"%";
 $("lineTotal").style.width=total+"%";
 $("statMastered").textContent=String(mastered).padStart(2,"0");
 $("lineMastered").style.width=(mastered/skills.length*100)+"%";
 $("statNext").textContent=next+"%";
 $("lineNext").style.width=(total/next*100)+"%";
 $("ringValue").textContent=total+"%";
 $("ring").style.setProperty("--degree",(total*3.6)+"deg");
 $("average").textContent=total+"%";
 $("remaining").textContent=(100-total)+"%";
 $("completed").textContent=mastered+" / "+skills.length;
 $("insight").textContent=total===100?"Outstanding! All your tracked skills have reached 100%.":total>=70?"Excellent momentum! Keep refining your skills and building real projects.":total>=40?"Great progress! Consistency will take your skills to the next level.":"Every expert starts somewhere. Keep learning and move forward one step at a time.";
}
function showToast(){
 const t=$("toast");t.classList.add("show");
 clearTimeout(window.toastTimer);
 window.toastTimer=setTimeout(()=>t.classList.remove("show"),1300);
}
function resetAll(){
 if(!confirm("Are you sure you want to reset all skill progress?"))return;
 skills.forEach((s,i)=>s.value=defaultSkills[i].value);
 try{localStorage.removeItem("meetOSSkills");}catch(e){}
 renderSkills();updateDashboard();showToast();
}
function updateClock(){
 $("clock").textContent=new Date().toLocaleTimeString("en-IN",{hour12:false});
}
setInterval(updateClock,1000);updateClock();
renderSkills();updateDashboard();

for(let i=0;i<45;i++){
 const p=document.createElement("i");p.className="particle";
 p.style.left=Math.random()*100+"%";
 p.style.animationDuration=(9+Math.random()*17)+"s";
 p.style.animationDelay=(-Math.random()*20)+"s";
 p.style.opacity=.2+Math.random()*.6;
 $("particles").appendChild(p);
}
for(let i=0;i<84;i++){
 const p=document.createElement("i");
 $("activity").appendChild(p);
}
document.querySelectorAll("nav a").forEach(a=>{
 a.addEventListener("click",()=>{
  document.querySelectorAll("nav a").forEach(n=>n.classList.remove("active"));
  a.classList.add("active");
 });
});
</script>
</body>
</html>
