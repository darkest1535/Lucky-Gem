const toggle=document.getElementById("menuToggle"),drawer=document.getElementById("drawer"),close=document.getElementById("drawerClose"),scrim=document.getElementById("scrim");
function setMenu(open){drawer.classList.toggle("open",open);scrim.classList.toggle("show",open);document.body.classList.toggle("menu-open",open);toggle.setAttribute("aria-expanded",String(open));drawer.setAttribute("aria-hidden",String(!open));}
toggle.addEventListener("click",()=>setMenu(true));close.addEventListener("click",()=>setMenu(false));scrim.addEventListener("click",()=>setMenu(false));drawer.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.getElementById("year").textContent=new Date().getFullYear();
const number=window.LUCKY_GEM_CONFIG?.whatsappNumber||"";
const wa=document.getElementById("whatsappLink");
if(number && !number.includes("ADD_")){wa.href=`https://wa.me/${number}?text=${encodeURIComponent("Hello Lucky Gem, I would like to enquire about your jewellery collections.")}`;}else{wa.href="#visit";wa.addEventListener("click",e=>{e.preventDefault();alert("Please add your WhatsApp number in config.js before publishing.");});}
