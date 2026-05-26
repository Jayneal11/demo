import { writeFileSync } from "fs";
import { join } from "path";

const dir = "c:/Users/jayne_2tms3w9/Downloads/elite-barbershop";

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Elite Barbershop Houston - precision cuts, beard trims, razor shaves and kids cuts. 4.6 stars. Book today.">
  <title>Elite Barbershop | Houston, TX</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="header" id="header">
    <nav class="nav container">
      <a href="#" class="logo"><span class="logo-mark">E</span><span class="logo-text">Elite <em>Barbershop</em></span></a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      <ul class="nav-links">
        <li><a href="#services">Services</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#reviews">Reviews</a></li>
        <li><a href="#visit">Visit</a></li>
        <li><a href="tel:+18327158383" class="btn btn-nav">Book Now</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-content container">
        <p class="hero-badge reveal">Houston's Trusted Chair</p>
        <h1 class="hero-title reveal">Precision Cuts.<br><span class="gold">Classic Service.</span></h1>
        <p class="hero-sub reveal">Walk in sharp. Walk out sharper. Beard trims, razor shaves, kids' cuts - done right, every time.</p>
        <div class="hero-rating reveal">
          <div class="stars" aria-label="4.6 out of 5 stars"><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span class="half">&#9733;</span></div>
          <span><strong>4.6</strong> &middot; 47 Google Reviews</span>
        </div>
        <div class="hero-cta reveal">
          <a href="tel:+18327158383" class="btn btn-primary">Call to Book</a>
          <a href="#visit" class="btn btn-outline">Get Directions</a>
        </div>
        <div class="hero-meta reveal">
          <span class="open-badge"><span class="pulse"></span> Open Now &middot; Closes 7 PM</span>
          <span>Appointments Recommended</span>
        </div>
      </div>
    </section>

    <section class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <span>Fades</span><span class="dot">/</span><span>Beard Trim</span><span class="dot">/</span><span>Razor Shave</span><span class="dot">/</span><span>Kids Cuts</span><span class="dot">/</span><span>Straight Razor</span><span class="dot">/</span><span>Line Up</span><span class="dot">/</span>
        <span>Fades</span><span class="dot">/</span><span>Beard Trim</span><span class="dot">/</span><span>Razor Shave</span><span class="dot">/</span><span>Kids Cuts</span><span class="dot">/</span><span>Straight Razor</span><span class="dot">/</span><span>Line Up</span><span class="dot">/</span>
      </div>
    </section>

    <section class="services section" id="services">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-tag">What We Do</span>
          <h2>Services Crafted<br>With <em>Precision</em></h2>
          <p>Every service is performed with attention to detail - because your look deserves nothing less.</p>
        </div>
        <div class="services-grid">
          <article class="service-card reveal"><div class="service-icon">01</div><h3>Haircut &amp; Style</h3><p>Clean fades, tapers, and classic cuts tailored to your face and lifestyle.</p></article>
          <article class="service-card reveal"><div class="service-icon">02</div><h3>Razor Cut</h3><p>Sharp, defined edges with razor precision for a polished finish.</p></article>
          <article class="service-card reveal"><div class="service-icon">03</div><h3>Beard Trim</h3><p>Shape, line, and maintain your beard - keep it fresh between visits.</p></article>
          <article class="service-card reveal"><div class="service-icon">04</div><h3>Shave &amp; Straight Razor</h3><p>Hot towel, straight razor shave - the full classic barbershop experience.</p></article>
          <article class="service-card reveal"><div class="service-icon">05</div><h3>Kids' Cuts</h3><p>Patient, friendly cuts for the little ones. Good for kids - parents love us.</p></article>
          <article class="service-card reveal"><div class="service-icon">06</div><h3>The Full Elite</h3><p>Cut, beard, and hot towel shave - leave looking and feeling your absolute best.</p></article>
        </div>
      </div>
    </section>

    <section class="about section" id="about">
      <div class="container about-grid">
        <div class="about-visual reveal">
          <div class="about-frame">
            <blockquote>"The best barber shop in town."<cite>- Our customers, again and again</cite></blockquote>
          </div>
        </div>
        <div class="about-content reveal">
          <span class="section-tag">Why Elite</span>
          <h2>More Than a Haircut.<br>It's an <em>Experience.</em></h2>
          <p>At Elite Barbershop, we blend old-school barbering tradition with modern style. Super precise work, great customer service, and the fastest, cleanest cuts in Houston.</p>
          <ul class="about-features">
            <li><strong>Super Precise Work</strong><span>Every line, every fade - intentional.</span></li>
            <li><strong>Great Customer Service</strong><span>You're family the moment you sit down.</span></li>
            <li><strong>Fast &amp; Efficient</strong><span>Respect your time. Never rush the craft.</span></li>
          </ul>
          <div class="about-amenities">
            <span class="amenity">Kid Friendly</span>
            <span class="amenity">Restroom</span>
            <span class="amenity">Walk-ins Welcome</span>
          </div>
        </div>
      </div>
    </section>

    <section class="reviews section" id="reviews">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-tag">Real Reviews</span>
          <h2>What Houston<br><em>Is Saying</em></h2>
          <div class="reviews-summary">
            <span class="big-rating">4.6</span>
            <div><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><span>Based on 47 Google reviews</span></div>
          </div>
        </div>
        <div class="reviews-grid">
          <blockquote class="review-card reveal"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>"Super precise work and great customer service."</p><footer>Google Review</footer></blockquote>
          <blockquote class="review-card reveal featured"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>"Great place to get your hair cut!!!"</p><footer>Google Review</footer></blockquote>
          <blockquote class="review-card reveal"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>"Fastest haircut I've ever gotten."</p><footer>Google Review</footer></blockquote>
        </div>
      </div>
    </section>

    <section class="cta-band">
      <div class="container cta-inner reveal">
        <h2>Ready for Your<br><span class="gold">Fresh Look?</span></h2>
        <p>Appointments are recommended - call now and claim your chair.</p>
        <a href="tel:+18327158383" class="btn btn-primary btn-lg">(832) 715-8383</a>
      </div>
    </section>

    <section class="visit section" id="visit">
      <div class="container visit-grid">
        <div class="visit-info reveal">
          <span class="section-tag">Find Us</span>
          <h2>Visit <em>Elite</em></h2>
          <address><strong>Elite Barbershop</strong><br>4205 Reed Rd<br>Houston, TX 77051</address>
          <ul class="visit-details">
            <li><span class="label">Phone</span><a href="tel:+18327158383">(832) 715-8383</a></li>
            <li><span class="label">Hours</span><span>Open daily &middot; Closes 7 PM</span></li>
            <li><span class="label">Tip</span><span>Appointments recommended</span></li>
          </ul>
          <div class="visit-actions">
            <a href="https://www.google.com/maps/dir/?api=1&destination=4205+Reed+Rd,+Houston,+TX+77051" target="_blank" rel="noopener" class="btn btn-primary">Get Directions</a>
            <a href="tel:+18327158383" class="btn btn-outline">Call Now</a>
          </div>
        </div>
        <div class="visit-map reveal">
          <iframe title="Elite Barbershop on Google Maps" src="https://maps.google.com/maps?q=4205+Reed+Rd,+Houston,+TX+77051&hl=en&z=16&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <a href="#" class="logo"><span class="logo-mark">E</span><span class="logo-text">Elite <em>Barbershop</em></span></a>
      <p class="footer-copy">&copy; 2026 Elite Barbershop &middot; Houston, TX</p>
      <a href="tel:+18327158383" class="footer-phone">(832) 715-8383</a>
    </div>
  </footer>

  <a href="tel:+18327158383" class="float-call" aria-label="Call Elite Barbershop">Call</a>
  <script src="script.js"></script>
