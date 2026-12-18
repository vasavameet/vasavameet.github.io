const roles=["Developer","AI Enthusiast","Web Creator","Digital Marketing Learner"];
let roleIndex=0;const role=document.getElementById("typed-role");
setInterval(()=>{roleIndex=(roleIndex+1)%roles.length;role.style.opacity=0;setTimeout(()=>{role.textContent=roles[roleIndex];role.style.opacity=1},220)},2200);
document.querySelector(".menu-toggle").addEventListener("click",e=>{const nav=document.getElementById("nav");const open=nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",String(open))});
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>{document.getElementById("nav").classList.remove("open");document.querySelector(".menu-toggle").setAttribute("aria-expanded","false")}));
document.querySelector(".accordion").addEventListener("click",e=>{const b=e.currentTarget;const open=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",String(!open))});
document.getElementById("year").textContent=new Date().getFullYear();