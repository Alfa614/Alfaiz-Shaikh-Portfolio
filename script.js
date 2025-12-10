
/* Simple interactive effects: particles, gsap scroll animations */
document.addEventListener("DOMContentLoaded", function(){
  // tsParticles init
  tsParticles.load("tsparticles", {
    fpsLimit:60,
    particles:{
      number:{value:40,density:{enable:true,area:800}},
      color:{value:["#6b8cff","#8ef1ff","#c7d2fe"]},
      shape:{type:"circle"},
      opacity:{value:0.6},
      size:{value:{min:2,max:8}},
      move:{enable:true,speed:0.6,direction:"none",random:true,straight:false,outModes:{default:"out"}}
    },
    interactivity:{events:{onHover:{enable:true,mode:"grab"},onClick:{enable:true,mode:"push"}}},
    detectRetina:true,
    background:{opacity:0}
  });

  // GSAP reveal animations
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray(".hero-text, .hero-image-wrap, .project, .card, .skill").forEach(function(elem){
    gsap.from(elem, {
      y: 30,
      autoAlpha: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {trigger: elem, start: "top 85%"}
    });
  });

  // subtle parallax on hero image
  const img = document.querySelector(".hero-image-wrap");
  if(img){
    window.addEventListener("mousemove", (e)=>{
      const rect = img.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx)/rect.width;
      const dy = (e.clientY - cy)/rect.height;
      img.style.transform = `translate(${dx*8}px, ${dy*6}px)`;
    });
  }

  // smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const id = this.getAttribute('href');
      document.querySelector(id).scrollIntoView({behavior:'smooth',block:'start'});
    });
  });
});

// Scroll-based animations for sections
gsap.utils.toArray("section").forEach((section, i) => {
  gsap.from(section, {
    y: 60,
    autoAlpha: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: section,
      start: "top 85%",
      end: "bottom 10%",
      toggleActions: "play none none reverse",
    }
  });
});

// Floating parallax effect on images
gsap.utils.toArray(".p-image img, .hero-image").forEach((img) => {
  gsap.to(img, {
    yPercent: -10,
    ease: "none",
    scrollTrigger: {
      trigger: img,
      scrub: true,
    }
  });
});

// Subtle gradient shift on scroll (background accent)
gsap.to("body", {
  backgroundPositionY: "200px",
  ease: "none",
  scrollTrigger: {
    scrub: true
  }
});

// Floating header reveal
ScrollTrigger.create({
  start: "top -80",
  end: 99999,
  toggleClass: {className: "nav-scrolled", targets: ".nav"}
});

// Animate certificate items on scroll
gsap.utils.toArray(".cert-item").forEach((el) => {
  gsap.from(el, {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      start: "top 85%"
    }
  });
});