</body>
</html>`;

const css = `:root{--bg:#0a0908;--bg-elevated:#141210;--bg-card:#1a1816;--gold:#c9a962;--gold-dark:#8a7340;--cream:#f5f0e8;--text:#e8e4dc;--text-muted:#9a9488;--border:rgba(201,169,98,.15);--font-display:"Cormorant Garamond",Georgia,serif;--font-body:"Outfit",system-ui,sans-serif;--radius:12px;--transition:.4s cubic-bezier(.25,.46,.45,.94)}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--font-body);background:var(--bg);color:var(--text);line-height:1.6;overflow-x:hidden}
a{color:inherit;text-decoration:none}
address{font-style:normal}
ul{list-style:none}
.container{width:min(1140px,92vw);margin-inline:auto}
h1,h2,h3{font-family:var(--font-display);font-weight:600;line-height:1.15}
h2{font-size:clamp(2.2rem,5vw,3.5rem)}
h2 em{font-style:italic;color:var(--gold)}
.gold{color:var(--gold)}
.section{padding:clamp(5rem,12vw,8rem) 0}
.section-tag{display:inline-block;font-size:.75rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin-bottom:1rem}
.section-header{max-width:520px;margin-bottom:3.5rem}
.section-header p{color:var(--text-muted);margin-top:1rem}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;padding:.9rem 1.75rem;font-family:var(--font-body);font-size:.9rem;font-weight:600;letter-spacing:.04em;border-radius:100px;border:none;cursor:pointer;transition:var(--transition)}
.btn-primary{background:linear-gradient(135deg,var(--gold),var(--gold-dark));color:var(--bg)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 12px 40px rgba(201,169,98,.35)}
.btn-outline{background:transparent;color:var(--cream);border:1px solid var(--border)}
.btn-outline:hover{border-color:var(--gold);color:var(--gold)}
.btn-lg{font-size:1.15rem;padding:1.1rem 2.25rem}
.header{position:fixed;top:0;left:0;right:0;z-index:1000;padding:1.25rem 0;transition:var(--transition)}
.header.scrolled{background:rgba(10,9,8,.92);backdrop-filter:blur(16px);border-bottom:1px solid var(--border);padding:.85rem 0}
.nav{display:flex;align-items:center;justify-content:space-between}
.logo{display:flex;align-items:center;gap:.65rem}
.logo-mark{width:40px;height:40px;display:grid;place-items:center;background:linear-gradient(135deg,var(--gold),var(--gold-dark));color:var(--bg);font-family:var(--font-display);font-size:1.4rem;font-weight:700;border-radius:8px}
.logo-text{font-family:var(--font-display);font-size:1.25rem;font-weight:600}
.logo-text em{font-style:italic;color:var(--gold);font-weight:400}
.nav-links{display:flex;align-items:center;gap:2rem}
.nav-links a:not(.btn){font-size:.875rem;font-weight:500;color:var(--text-muted);transition:color .2s}
.nav-links a:not(.btn):hover{color:var(--gold)}
.btn-nav{padding:.65rem 1.4rem;font-size:.8rem}
.nav-toggle{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:4px}
.nav-toggle span{display:block;width:24px;height:2px;background:var(--cream);transition:var(--transition)}
.hero{position:relative;min-height:100vh;display:flex;align-items:center;padding:8rem 0 4rem;overflow:hidden}
.hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 70% 20%,rgba(201,169,98,.12),transparent 60%),linear-gradient(180deg,var(--bg),#0f0e0c)}
.hero-content{position:relative;z-index:1}
.hero-badge{display:inline-block;padding:.4rem 1rem;font-size:.75rem;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:var(--gold);border:1px solid var(--border);border-radius:100px;margin-bottom:1.5rem}
.hero-title{font-size:clamp(3rem,8vw,5.5rem);margin-bottom:1.25rem}
.hero-sub{font-size:clamp(1rem,2vw,1.2rem);color:var(--text-muted);max-width:480px;margin-bottom:2rem;font-weight:300}
.hero-rating{display:flex;align-items:center;gap:.75rem;margin-bottom:2.5rem;font-size:.95rem;color:var(--text-muted)}
.hero-rating strong{color:var(--cream);font-size:1.1rem}
.stars{color:var(--gold);letter-spacing:2px}
.stars .half{opacity:.5}
.hero-cta{display:flex;flex-wrap:wrap;gap:1rem;margin-bottom:2rem}
.hero-meta{display:flex;flex-wrap:wrap;gap:1.5rem;font-size:.85rem;color:var(--text-muted)}
.open-badge{display:flex;align-items:center;gap:.5rem;color:#6ee7a0;font-weight:500}
.pulse{width:8px;height:8px;background:#6ee7a0;border-radius:50%;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5;transform:scale(1.3)}}
.marquee{padding:1.25rem 0;border-block:1px solid var(--border);overflow:hidden;background:var(--bg-elevated)}
.marquee-track{display:flex;gap:2rem;animation:marquee 25s linear infinite;white-space:nowrap}
.marquee-track span{font-family:var(--font-display);font-size:1.1rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted)}
.marquee-track .dot{color:var(--gold);opacity:.4}
@keyframes marquee{to{transform:translateX(-50%)}}
.services-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.25rem}
.service-card{padding:2rem;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);transition:var(--transition)}
.service-card:hover{border-color:rgba(201,169,98,.4);transform:translateY(-4px);box-shadow:0 20px 60px rgba(0,0,0,.4)}
.service-icon{font-family:var(--font-display);font-size:1.5rem;color:var(--gold);margin-bottom:1rem}
.service-card h3{font-size:1.35rem;margin-bottom:.5rem}
.service-card p{color:var(--text-muted);font-size:.95rem;font-weight:300}
.about{background:var(--bg-elevated)}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center}
.about-frame{padding:3rem;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius)}
.about-frame blockquote{font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2rem);font-style:italic;line-height:1.4;color:var(--cream)}
.about-frame cite{display:block;margin-top:1.5rem;font-family:var(--font-body);font-size:.85rem;font-style:normal;color:var(--text-muted)}
.about-content p{color:var(--text-muted);margin:1.25rem 0 2rem;font-weight:300}
.about-features{margin-bottom:2rem}
.about-features li{padding:1rem 0;border-bottom:1px solid var(--border)}
.about-features li:first-child{border-top:1px solid var(--border)}
.about-features strong{display:block;margin-bottom:.2rem}
.about-features span{font-size:.9rem;color:var(--text-muted);font-weight:300}
.about-amenities{display:flex;flex-wrap:wrap;gap:.6rem}
.amenity{padding:.4rem 1rem;font-size:.8rem;font-weight:500;border:1px solid var(--border);border-radius:100px;color:var(--gold)}
.reviews-summary{display:flex;align-items:center;gap:1rem;margin-top:1.5rem}
.big-rating{font-family:var(--font-display);font-size:3.5rem;font-weight:700;color:var(--gold);line-height:1}
.reviews-summary span:last-child{font-size:.85rem;color:var(--text-muted)}
.reviews-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem}
.review-card{padding:2rem;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius)}
.review-card.featured{background:linear-gradient(135deg,rgba(201,169,98,.12),var(--bg-card));border-color:rgba(201,169,98,.3);transform:scale(1.03)}
.review-card .stars{font-size:.85rem;margin-bottom:1rem}
.review-card p{font-family:var(--font-display);font-size:1.2rem;font-style:italic;line-height:1.5;margin-bottom:1rem}
.review-card footer{font-size:.8rem;color:var(--text-muted)}
.cta-band{padding:clamp(4rem,10vw,6rem) 0;background:linear-gradient(135deg,rgba(201,169,98,.15),transparent),var(--bg);border-block:1px solid var(--border);text-align:center}
.cta-inner h2{margin-bottom:.75rem}
.cta-inner p{color:var(--text-muted);margin-bottom:2rem}
.visit-grid{display:grid;grid-template-columns:1fr 1.2fr;gap:3rem;align-items:start}
.visit-info address{margin:1.5rem 0 2rem;font-size:1.1rem;line-height:1.8;color:var(--text-muted)}
.visit-info address strong{color:var(--cream);font-size:1.2rem}
.visit-details li{display:flex;flex-direction:column;gap:.2rem;padding:1rem 0;border-bottom:1px solid var(--border)}
.visit-details .label{font-size:.7rem;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:var(--gold)}
.visit-details a{color:var(--cream);font-size:1.1rem}
.visit-details a:hover{color:var(--gold)}
.visit-actions{display:flex;flex-wrap:wrap;gap:1rem;margin-top:2rem}
.visit-map{border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);aspect-ratio:4/3;background:var(--bg-card)}
.visit-map iframe{width:100%;height:100%;border:0;filter:grayscale(80%) invert(92%) contrast(90%)}
.footer{padding:2.5rem 0;border-top:1px solid var(--border)}
.footer-inner{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
.footer-copy{font-size:.85rem;color:var(--text-muted)}
.footer-phone{font-weight:600;color:var(--gold)}
.float-call{position:fixed;bottom:1.5rem;right:1.5rem;z-index:900;padding:.85rem 1.25rem;background:linear-gradient(135deg,var(--gold),var(--gold-dark));color:var(--bg);font-weight:700;border-radius:100px;box-shadow:0 8px 32px rgba(201,169,98,.4)}
.reveal{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform .8s ease}
.reveal.visible{opacity:1;transform:none}
@media(max-width:900px){.about-grid,.visit-grid{grid-template-columns:1fr}.reviews-grid{grid-template-columns:1fr}.review-card.featured{transform:none}}
@media(max-width:768px){.nav-toggle{display:flex}.nav-links{position:fixed;top:0;right:-100%;width:min(300px,85vw);height:100vh;flex-direction:column;align-items:flex-start;padding:5rem 2rem 2rem;background:var(--bg-elevated);border-left:1px solid var(--border);transition:right var(--transition);gap:1.5rem}.nav-links.open{right:0}.nav-toggle.open span:nth-child(1){transform:rotate(45deg) translate(5px,5px)}.nav-toggle.open span:nth-child(2){opacity:0}.nav-toggle.open span:nth-child(3){transform:rotate(-45deg) translate(5px,-5px)}}`;

const js = `const header=document.getElementById("header");
window.addEventListener("scroll",()=>header.classList.toggle("scrolled",window.scrollY>60));
const toggle=document.querySelector(".nav-toggle");
const navLinks=document.querySelector(".nav-links");
toggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");toggle.classList.toggle("open",open);toggle.setAttribute("aria-expanded",open);});
navLinks.querySelectorAll("a").forEach(l=>l.addEventListener("click",()=>{navLinks.classList.remove("open");toggle.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
const reveals=document.querySelectorAll(".reveal");
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible");}),{threshold:.12});
reveals.forEach(el=>observer.observe(el));
document.querySelectorAll(".hero .reveal").forEach((el,i)=>{el.style.transitionDelay=i*.12+"s";el.classList.add("visible");});
`;

writeFileSync(join(dir, "index.html"), html, "utf8");
writeFileSync(join(dir, "styles.css"), css, "utf8");
writeFileSync(join(dir, "script.js"), js, "utf8");
console.log("Built OK - UTF-8 files written");
