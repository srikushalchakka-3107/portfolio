    // =======================
// Mobile Menu Toggle
// =======================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});

// =======================
// Sticky Navbar Shadow
// =======================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        header.style.boxShadow =
            "0 8px 20px rgba(0,0,0,0.4)";

    } else {

        header.style.boxShadow = "none";

    }

});

// =======================
// Active Navigation
// =======================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =======================
// Fade-in Animation
// =======================

const hiddenElements = document.querySelectorAll(
".about-card,.skill-card,.project-card,.contact-box,.info-box"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0px)";

}

});

},{
threshold:0.2
});

hiddenElements.forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(50px)";
el.style.transition="all .8s ease";

observer.observe(el);

});

// =======================
// Typing Effect
// =======================

const words = [

"AI & ML Student",

"Web Developer",

"Python Programmer",

"Problem Solver"

];

let wordIndex = 0;
let charIndex = 0;

const subtitle = document.querySelector(".hero h3");

function typeWord(){

if(charIndex < words[wordIndex].length){

subtitle.textContent += words[wordIndex].charAt(charIndex);

charIndex++;

setTimeout(typeWord,120);

}

else{

setTimeout(eraseWord,1500);

}

}

function eraseWord(){

if(charIndex>0){

subtitle.textContent=words[wordIndex].substring(0,charIndex-1);

charIndex--;

setTimeout(eraseWord,60);

}

else{

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

setTimeout(typeWord,300);

}

}

subtitle.textContent="";

typeWord();

// =======================
// Scroll to Top Button
// =======================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#4f8cff";
topBtn.style.color="#fff";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.boxShadow="0 0 20px #4f8cff";
topBtn.style.transition=".3s";

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// =======================
// Skill Card Hover Animation
// =======================

const cards=document.querySelectorAll(".skill-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;
const y=e.clientY-rect.top;

card.style.background=
`radial-gradient(circle at ${x}px ${y}px,#4f8cff,#2a3247)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="#2a3247";

});

});

console.log("Portfolio Loaded Successfully 🚀");