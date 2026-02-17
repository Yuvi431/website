

        /* STICKY HEADER SHADOW */

        const header = document.querySelector("header");

        window.addEventListener("scroll", () => {
            if (window.scrollY > 20) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        });

        document.addEventListener("DOMContentLoaded", () => {

            /* NAVBAR */

            const ham = document.getElementById("hamburger");
            const nav = document.getElementById("nav");

            if (ham) {
                ham.addEventListener("click", () => {
                    nav.classList.toggle("active");
                });
            }

            /* HERO FADE */

            window.addEventListener("load", () => {
                const hero = document.getElementById("hero");
                if (hero) hero.classList.add("show");
            });


            /* GALLERY REVEAL */

            const gallery = document.getElementById("gallery");
            const items = document.querySelectorAll(".gallery-item");

            if (gallery) {

                const galleryObserver = new IntersectionObserver(entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            gallery.classList.add("show");

                            items.forEach((item, index) => {
                                setTimeout(() => {
                                    item.classList.add("show");
                                }, index * 150);
                            });

                        }

                    });

                }, { threshold: .2 });

                galleryObserver.observe(gallery);

            }



            /* ===== GALLERY FULLSCREEN ===== */

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

galleryImages.forEach(img=>{
img.addEventListener("click",()=>{
lightbox.style.display="flex";
lightboxImg.src=img.src;
});
});

lightboxClose.addEventListener("click",()=>{
lightbox.style.display="none";
});

lightbox.addEventListener("click",(e)=>{
if(e.target!==lightboxImg){
lightbox.style.display="none";
}
});



            /* STATS COUNTER */

            const stats = document.querySelectorAll(".stat h2");
            const blocks = document.querySelectorAll(".stat");
            const statsSection = document.getElementById("stats");

            if (statsSection) {

                const statsObserver = new IntersectionObserver(entries => {

                    if (entries[0].isIntersecting) {

                        blocks.forEach((el, i) => {
                            setTimeout(() => el.classList.add("show"), i * 150);
                        });

                        stats.forEach(counter => {

                            const target = +counter.dataset.target;
                            let count = 0;
                            const speed = target / 80;

                            const update = () => {

                                count += speed;

                                if (count < target) {
                                    counter.innerText = Math.floor(count);
                                    requestAnimationFrame(update);
                                } else {
                                    counter.innerText =
                                        target >= 1000 ? (target / 1000).toFixed(1) + "K" : target;
                                }

                            };

                            update();

                        });

                        statsObserver.disconnect();

                    }

                }, { threshold: .4 });

                statsObserver.observe(statsSection);

            }

        });


/* ================= SCROLL REVEAL WITH REVERSE ================= */

const reveals = document.querySelectorAll(".reveal, .reveal-right, .reveal-scale");

const revealObserver = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){
entry.target.classList.add("show");
}else{
entry.target.classList.remove("show"); // reverse animation
}

});

},{threshold:0.2});

reveals.forEach(el=>revealObserver.observe(el));



        /* PAGE LOADER */

        window.addEventListener("load", () => {
            const loader = document.getElementById("page-loader");
            if (loader) {
                loader.classList.add("hide");
            }
        });

        /* ================= DARK MODE TOGGLE (NON-DESTRUCTIVE) ================= */

const darkBtn = document.createElement("button");
darkBtn.innerHTML = "🌙";
darkBtn.style.position = "fixed";
darkBtn.style.bottom = "40px";
darkBtn.style.right = "40px";
darkBtn.style.width = "70px";
darkBtn.style.height = "70px";
darkBtn.style.borderRadius = "50%";
darkBtn.style.border = "none";
darkBtn.style.cursor = "pointer";
darkBtn.style.fontSize = "20px";
darkBtn.style.zIndex = "99999";
darkBtn.style.background = "rgb(255 255 255)";
darkBtn.style.color = "white";
darkBtn.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
document.body.appendChild(darkBtn);

/* Restore mode */

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");
darkBtn.innerHTML="☀️";
darkBtn.style.background="#182035";
}

/* Toggle */

darkBtn.onclick=()=>{
document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
darkBtn.innerHTML="☀️";
darkBtn.style.background="rgb(255 255 255)";   // DARK MODE COLOR
localStorage.setItem("theme","dark");
}else{
darkBtn.innerHTML="🌙";
darkBtn.style.background="#182035 "; // LIGHT MODE COLOR
localStorage.setItem("theme","light");
}
};

/* Inject dark CSS */

const darkStyle=document.createElement("style");
darkStyle.innerHTML=`

body.dark{
background:#0f172a;
color:#e5e7eb;
transition:.4s;
}

/* YOUR ADDED RULES */

body.dark .stats{
background: #11192f;
}

body.dark .stat h2{
color:#ffffff;
}

body.dark .hamburger span {
    width: 25px;
    height: 2px;
    background: #ffffff;
}

body.dark .form-box h2{
color:#ffffff;
}

body.dark .logo{
color:#ffffff;
}

body.dark .hero-content h1{
font-size:30px;
color:#ffffff;
margin-bottom:20px;
line-height:1.2;
}


body.dark h2{
color:#ffffff;
}


body.dark .gallery {
    background-color: #182035;
    padding: 100px 20px;
}

body.dark .testimonials {
            BACKGROUND-COLOR: #182035;
        }


body.dark .services-main-title {
    color: white;
    }

body.dark .services-card {
    min-width: 300px;
    background: #020617;
    text-align: center;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgb(141 136 136 / 22%);
    }

   body.dark .services-card h3{
    color: rgb(255, 255, 255);

}

body.dark .services-card p{
  color:#ffffff;

}


/* EXISTING DARK STYLES */

body.dark header,
body.dark .card,
body.dark .form-box,
body.dark footer{
background:#020617;
color:white;
}

body.dark nav a,
body.dark p,
body.dark .role,
body.dark .copy{
color:#cbd5f5;
}

body.dark input,
body.dark textarea{
background:#020617;
color:white;
border-color:#334155;
}

body.dark .gallery-item img{
filter:brightness(.85);
}

body.dark button{
background:#182035;
}

body.dark .map iframe{
filter:invert(.9) hue-rotate(180deg);
}


body.dark .water{
position:absolute;
Right:-50%;
left:-50%;
top:100%;
width:200%;
height:200%;
background:
radial-gradient(circle at 30% 30%, rgba(90, 89, 92, 0.35), transparent 40%),
radial-gradient(circle at 70% 60%, rgba(63, 67, 128, 0.377), transparent 45%),
#0f12af;
border-radius:40%;
transition:10s ease;
}



`;
document.head.appendChild(darkStyle);






// ==================== 
/* SERVICES REVEAL */

const serviceCards = document.querySelectorAll('.services-card');

const serviceObserver = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add('show');
}
});
},{threshold:.2});

serviceCards.forEach(card=>serviceObserver.observe(card));


// =====================================================
// slide the images 
const slides=document.querySelectorAll(".slide");
let index=0;

setInterval(()=>{
slides[index].classList.remove("active");
index=(index+1)%slides.length;
slides[index].classList.add("active");
},3500);




