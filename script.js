/* =========================================================
PZCOPY & DESIGNS — ELITE CREATIVE STUDIO SCRIPT
Designed For:
✔ Premium UX
✔ Creative Agency Feel
✔ Modern Visual Interactions
✔ Conversion Focused Experience
========================================================= */


/* =========================================================
PRELOADER
========================================================= */

window.addEventListener("load", () => {

  const preloader =
  document.querySelector(".preloader");

  preloader.style.opacity = "0";

  preloader.style.visibility = "hidden";

  preloader.style.transition =
  "1s ease";

});


/* =========================================================
CUSTOM CURSOR
========================================================= */

const cursor =
document.createElement("div");

cursor.classList.add("custom-cursor");

document.body.appendChild(cursor);

cursor.style.cssText = `
position:fixed;
width:25px;
height:25px;
border-radius:50%;
background:rgba(255,255,255,.7);
backdrop-filter:blur(5px);
pointer-events:none;
z-index:999999;
transform:translate(-50%,-50%);
mix-blend-mode:difference;
transition:
transform .08s linear;
`;

window.addEventListener("mousemove",(e)=>{

  cursor.style.left =
  e.clientX + "px";

  cursor.style.top =
  e.clientY + "px";

});


/* =========================================================
MAGNETIC BUTTON EFFECT
========================================================= */

const magneticButtons =
document.querySelectorAll(
".btn-primary,.btn-secondary,.nav-btn"
);

magneticButtons.forEach((btn)=>{

  btn.addEventListener("mousemove",(e)=>{

    const rect =
    btn.getBoundingClientRect();

    const x =
    e.clientX - rect.left -
    rect.width / 2;

    const y =
    e.clientY - rect.top -
    rect.height / 2;

    btn.style.transform =
    `translate(${x * .18}px,
    ${y * .18}px)
    scale(1.06)`;

  });

  btn.addEventListener("mouseleave",()=>{

    btn.style.transform =
    "translate(0,0) scale(1)";

  });

});


/* =========================================================
NAVBAR BACKGROUND ON SCROLL
========================================================= */

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

  if(window.scrollY > 80){

    navbar.style.background =
    "rgba(0,0,0,.75)";

    navbar.style.padding =
    "14px 7%";

    navbar.style.boxShadow =
    "0 10px 40px rgba(0,0,0,.25)";

  }

  else{

    navbar.style.background =
    "rgba(0,0,0,.35)";

    navbar.style.padding =
    "20px 7%";

    navbar.style.boxShadow =
    "none";

  }

});


/* =========================================================
SCROLL REVEAL ANIMATION
========================================================= */

const revealElements =
document.querySelectorAll(
".service-card,.portfolio-card,.why-card,.partner-card,.contact-box,.stat-box"
);

function revealOnScroll(){

  const triggerBottom =
  window.innerHeight * 0.85;

  revealElements.forEach((el)=>{

    const rect =
    el.getBoundingClientRect();

    if(rect.top < triggerBottom){

      el.style.opacity = "1";

      el.style.transform =
      "translateY(0px) scale(1)";

    }

  });

}

revealElements.forEach((el)=>{

  el.style.opacity = "0";

  el.style.transform =
  "translateY(90px) scale(.95)";

  el.style.transition =
  "all 1s cubic-bezier(.17,.67,.2,1)";

});

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();


/* =========================================================
3D TILT CARD EFFECT
========================================================= */

const tiltCards =
document.querySelectorAll(
".service-card,.why-card,.portfolio-card"
);

tiltCards.forEach((card)=>{

  card.addEventListener("mousemove",(e)=>{

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const rotateX =
    ((y - rect.height/2) / 18);

    const rotateY =
    ((x - rect.width/2) / -18);

    card.style.transform =
    `
    perspective(1000px)
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    scale(1.03)
    `;

  });

  card.addEventListener("mouseleave",()=>{

    card.style.transform =
    `
    perspective(1000px)
    rotateX(0)
    rotateY(0)
    scale(1)
    `;

  });

});


/* =========================================================
PORTFOLIO IMAGE HOVER ZOOM
========================================================= */

const portfolioImages =
document.querySelectorAll(
".portfolio-card img"
);

portfolioImages.forEach((img)=>{

  img.addEventListener("mousemove",(e)=>{

    const rect =
    img.getBoundingClientRect();

    const x =
    ((e.clientX - rect.left)
    / rect.width) * 100;

    const y =
    ((e.clientY - rect.top)
    / rect.height) * 100;

    img.style.transformOrigin =
    `${x}% ${y}%`;

  });

});


/* =========================================================
TEXT TYPEWRITER EFFECT
========================================================= */

const heroTitle =
document.querySelector(".hero h1");

const text =
heroTitle.innerHTML;

heroTitle.innerHTML = "";

let i = 0;

function typeWriter(){

  if(i < text.length){

    heroTitle.innerHTML +=
    text.charAt(i);

    i++;

    setTimeout(typeWriter,40);

  }

}

typeWriter();


/* =========================================================
COUNTER ANIMATION
========================================================= */

