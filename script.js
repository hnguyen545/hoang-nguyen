/* ==================================
   RIN MEDIA PREMIUM JS v3
   MAIN.JS
================================== */

/* ==========================
PRELOADER
========================== */

window.addEventListener("load", () => {

const loader = document.querySelector(".preloader");

if(loader){

loader.style.opacity = "0";

setTimeout(() => {
loader.style.display = "none";
}, 600);

}

});

/* ==========================
HEADER SCROLL
========================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

if(window.scrollY > 50){

header.style.background =
"rgba(2,6,23,.95)";

header.style.boxShadow =
"0 10px 30px rgba(0,0,0,.3)";

}else{

header.style.background =
"rgba(2,6,23,.85)";

header.style.boxShadow =
"none";

}

});

/* ==========================
COUNTER ANIMATION
========================== */

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

const updateCounter = () => {

const target =
+counter.getAttribute("data-target");

const count =
+counter.innerText;

const increment =
target / 100;

if(count < target){

counter.innerText =
Math.ceil(count + increment);

setTimeout(updateCounter,15);

}else{

counter.innerText = target;

}

};

updateCounter();

});

/* ==========================
SCROLL REVEAL
========================== */

const reveals =
document.querySelectorAll(
".product-card,.category-card,.stat-card,.sidebar"
);

function revealElements(){

const trigger =
window.innerHeight - 100;

reveals.forEach(el=>{

const top =
el.getBoundingClientRect().top;

if(top < trigger){

el.style.opacity = "1";
el.style.transform =
"translateY(0px)";

}

});

}

reveals.forEach(el=>{

el.style.opacity = "0";
el.style.transform =
"translateY(40px)";
el.style.transition =
".7s ease";

});

window.addEventListener(
"scroll",
revealElements
);

revealElements();

/* ==========================
CARD HOVER EFFECT
========================== */

const cards =
document.querySelectorAll(
".product-card"
);

cards.forEach(card=>{

card.addEventListener(
"mousemove",
(e)=>{

const rect =
card.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

card.style.background =
`radial-gradient(
circle at ${x}px ${y}px,
rgba(59,130,246,.20),
#09172b 45%
)`;

});

card.addEventListener(
"mouseleave",
()=>{

card.style.background =
"#09172b";

});

});

/* ==========================
FLOAT CHAT
========================== */

const chatBtn =
document.querySelector(".float-chat");

if(chatBtn){

chatBtn.addEventListener(
"click",
()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

}

/* ==========================
ACTIVE FILTER
========================== */

const filters =
document.querySelectorAll(
".filter-item"
);

filters.forEach(item=>{

item.addEventListener(
"click",
()=>{

filters.forEach(i=>
i.classList.remove("active")
);

item.classList.add("active");

});

});

/* ==========================
SEARCH PRODUCTS
========================== */

const searchInput =
document.querySelector(
"#searchInput"
);

if(searchInput){

searchInput.addEventListener(
"keyup",
function(){

const value =
this.value.toLowerCase();

const products =
document.querySelectorAll(
".product-card"
);

products.forEach(card=>{

const title =
card.innerText.toLowerCase();

if(title.includes(value)){

card.style.display =
"block";

}else{

card.style.display =
"none";

}

});

});

}

/* ==========================
PRODUCT BUTTON EFFECT
========================== */

const buyButtons =
document.querySelectorAll(
".buy-btn"
);

buyButtons.forEach(btn=>{

btn.addEventListener(
"click",
function(){

this.innerHTML =
"✔ Đã thêm giỏ hàng";

this.style.background =
"linear-gradient(90deg,#10b981,#22c55e)";

});

});

/* ==========================
PARALLAX HERO
========================== */

const hero =
document.querySelector(".hero");

window.addEventListener(
"mousemove",
(e)=>{

if(!hero) return;

const x =
(e.clientX /
window.innerWidth - .5)
* 30;

const y =
(e.clientY /
window.innerHeight - .5)
* 30;

hero.style.transform =
`translate(${x}px,${y}px)`;

});

/* ==========================
PARTICLES
========================== */

const canvas =
document.getElementById(
"particles"
);

if(canvas){

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let particles = [];

for(let i=0;i<120;i++){

particles.push({

x:Math.random()
* canvas.width,

y:Math.random()
* canvas.height,

size:Math.random()*3,

speed:
Math.random()*0.7

});

}

function draw(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

ctx.fillStyle =
"rgba(59,130,246,.8)";

particles.forEach(p=>{

ctx.beginPath();

ctx.arc(
p.x,
p.y,
p.size,
0,
Math.PI*2
);

ctx.fill();

p.y -= p.speed;

if(p.y < 0){

p.y =
canvas.height;

p.x =
Math.random()
* canvas.width;

}

});

requestAnimationFrame(draw);

}

draw();

window.addEventListener(
"resize",
()=>{

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

});

}

/* ==========================
NUMBER FORMAT
========================== */

document
.querySelectorAll(".price")
.forEach(price=>{

const value =
parseInt(
price.innerText.replace(
/[^0-9]/g,
""
)
);

if(value){

price.innerText =
value.toLocaleString("vi-VN")
+ " đ";

}

});

/* ==========================
BACK TO TOP
========================== */

const backTop =
document.createElement("div");

backTop.className =
"back-top";

backTop.innerHTML =
"↑";

document.body.appendChild(
backTop
);

Object.assign(
backTop.style,
{
position:"fixed",
right:"30px",
bottom:"120px",
width:"55px",
height:"55px",
borderRadius:"50%",
background:
"linear-gradient(90deg,#2563ff,#8b5cf6)",
display:"flex",
alignItems:"center",
justifyContent:"center",
fontSize:"24px",
cursor:"pointer",
opacity:"0",
transition:".3s",
zIndex:"999"
}
);

window.addEventListener(
"scroll",
()=>{

if(window.scrollY > 300){

backTop.style.opacity =
"1";

}else{

backTop.style.opacity =
"0";

}

});

backTop.onclick = ()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

};

/* ==========================
TEXT GLOW EFFECT
========================== */

const glowTitles =
document.querySelectorAll(
".section-title"
);

setInterval(()=>{

glowTitles.forEach(title=>{

title.style.textShadow =
`
0 0 10px rgba(37,99,255,.6),
0 0 20px rgba(139,92,246,.5)
`;

setTimeout(()=>{

title.style.textShadow =
"none";

},1200);

});

},2500);

/* ==========================
RIN MEDIA
========================== */

console.log(
"%cRIN MEDIA PREMIUM UI",
"color:#3b82f6;font-size:22px;font-weight:bold;"
);