const counters =
document.querySelectorAll(
".stat-box h4"
);

let counterStarted = false;

function runCounters(){

  if(counterStarted) return;

  const section =
  document.querySelector(".about");

  const sectionTop =
  section.getBoundingClientRect().top;

  if(sectionTop < window.innerHeight - 100){

    counterStarted = true;

    counters.forEach((counter)=>{

      const target =
      parseInt(counter.innerText);

      let current = 0;

      const increment =
      target / 60;

      const updateCounter = ()=>{

        current += increment;

        if(current < target){

          counter.innerText =
          Math.floor(current) + "+";

          requestAnimationFrame(
          updateCounter
          );

        }

        else{

          counter.innerText =
          target + "+";

        }

      };

      updateCounter();

    });

  }

}

window.addEventListener(
"scroll",
runCounters
);


/* =========================================================
FLOATING PARTICLES
========================================================= */

function createParticle(){

  const particle =
  document.createElement("span");

  particle.classList.add(
  "particle"
  );

  document.body.appendChild(
  particle
  );

  const size =
  Math.random() * 10 + 5;

  particle.style.width =
  size + "px";

  particle.style.height =
  size + "px";

  particle.style.position =
  "fixed";

  particle.style.background =
  "rgba(255,255,255,.18)";

  particle.style.borderRadius =
  "50%";

  particle.style.pointerEvents =
  "none";

  particle.style.left =
  Math.random() * innerWidth + "px";

  particle.style.top =
  innerHeight + "px";

  particle.style.zIndex = "1";

  particle.style.backdropFilter =
  "blur(5px)";

  particle.animate([

    {
      transform:
      "translateY(0px)",
      opacity:0
    },

    {
      opacity:1
    },

    {
      transform:
      `translateY(-${innerHeight + 200}px)`,
      opacity:0
    }

  ],{

    duration:
    Math.random() * 6000 + 5000

  });

  setTimeout(()=>{

    particle.remove();

  },10000);

}

setInterval(createParticle,400);


/* =========================================================
ACTIVE NAV LINK ON SCROLL
========================================================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(
".nav-links a"
);

window.addEventListener("scroll",()=>{

  let current = "";

  sections.forEach((section)=>{

    const sectionTop =
    section.offsetTop;

    if(scrollY >= sectionTop - 200){

      current =
      section.getAttribute("id");

    }

  });

  navLinks.forEach((link)=>{

    link.classList.remove("active");

    if(
      link.getAttribute("href")
      .includes(current)
    ){

      link.classList.add("active");

    }

  });

});


/* =========================================================
AUTO GLOW EFFECT
========================================================= */

const glowElements =
document.querySelectorAll(
".service-icon,.why-card i,.btn-primary"
);

setInterval(()=>{

  glowElements.forEach((el)=>{

    el.style.boxShadow =
    `
    0 0 25px rgba(255,255,255,.3),
    0 0 50px rgba(255,255,255,.15)
    `;

    setTimeout(()=>{

      el.style.boxShadow =
      "none";

    },1200);

  });

},3000);


/* =========================================================
SCROLL PROGRESS BAR
========================================================= */

const progressBar =
document.createElement("div");

document.body.appendChild(progressBar);

progressBar.style.cssText = `
position:fixed;
top:0;
left:0;
height:5px;
width:0%;
background:
linear-gradient(
to right,
#ff2fa6,
#ffd400
);
z-index:999999;
`;

window.addEventListener("scroll",()=>{

  const scrollTop =
  document.documentElement.scrollTop;

  const scrollHeight =
  document.documentElement.scrollHeight -
  document.documentElement.clientHeight;

  const progress =
  (scrollTop / scrollHeight) * 100;

  progressBar.style.width =
  progress + "%";

});


/* =========================================================
WHATSAPP CTA PULSE
========================================================= */

const whatsappButtons =
document.querySelectorAll(
'a[href*="wa.me"]'
);

setInterval(()=>{

  whatsappButtons.forEach((btn)=>{

    btn.animate([

      {
        transform:"scale(1)"
      },

      {
        transform:"scale(1.08)"
      },

      {
        transform:"scale(1)"
      }

    ],{

      duration:1000

    });

  });

},4000);


/* =========================================================
SMOOTH IMAGE FADE-IN
========================================================= */

const images =
document.querySelectorAll("img");

images.forEach((img)=>{

  img.style.opacity = "0";

  img.onload = ()=>{

    img.style.transition =
    "1s ease";

    img.style.opacity = "1";

  };

});


/* =========================================================
CONTACT FORM EFFECT
========================================================= */

const inputs =
document.querySelectorAll(
".contact-form input,.contact-form textarea"
);

inputs.forEach((input)=>{

  input.addEventListener("focus",()=>{

    input.style.transform =
    "scale(1.02)";

    input.style.boxShadow =
    "0 0 25px rgba(255,47,166,.25)";

  });

  input.addEventListener("blur",()=>{

    input.style.transform =
    "scale(1)";

    input.style.boxShadow =
    "none";

  });

});

/* =========================================================
END OF SCRIPT
========================================================= */
