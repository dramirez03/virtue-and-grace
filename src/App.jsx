import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";

/* ============================================================
   VIRTUE & GRACE — React single-page application
   A quiet-luxury, faith-inspired lifestyle brand experience.
   Signature element: the Grace Arc — a slow hand-drawn curve
   standing in for a halo of light, used as a section divider.
   ============================================================ */

const STYLES = `
/* ============================================================
   VIRTUE & GRACE — Design System
   A quiet-luxury design language built on linen light, warm
   neutrals, and a single recurring signature: the Grace Arc —
   a slow, hand-drawn curve that stands in for a halo of light
   without ever being literal or religious-looking.
   ============================================================ */

:root{
  /* ---- Palette ---- */
  --ivory:      #FAF8F5;
  --white:      #FFFFFF;
  --sand:       #E8DDCF;
  --taupe:      #B9A58D;
  --taupe-deep: #9C876C;
  --stone:      #D9D2C8;
  --beige:      #F5EFE8;
  --sage:       #A9B497;
  --olive:      #8B8968;
  --gold:       #C9A66B;
  --blush:      #F1DFDA;

  --ink:        #362F27;   /* primary text — warm near-black, never pure black */
  --ink-soft:   #6E6357;   /* secondary text */
  --ink-faint:  #9C9184;   /* tertiary / placeholder text */
  --line:       #E4DBCE;   /* hairline borders */

  /* ---- Type ---- */
  --font-display: 'Cormorant Garamond', 'Times New Roman', serif;
  --font-body:    'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

  /* ---- Layout ---- */
  --page-max: 1360px;
  --gutter: clamp(1.25rem, 4vw, 4rem);
  --radius-sm: 4px;
  --radius-md: 10px;
  --radius-lg: 22px;

  /* ---- Motion ---- */
  --ease: cubic-bezier(.22,.61,.36,1);
  --dur-fast: .25s;
  --dur-med: .55s;
  --dur-slow: .9s;
}

/* ================= Reset ================= */
*, *::before, *::after{ box-sizing:border-box; }
html{ scroll-behavior:smooth; }
@media (prefers-reduced-motion: reduce){
  html{ scroll-behavior:auto; }
  *, *::before, *::after{ animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; scroll-behavior:auto !important; }
}
body{ margin:0; background:var(--ivory); color:var(--ink); font-family:var(--font-body); font-size:16px; line-height:1.65; -webkit-font-smoothing:antialiased; }
img{ max-width:100%; display:block; }
a{ color:inherit; text-decoration:none; }
button{ font-family:inherit; cursor:pointer; }
ul{ margin:0; padding:0; list-style:none; }
h1,h2,h3,h4,p{ margin:0; }
input, textarea, select{ font-family:inherit; font-size:1rem; }

:focus-visible{ outline:2px solid var(--olive); outline-offset:3px; }

.container{ max-width:var(--page-max); margin-inline:auto; padding-inline:var(--gutter); }

/* ================= Typography ================= */
.eyebrow{
  font-family:var(--font-body); font-size:.72rem; letter-spacing:.22em; text-transform:uppercase;
  color:var(--taupe-deep); font-weight:600;
}
h1, .h1{ font-family:var(--font-display); font-weight:500; font-size:clamp(2.6rem, 5.4vw, 4.6rem); line-height:1.06; letter-spacing:-.01em; }
h2, .h2{ font-family:var(--font-display); font-weight:500; font-size:clamp(2rem, 3.6vw, 3rem); line-height:1.12; letter-spacing:-.01em; }
h3, .h3{ font-family:var(--font-display); font-weight:500; font-size:clamp(1.4rem, 2vw, 1.8rem); line-height:1.25; }
.lede{ font-size:1.1rem; color:var(--ink-soft); line-height:1.75; max-width:46ch; }
.body-soft{ color:var(--ink-soft); }
.italic-serif{ font-family:var(--font-display); font-style:italic; }

/* ================= Buttons ================= */
.btn{
  display:inline-flex; align-items:center; justify-content:center; gap:.6rem;
  padding:1rem 2.1rem; font-size:.8rem; letter-spacing:.14em; text-transform:uppercase; font-weight:600;
  border-radius:2px; border:1px solid transparent; transition:all var(--dur-fast) var(--ease); white-space:nowrap;
}
.btn-primary{ background:var(--ink); color:var(--ivory); }
.btn-primary:hover{ background:var(--olive); transform:translateY(-2px); box-shadow:0 10px 24px -12px rgba(54,47,39,.45); }
.btn-outline{ background:transparent; color:var(--ink); border-color:var(--ink); }
.btn-outline:hover{ background:var(--ink); color:var(--ivory); transform:translateY(-2px); }
.btn-ghost-light{ background:transparent; color:var(--ivory); border-color:rgba(255,255,255,.7); }
.btn-ghost-light:hover{ background:var(--ivory); color:var(--ink); }
.btn-sm{ padding:.7rem 1.4rem; font-size:.72rem; }
.btn-full{ width:100%; }
.btn:disabled{ opacity:.45; cursor:not-allowed; transform:none !important; }

.text-link{
  position:relative; font-size:.78rem; letter-spacing:.12em; text-transform:uppercase; font-weight:600; color:var(--ink);
  padding-bottom:2px; border-bottom:1px solid var(--ink);
}
.text-link:hover{ color:var(--olive); border-color:var(--olive); }

/* ================= Signature: Grace Arc ================= */
.grace-arc{ display:block; margin-inline:auto; opacity:.85; }
.grace-arc path{ stroke:var(--taupe); stroke-width:1.1; fill:none; }
.divider-arc{ display:flex; justify-content:center; margin:3.5rem 0; }

/* Ambient linen-light wash used behind hero/CTA sections */
.light-wash{
  position:absolute; inset:0; pointer-events:none;
  background:
    radial-gradient(60% 55% at 18% 8%, rgba(201,166,107,.16), transparent 60%),
    radial-gradient(45% 40% at 85% 90%, rgba(169,180,151,.14), transparent 60%);
}

/* Woven-linen placeholder "photography" block (used in place of real imagery) */
.linen{
  position:relative; overflow:hidden; background:
    repeating-linear-gradient(90deg, rgba(255,255,255,.5) 0 2px, transparent 2px 4px),
    repeating-linear-gradient(0deg, rgba(255,255,255,.35) 0 2px, transparent 2px 4px),
    linear-gradient(135deg, var(--sand), var(--stone));
}
.linen::after{
  content:""; position:absolute; inset:0;
  background:radial-gradient(120% 90% at 20% 0%, rgba(255,255,255,.55), transparent 55%);
  mix-blend-mode:soft-light;
}
.linen.tone-blush{ background: repeating-linear-gradient(90deg, rgba(255,255,255,.5) 0 2px, transparent 2px 4px), repeating-linear-gradient(0deg, rgba(255,255,255,.35) 0 2px, transparent 2px 4px), linear-gradient(135deg, var(--blush), var(--sand)); }
.linen.tone-sage{ background: repeating-linear-gradient(90deg, rgba(255,255,255,.5) 0 2px, transparent 2px 4px), repeating-linear-gradient(0deg, rgba(255,255,255,.35) 0 2px, transparent 2px 4px), linear-gradient(135deg, var(--sage), var(--stone)); }
.linen.tone-gold{ background: repeating-linear-gradient(90deg, rgba(255,255,255,.5) 0 2px, transparent 2px 4px), repeating-linear-gradient(0deg, rgba(255,255,255,.35) 0 2px, transparent 2px 4px), linear-gradient(135deg, var(--gold), var(--sand)); }
.linen.tone-ink{ background: repeating-linear-gradient(90deg, rgba(255,255,255,.12) 0 2px, transparent 2px 4px), repeating-linear-gradient(0deg, rgba(255,255,255,.08) 0 2px, transparent 2px 4px), linear-gradient(135deg, #4B4032, var(--ink)); }
.linen-mark{
  position:absolute; inset:0; display:flex; align-items:center; justify-content:center;
  font-family:var(--font-display); font-style:italic; color:rgba(54,47,39,.28); font-size:1.05rem; letter-spacing:.02em; text-align:center; padding:1rem;
}
/* Real photography — used automatically once a product/section is given an image URL */
.linen.has-image{ background:none; }
.linen.has-image::after{ display:none; }
.linen.has-image img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; display:block; }

/* ================= Header / Nav ================= */
.site-header{
  position:sticky; top:0; z-index:100; background:rgba(250,248,245,.86); backdrop-filter:blur(10px);
  border-bottom:1px solid transparent; transition:border-color var(--dur-fast) var(--ease), box-shadow var(--dur-fast) var(--ease);
}
.site-header.is-scrolled{ border-color:var(--line); box-shadow:0 8px 30px -22px rgba(54,47,39,.5); }
.header-inner{ display:flex; align-items:center; justify-content:space-between; padding-block:1.1rem; gap:1.5rem; }
.logo-mark{ display:flex; align-items:center; gap:.6rem; }
.logo-mark .monogram{
  width:38px; height:38px; border-radius:50%; border:1px solid var(--taupe); display:flex; align-items:center; justify-content:center;
  font-family:var(--font-display); font-size:1rem; letter-spacing:.02em;
}
.logo-mark .wordmark{ font-family:var(--font-display); font-size:1.35rem; letter-spacing:.03em; }
.logo-mark .wordmark .amp{ font-style:italic; color:var(--taupe-deep); }

.main-nav{ display:flex; align-items:center; gap:2.1rem; }
.main-nav a{ font-size:.78rem; letter-spacing:.11em; text-transform:uppercase; font-weight:600; position:relative; padding-bottom:4px; }
.main-nav a::after{ content:""; position:absolute; left:0; bottom:0; width:0; height:1px; background:var(--ink); transition:width var(--dur-fast) var(--ease); }
.main-nav a:hover::after, .main-nav a.active::after{ width:100%; }

.header-actions{ display:flex; align-items:center; gap:1.2rem; }
.icon-btn{ position:relative; display:flex; align-items:center; justify-content:center; width:38px; height:38px; }
.icon-btn svg{ width:19px; height:19px; stroke:var(--ink); fill:none; stroke-width:1.4; }
.badge{
  position:absolute; top:-2px; right:-4px; min-width:16px; height:16px; padding:0 4px; border-radius:50%;
  background:var(--ink); color:var(--ivory); font-size:.62rem; display:flex; align-items:center; justify-content:center; font-weight:700;
}
.nav-toggle{ display:none; background:none; border:none; padding:.4rem; }
.nav-toggle span{ display:block; width:22px; height:1px; background:var(--ink); margin:5px 0; transition:transform var(--dur-fast) var(--ease), opacity var(--dur-fast) var(--ease); }

.announce-bar{ background:var(--ink); color:var(--beige); text-align:center; font-size:.72rem; letter-spacing:.12em; text-transform:uppercase; padding:.6rem 1rem; }

@media (max-width: 900px){
  .main-nav{
    position:fixed; inset:0 0 0 auto; width:min(84vw, 360px); height:100vh; background:var(--ivory);
    flex-direction:column; align-items:flex-start; justify-content:flex-start; gap:1.6rem; padding:6.5rem 2.2rem 2rem;
    transform:translateX(100%); transition:transform var(--dur-med) var(--ease); box-shadow:-20px 0 60px -30px rgba(0,0,0,.3);
  }
  .main-nav.is-open{ transform:translateX(0); }
  .main-nav a{ font-size:1rem; }
  .nav-toggle{ display:block; }
  body.nav-open{ overflow:hidden; }
}

/* ================= Cart / Wishlist Drawer ================= */
.drawer-overlay{ position:fixed; inset:0; background:rgba(54,47,39,.35); opacity:0; pointer-events:none; transition:opacity var(--dur-fast) var(--ease); z-index:200; }
.drawer-overlay.is-open{ opacity:1; pointer-events:auto; }
.drawer{
  position:fixed; top:0; right:0; height:100vh; width:min(92vw, 420px); background:var(--ivory); z-index:201;
  transform:translateX(100%); transition:transform var(--dur-med) var(--ease); display:flex; flex-direction:column; box-shadow:-20px 0 60px -20px rgba(0,0,0,.35);
}
.drawer.is-open{ transform:translateX(0); }
.drawer-head{ display:flex; align-items:center; justify-content:space-between; padding:1.6rem 1.6rem 1.2rem; border-bottom:1px solid var(--line); }
.drawer-body{ padding:1.4rem 1.6rem; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:1.2rem; }
.drawer-empty{ color:var(--ink-faint); font-size:.9rem; padding-top:2rem; text-align:center; }
.drawer-item{ display:flex; gap:1rem; align-items:center; }
.drawer-item .linen{ width:64px; height:76px; border-radius:var(--radius-sm); flex-shrink:0; }
.drawer-item-info{ flex:1; }
.drawer-item-info .name{ font-size:.92rem; }
.drawer-item-info .meta{ font-size:.78rem; color:var(--ink-faint); }
.drawer-foot{ padding:1.4rem 1.6rem 1.8rem; border-top:1px solid var(--line); }
.drawer-remove{ font-size:.72rem; letter-spacing:.08em; text-transform:uppercase; color:var(--ink-faint); border-bottom:1px solid var(--ink-faint); }

.toast{
  position:fixed; bottom:1.6rem; left:50%; transform:translateX(-50%) translateY(20px); background:var(--ink); color:var(--ivory);
  padding:.85rem 1.5rem; border-radius:var(--radius-sm); font-size:.82rem; letter-spacing:.02em; z-index:300; opacity:0; pointer-events:none;
  transition:opacity var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);
}
.toast.is-visible{ opacity:1; transform:translateX(-50%) translateY(0); }

/* ================= Section rhythm ================= */
.section{ padding-block:clamp(4rem, 8vw, 7rem); position:relative; }
.section-head{ text-align:center; max-width:640px; margin-inline:auto; margin-bottom:3rem; }
.section-head .eyebrow{ display:block; margin-bottom:.9rem; }
.section-head p{ margin-top:1rem; }
.section-head.align-left{ text-align:left; margin-inline:0; }

/* reveal-on-scroll */
.reveal{ opacity:0; transform:translateY(26px); transition:opacity 1s var(--ease), transform 1s var(--ease); }
.reveal.is-visible{ opacity:1; transform:translateY(0); }

/* ================= Hero ================= */
.hero{ position:relative; min-height:92vh; display:flex; align-items:flex-end; overflow:hidden; }
.hero .linen{ position:absolute; inset:0; }
.hero-scrim{ position:absolute; inset:0; background:linear-gradient(0deg, rgba(54,47,39,.42) 0%, rgba(54,47,39,.06) 46%, rgba(54,47,39,0) 62%); }
.hero-content{ position:relative; z-index:2; color:var(--ivory); padding-block:4.5rem 4rem; width:100%; }
.hero-content .eyebrow{ color:var(--sand); }
.hero-content h1{ color:var(--ivory); margin-block:1rem 1.4rem; max-width:16ch; }
.hero-content .lede{ color:var(--beige); }
.hero-actions{ display:flex; gap:1rem; margin-top:2.2rem; flex-wrap:wrap; }
.scroll-cue{
  position:absolute; bottom:1.8rem; left:50%; transform:translateX(-50%); z-index:2; display:flex; flex-direction:column; align-items:center; gap:.5rem;
  color:var(--ivory); font-size:.68rem; letter-spacing:.2em; text-transform:uppercase; opacity:.85;
}
.scroll-cue .line{ width:1px; height:34px; background:linear-gradient(var(--ivory), transparent); animation:scrollcue 2.2s var(--ease) infinite; }
@keyframes scrollcue{ 0%{ transform:scaleY(0); transform-origin:top; opacity:1;} 50%{ transform:scaleY(1); transform-origin:top; opacity:1;} 51%{ transform-origin:bottom; } 100%{ transform:scaleY(0); transform-origin:bottom; opacity:0; } }

/* ================= Category / Feature Cards ================= */
.grid-3{ display:grid; grid-template-columns:repeat(3, 1fr); gap:1.6rem; }
.grid-4{ display:grid; grid-template-columns:repeat(4, 1fr); gap:1.6rem; }
.grid-2{ display:grid; grid-template-columns:repeat(2, 1fr); gap:1.6rem; }
@media (max-width: 980px){ .grid-3, .grid-4{ grid-template-columns:repeat(2, 1fr); } }
@media (max-width: 620px){ .grid-3, .grid-4, .grid-2{ grid-template-columns:1fr; } }

.cat-card{ position:relative; display:block; border-radius:var(--radius-md); overflow:hidden; height:520px; }
.cat-card .linen{ position:absolute; inset:0; transition:transform var(--dur-slow) var(--ease); }
.cat-card:hover .linen{ transform:scale(1.06); }
.cat-card-scrim{ position:absolute; inset:0; background:linear-gradient(0deg, rgba(54,47,39,.6), transparent 55%); }
.cat-card-label{ position:absolute; left:1.6rem; bottom:1.6rem; right:1.6rem; color:var(--ivory); z-index:2; }
.cat-card-label h3{ color:var(--ivory); }
.cat-card-label .text-link{ color:var(--ivory); border-color:rgba(255,255,255,.6); margin-top:.7rem; display:inline-block; }
@media (max-width: 980px){ .cat-card{ height:400px; } }

/* ================= Product Cards ================= */
.product-card{ position:relative; }
.product-media{ position:relative; border-radius:var(--radius-md); overflow:hidden; aspect-ratio:3/4; }
.product-media .linen{ position:absolute; inset:0; transition:opacity var(--dur-med) var(--ease); }
.product-media .linen.alt{ opacity:0; }
.product-card:hover .linen.alt{ opacity:1; }
.product-card:hover .linen.base{ opacity:0; }
.wishlist-btn{
  position:absolute; top:.85rem; right:.85rem; z-index:3; width:34px; height:34px; border-radius:50%; background:rgba(250,248,245,.9);
  display:flex; align-items:center; justify-content:center; transition:transform var(--dur-fast) var(--ease);
}
.wishlist-btn:hover{ transform:scale(1.08); }
.wishlist-btn svg{ width:16px; height:16px; stroke:var(--ink); fill:none; stroke-width:1.5; transition:fill var(--dur-fast) var(--ease), stroke var(--dur-fast) var(--ease); }
.wishlist-btn.is-active svg{ fill:var(--taupe-deep); stroke:var(--taupe-deep); }
.product-tag{
  position:absolute; top:.85rem; left:.85rem; z-index:3; background:var(--ivory); color:var(--ink); font-size:.62rem; letter-spacing:.1em;
  text-transform:uppercase; padding:.35rem .6rem; border-radius:2px; font-weight:600;
}
.quick-add{
  position:absolute; left:.85rem; right:.85rem; bottom:.85rem; z-index:3; opacity:0; transform:translateY(8px);
  transition:opacity var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);
}
.product-card:hover .quick-add, .product-card:focus-within .quick-add{ opacity:1; transform:translateY(0); }
.product-info{ padding-top:1rem; display:flex; flex-direction:column; gap:.3rem; }
.product-info .cat{ font-size:.68rem; letter-spacing:.1em; text-transform:uppercase; color:var(--ink-faint); }
.product-info .name{ font-size:1.02rem; }
.product-info .price{ font-size:.92rem; color:var(--ink-soft); }
.product-info .price .was{ text-decoration:line-through; color:var(--ink-faint); margin-right:.5rem; }
.swatches{ display:flex; gap:.4rem; margin-top:.3rem; }
.swatch{ width:14px; height:14px; border-radius:50%; border:1px solid rgba(0,0,0,.12); }

/* ================= New Arrivals Carousel ================= */
.carousel{ display:flex; gap:1.6rem; overflow-x:auto; scroll-snap-type:x mandatory; padding-bottom:1rem; scrollbar-width:none; }
.carousel::-webkit-scrollbar{ display:none; }
.carousel .product-card{ flex:0 0 clamp(240px, 26vw, 320px); scroll-snap-align:start; }
.carousel-controls{ display:flex; justify-content:flex-end; gap:.6rem; margin-top:-.5rem; margin-bottom:1.6rem; }
.carousel-btn{ width:42px; height:42px; border-radius:50%; border:1px solid var(--line); display:flex; align-items:center; justify-content:center; transition:border-color var(--dur-fast) var(--ease), background var(--dur-fast) var(--ease); }
.carousel-btn:hover{ border-color:var(--ink); background:var(--ink); }
.carousel-btn:hover svg{ stroke:var(--ivory); }
.carousel-btn svg{ width:15px; height:15px; stroke:var(--ink); fill:none; stroke-width:1.5; }

/* ================= Story split ================= */
.split{ display:grid; grid-template-columns:1fr 1fr; gap:clamp(2rem,5vw,5rem); align-items:center; }
.split .linen{ border-radius:var(--radius-lg); aspect-ratio:4/5; }
.split .eyebrow{ display:block; margin-bottom:1rem; }
.split h2{ margin-bottom:1.3rem; }
.split .lede{ max-width:none; margin-bottom:1.6rem; }
.split.reverse{ direction:rtl; }
.split.reverse > *{ direction:ltr; }
@media (max-width: 860px){ .split{ grid-template-columns:1fr; } .split.reverse{ direction:ltr; } }

.value-list{ display:flex; flex-direction:column; gap:1.1rem; margin-top:1.6rem; }
.value-list li{ display:flex; gap:.9rem; align-items:flex-start; }
.value-list .dot{ width:6px; height:6px; border-radius:50%; background:var(--taupe); margin-top:.6rem; flex-shrink:0; }
.value-list b{ font-weight:600; }

/* ================= Why cards ================= */
.why-card{ text-align:center; padding:2.2rem 1.4rem; }
.why-icon{ width:56px; height:56px; margin-inline:auto; margin-bottom:1.4rem; border-radius:50%; border:1px solid var(--taupe); display:flex; align-items:center; justify-content:center; }
.why-icon svg{ width:24px; height:24px; stroke:var(--taupe-deep); fill:none; stroke-width:1.3; }
.why-card h3{ margin-bottom:.6rem; }
.why-card p{ color:var(--ink-soft); font-size:.92rem; }

/* ================= Lifestyle banner ================= */
.banner{ position:relative; min-height:64vh; display:flex; align-items:center; justify-content:center; text-align:center; overflow:hidden; border-radius:var(--radius-lg); margin-inline:var(--gutter); }
@media (min-width: 1400px){ .banner{ margin-inline:auto; max-width:var(--page-max); } }
.banner .linen{ position:absolute; inset:0; }
.banner-scrim{ position:absolute; inset:0; background:rgba(54,47,39,.38); }
.banner-content{ position:relative; z-index:2; color:var(--ivory); max-width:640px; padding:2rem; }
.banner-content .quote{ font-family:var(--font-display); font-style:italic; font-size:clamp(1.5rem, 3vw, 2.1rem); line-height:1.4; margin-bottom:1.8rem; }

/* ================= Testimonials ================= */
.testi-card{ background:var(--white); border:1px solid var(--line); border-radius:var(--radius-md); padding:2.1rem; display:flex; flex-direction:column; gap:1.1rem; }
.stars{ display:flex; gap:.25rem; }
.stars svg{ width:14px; height:14px; fill:var(--gold); stroke:none; }
.testi-card p{ color:var(--ink-soft); font-size:.96rem; line-height:1.7; }
.testi-person{ display:flex; align-items:center; gap:.8rem; margin-top:.4rem; }
.testi-avatar{ width:40px; height:40px; border-radius:50%; overflow:hidden; }
.testi-person .name{ font-size:.85rem; font-weight:600; }
.testi-person .loc{ font-size:.76rem; color:var(--ink-faint); }

/* ================= Instagram gallery ================= */
.insta-grid{ display:grid; grid-template-columns:repeat(5, 1fr); gap:.7rem; }
.insta-item{ position:relative; aspect-ratio:1/1; border-radius:var(--radius-sm); overflow:hidden; }
.insta-item .linen{ position:absolute; inset:0; transition:transform var(--dur-med) var(--ease); }
.insta-item:hover .linen{ transform:scale(1.08); }
.insta-item::after{ content:""; position:absolute; inset:0; background:rgba(54,47,39,0); transition:background var(--dur-fast) var(--ease); }
.insta-item:hover::after{ background:rgba(54,47,39,.15); }
@media (max-width: 900px){ .insta-grid{ grid-template-columns:repeat(3,1fr); } }
@media (max-width: 560px){ .insta-grid{ grid-template-columns:repeat(2,1fr); } }

/* ================= Newsletter ================= */
.newsletter{ text-align:center; position:relative; overflow:hidden; }
.newsletter-form{ display:flex; gap:.7rem; max-width:440px; margin:1.8rem auto 0; }
.newsletter-form input{ flex:1; padding:1rem 1.2rem; border:1px solid var(--line); background:var(--white); border-radius:2px; }
.newsletter-form input:focus{ border-color:var(--taupe); }
.form-note{ font-size:.76rem; color:var(--ink-faint); margin-top:1rem; }

/* ================= Footer ================= */
.site-footer{ background:var(--beige); border-top:1px solid var(--line); padding-top:4.5rem; }
.footer-grid{ display:grid; grid-template-columns:1.5fr repeat(4, 1fr); gap:2.5rem; padding-bottom:3rem; }
.footer-brand p{ color:var(--ink-soft); font-size:.9rem; margin-top:1rem; max-width:32ch; }
.footer-social{ display:flex; gap:.8rem; margin-top:1.5rem; }
.footer-social a{ width:34px; height:34px; border:1px solid var(--line); border-radius:50%; display:flex; align-items:center; justify-content:center; transition:background var(--dur-fast), border-color var(--dur-fast); }
.footer-social a:hover{ background:var(--ink); border-color:var(--ink); }
.footer-social a:hover svg{ stroke:var(--ivory); }
.footer-social svg{ width:14px; height:14px; stroke:var(--ink); fill:none; stroke-width:1.4; }
.footer-col h4{ font-size:.75rem; letter-spacing:.1em; text-transform:uppercase; margin-bottom:1.2rem; }
.footer-col ul{ display:flex; flex-direction:column; gap:.75rem; }
.footer-col a{ font-size:.88rem; color:var(--ink-soft); }
.footer-col a:hover{ color:var(--ink); }
.footer-bottom{ border-top:1px solid var(--line); padding:1.6rem 0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; font-size:.78rem; color:var(--ink-faint); }
.footer-bottom .legal{ display:flex; gap:1.4rem; }
@media (max-width: 900px){ .footer-grid{ grid-template-columns:repeat(2,1fr); } }
@media (max-width: 560px){ .footer-grid{ grid-template-columns:1fr; } }

/* ================= Breadcrumb / page hero ================= */
.page-hero{ padding-block:3.4rem 2.4rem; text-align:center; }
.breadcrumb{ font-size:.74rem; letter-spacing:.08em; text-transform:uppercase; color:var(--ink-faint); margin-bottom:1rem; }
.breadcrumb a:hover{ color:var(--ink); }

/* ================= Shop page ================= */
.shop-layout{ display:grid; grid-template-columns:250px 1fr; gap:3rem; align-items:flex-start; }
.filters{ position:sticky; top:100px; display:flex; flex-direction:column; gap:2.2rem; }
.filter-group h4{ font-size:.75rem; letter-spacing:.1em; text-transform:uppercase; margin-bottom:1rem; }
.filter-option{ display:flex; align-items:center; gap:.6rem; font-size:.9rem; color:var(--ink-soft); padding:.3rem 0; cursor:pointer; }
.filter-option input{ accent-color:var(--ink); }
.filter-option:hover{ color:var(--ink); }
.color-swatches{ display:flex; flex-wrap:wrap; gap:.6rem; }
.color-swatch{ width:24px; height:24px; border-radius:50%; border:1px solid var(--line); cursor:pointer; position:relative; }
.color-swatch.is-active::after{ content:""; position:absolute; inset:-4px; border:1px solid var(--ink); border-radius:50%; }
.price-slider{ width:100%; accent-color:var(--ink); }
.shop-toolbar{ display:flex; justify-content:space-between; align-items:center; margin-bottom:2rem; flex-wrap:wrap; gap:1rem; }
.shop-count{ font-size:.85rem; color:var(--ink-faint); }
.shop-controls{ display:flex; gap:1rem; align-items:center; }
.select-elegant{ border:1px solid var(--line); background:var(--white); padding:.6rem 1rem; border-radius:2px; font-size:.82rem; }
.search-box{ display:flex; align-items:center; gap:.6rem; border-bottom:1px solid var(--line); padding-bottom:.5rem; margin-bottom:2rem; }
.search-box input{ border:none; background:none; flex:1; font-size:.95rem; }
.search-box svg{ width:16px; height:16px; stroke:var(--ink-faint); fill:none; stroke-width:1.5; }
.pagination{ display:flex; justify-content:center; gap:.6rem; margin-top:3.5rem; }
.page-btn{ width:38px; height:38px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:.85rem; border:1px solid transparent; }
.page-btn.is-active{ border-color:var(--ink); }
.page-btn:hover{ background:var(--beige); }
@media (max-width: 860px){ .shop-layout{ grid-template-columns:1fr; } .filters{ position:static; } }

/* ================= Product detail ================= */
.product-detail{ display:grid; grid-template-columns:1fr 1fr; gap:clamp(2rem,5vw,4.5rem); }
.pd-gallery{ display:grid; grid-template-columns:96px 1fr; gap:1rem; }
.pd-thumbs{ display:flex; flex-direction:column; gap:.9rem; }
.pd-thumb{ aspect-ratio:3/4; border-radius:var(--radius-sm); overflow:hidden; opacity:.55; transition:opacity var(--dur-fast); cursor:pointer; }
.pd-thumb.is-active, .pd-thumb:hover{ opacity:1; outline:1px solid var(--ink); outline-offset:2px; }
.pd-main{ position:relative; border-radius:var(--radius-lg); overflow:hidden; aspect-ratio:4/5; cursor:zoom-in; }
.pd-main .linen{ position:absolute; inset:0; transition:transform var(--dur-med) var(--ease); }
.pd-main.is-zoomed .linen{ transform:scale(1.5); }
@media (max-width: 720px){ .pd-gallery{ grid-template-columns:1fr; } .pd-thumbs{ flex-direction:row; overflow-x:auto; } .pd-thumb{ flex:0 0 70px; } }

.pd-info .cat{ font-size:.78rem; letter-spacing:.1em; text-transform:uppercase; color:var(--ink-faint); }
.pd-info h1{ margin-block:.6rem .8rem; font-size:clamp(1.9rem,3vw,2.6rem); }
.pd-price{ font-size:1.2rem; color:var(--ink-soft); margin-bottom:1.4rem; }
.pd-rating{ display:flex; align-items:center; gap:.6rem; margin-bottom:1.6rem; font-size:.85rem; color:var(--ink-soft); }
.pd-desc{ color:var(--ink-soft); margin-bottom:1.8rem; }
.option-row{ margin-bottom:1.6rem; }
.option-row .label-row{ display:flex; justify-content:space-between; margin-bottom:.8rem; font-size:.82rem; }
.option-row .label-row .size-guide{ text-decoration:underline; color:var(--ink-faint); }
.size-options{ display:flex; gap:.6rem; flex-wrap:wrap; }
.size-opt{ min-width:44px; height:44px; padding:0 .6rem; border:1px solid var(--line); border-radius:2px; display:flex; align-items:center; justify-content:center; font-size:.82rem; transition:all var(--dur-fast); }
.size-opt:hover{ border-color:var(--ink); }
.size-opt.is-selected{ background:var(--ink); color:var(--ivory); border-color:var(--ink); }
.qty-row{ display:flex; align-items:center; border:1px solid var(--line); border-radius:2px; width:fit-content; }
.qty-row button{ width:40px; height:44px; background:none; border:none; font-size:1rem; }
.qty-row span{ width:36px; text-align:center; font-size:.9rem; }
.pd-actions{ display:flex; gap:.8rem; margin-top:1.8rem; }
.pd-accordion{ margin-top:2.4rem; border-top:1px solid var(--line); }
.acc-item{ border-bottom:1px solid var(--line); }
.acc-trigger{ width:100%; display:flex; justify-content:space-between; align-items:center; padding:1.2rem 0; background:none; border:none; text-align:left; font-size:.92rem; font-weight:600; }
.acc-trigger .plus{ font-size:1.1rem; transition:transform var(--dur-fast) var(--ease); }
.acc-item.is-open .acc-trigger .plus{ transform:rotate(45deg); }
.acc-panel{ max-height:0; overflow:hidden; transition:max-height var(--dur-med) var(--ease); }
.acc-panel-inner{ padding-bottom:1.3rem; color:var(--ink-soft); font-size:.9rem; line-height:1.75; }
.sticky-add{
  position:fixed; left:0; right:0; bottom:0; z-index:90; background:var(--ivory); border-top:1px solid var(--line);
  padding:.9rem var(--gutter); display:flex; align-items:center; justify-content:space-between; gap:1rem;
  transform:translateY(100%); transition:transform var(--dur-fast) var(--ease);
}
.sticky-add.is-visible{ transform:translateY(0); }
.sticky-add .name{ font-size:.88rem; }
.sticky-add .price{ color:var(--ink-soft); font-size:.85rem; }

/* ================= Reviews ================= */
.review-summary{ display:flex; gap:2.5rem; align-items:center; padding:2.2rem 0; border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
.review-score{ text-align:center; }
.review-score .num{ font-family:var(--font-display); font-size:3rem; }
.review-item{ padding:1.8rem 0; border-bottom:1px solid var(--line); }
.review-item .head{ display:flex; justify-content:space-between; align-items:center; margin-bottom:.5rem; }
.review-item .name{ font-weight:600; font-size:.9rem; }
.review-item .date{ font-size:.78rem; color:var(--ink-faint); }
.review-item p{ color:var(--ink-soft); font-size:.92rem; margin-top:.6rem; }

/* ================= About page ================= */
.timeline{ display:flex; flex-direction:column; gap:0; margin-top:1rem; }
.timeline-row{ display:grid; grid-template-columns:120px 1fr; gap:2rem; padding:2.2rem 0; border-top:1px solid var(--line); }
.timeline-row:last-child{ border-bottom:1px solid var(--line); }
.timeline-row .year{ font-family:var(--font-display); font-size:1.6rem; color:var(--taupe-deep); }
@media (max-width: 640px){ .timeline-row{ grid-template-columns:1fr; gap:.6rem; } }

.values-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:2rem; }
@media (max-width: 860px){ .values-grid{ grid-template-columns:1fr; } }
.value-card{ padding:2rem; border:1px solid var(--line); border-radius:var(--radius-md); }
.value-card .mark{ font-family:var(--font-display); font-style:italic; font-size:1.6rem; color:var(--taupe); margin-bottom:1rem; display:block; }

/* ================= Contact page ================= */
.contact-layout{ display:grid; grid-template-columns:1fr 1fr; gap:clamp(2rem,5vw,4.5rem); }
.form-group{ margin-bottom:1.4rem; }
.form-group label{ display:block; font-size:.78rem; letter-spacing:.06em; text-transform:uppercase; margin-bottom:.6rem; color:var(--ink-soft); }
.form-group input, .form-group textarea{ width:100%; padding:.9rem 1rem; border:1px solid var(--line); background:var(--white); border-radius:2px; }
.form-group input:focus, .form-group textarea:focus{ border-color:var(--taupe); }
.contact-info-card{ background:var(--beige); border-radius:var(--radius-md); padding:2.4rem; margin-bottom:1.6rem; }
.contact-info-card .row{ display:flex; gap:1rem; padding:.9rem 0; border-bottom:1px solid var(--line); }
.contact-info-card .row:last-child{ border-bottom:none; }
.contact-info-card .row .label{ width:100px; font-size:.8rem; color:var(--ink-faint); }
@media (max-width: 860px){ .contact-layout{ grid-template-columns:1fr; } }

/* ================= FAQ page ================= */
.faq-tabs{ display:flex; gap:.8rem; flex-wrap:wrap; justify-content:center; margin-bottom:3rem; }
.faq-tab{ padding:.7rem 1.3rem; border:1px solid var(--line); border-radius:20px; font-size:.8rem; letter-spacing:.03em; transition:all var(--dur-fast); }
.faq-tab.is-active, .faq-tab:hover{ background:var(--ink); color:var(--ivory); border-color:var(--ink); }
.faq-group{ display:none; max-width:760px; margin-inline:auto; }
.faq-group.is-active{ display:block; }

/* ================= Utility ================= */
.mt-0{ margin-top:0; } .center{ text-align:center; } .mx-auto{ margin-inline:auto; }
.sr-only{ position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }

`;

/* ---------------- Icons ---------------- */
const Icon = ({ path, size = 18, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" {...rest}>
    {path}
  </svg>
);
const IconSearch = (p) => <Icon {...p} path={<><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.6" y2="16.6" /></>} />;
const IconHeart = (p) => <Icon {...p} path={<path d="M12 21s-7.5-4.7-10-9.3C.4 8.1 2 4.5 5.6 4.1c2-.2 3.7.8 6.4 3.2 2.7-2.4 4.4-3.4 6.4-3.2C22 4.5 23.6 8.1 22 11.7 19.5 16.3 12 21 12 21z" />} />;
const IconBag = (p) => <Icon {...p} path={<><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>} />;
const IconClose = (p) => <Icon {...p} path={<><line x1="4" y1="4" x2="20" y2="20" /><line x1="20" y1="4" x2="4" y2="20" /></>} />;
const IconMenu = (p) => <Icon {...p} path={<><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>} />;
const IconChevL = (p) => <Icon {...p} path={<path d="M15 5l-7 7 7 7" />} />;
const IconChevR = (p) => <Icon {...p} path={<path d="M9 5l7 7-7 7" />} />;
const IconLeaf = (p) => <Icon {...p} path={<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />} />;
const IconClock = (p) => <Icon {...p} path={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>} />;
const IconHome = (p) => <Icon {...p} path={<><path d="M4 20V10l8-6 8 6v10" /><path d="M9 20v-6h6v6" /></>} />;
const IconInsta = (p) => <Icon {...p} path={<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></>} />;
const IconPin = (p) => <Icon {...p} path={<><circle cx="12" cy="12" r="9" /><path d="M9 17c1-3 1.5-5.5 1.5-7A2.5 2.5 0 0114.5 8c1.4 0 2.5 1 2.5 2.7 0 2.6-1.5 4.8-3.5 4.8-1 0-1.7-.6-2-1.2" /></>} />;
const IconFb = (p) => <Icon {...p} path={<path d="M15 8h2V5h-2a4 4 0 00-4 4v2H9v3h2v6h3v-6h2.2l.8-3H14v-1.5c0-.6.3-1.5 1-1.5z" />} />;

const GraceArc = () => (
  <div className="divider-arc reveal-in">
    <svg className="grace-arc" width="180" height="40" viewBox="0 0 180 40"><path d="M4 4 Q90 46 176 4" /></svg>
  </div>
);

/* ---------------- Reveal-on-scroll wrapper ---------------- */
function Reveal({ children, className = "", as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setVisible(true); io.unobserve(e.target); } }),
      { threshold: 0.14 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------------- Linen placeholder "photo" ---------------- */
function Linen({ tone = "sand", label, image, className = "", children, ...rest }) {
  return (
    <div className={`linen tone-${tone} ${image ? "has-image" : ""} ${className}`} {...rest}>
      {image ? <img src={image} alt={label || ""} loading="lazy" /> : (label && <span className="linen-mark">{label}</span>)}
      {children}
    </div>
  );
}

/* ---------------- Product data ---------------- */
/*
  EDIT THIS ARRAY WITH YOUR OWN PRODUCTS.
  Each product needs: id (unique, no spaces), name, price, cat (one of
  "apparel" / "accessories" / "faith" — used by the shop page filters),
  catLabel (display name), and tone (a fallback color while you don't
  have a photo yet: sand / stone / sage / gold / blush / ink).

  To use a REAL photo instead of the placeholder, add an `image` field
  (and optionally `altImage` for the hover-swap photo) with a URL, e.g.:
    { id: "grace-cardigan", name: "The Grace Cardigan", price: 88,
      cat: "apparel", catLabel: "Apparel",
      image: "/images/grace-cardigan.jpg",
      altImage: "/images/grace-cardigan-detail.jpg" }
  Product photos should live in /public/images/ (create that folder) —
  files placed there are served at the root, e.g. /images/my-photo.jpg.
  Once `image` is set, `tone` is ignored for that product.

  Optional: add a `gallery` field (array of image URLs) to control the
  4 photos shown on that product's detail page, e.g.:
    gallery: ["/images/cardigan-1.jpg", "/images/cardigan-2.jpg"]
*/
const PRODUCTS = [
  { id: "grace-cardigan", name: "The Grace Cardigan", price: 88, cat: "apparel", catLabel: "Apparel", tone: "sand", altTone: "stone", tag: "Best Seller", swatches: ["#E8DDCF", "#D9D2C8", "#362F27"] },
  { id: "linen-trouser", name: "Linen Wide-Leg Trouser", price: 96, cat: "apparel", catLabel: "Apparel", tone: "stone", altTone: "sand", swatches: ["#F5EFE8", "#B9A58D"] },
  { id: "sage-wrap-dress", name: "Sage Wrap Dress", price: 104, cat: "apparel", catLabel: "Apparel", tone: "sage", altTone: "stone" },
  { id: "grace-hoodie", name: "Quiet Grace Hoodie", price: 74, cat: "apparel", catLabel: "Apparel", tone: "blush", altTone: "sand", tag: "New" },
  { id: "heirloom-tote", name: "Heirloom Tote", price: 128, cat: "accessories", catLabel: "Accessories", tone: "gold", altTone: "sand", tag: "New", swatches: ["#C9A66B", "#362F27"] },
  { id: "sun-hat", name: "Woven Sun Hat", price: 46, cat: "accessories", catLabel: "Accessories", tone: "gold", altTone: "stone" },
  { id: "hair-scarf", name: "Linen Hair Scarf", price: 28, cat: "accessories", catLabel: "Accessories", tone: "sand", altTone: "stone" },
  { id: "faith-pendant", name: "Faith Pendant Necklace", price: 54, cat: "faith", catLabel: "Faith Collection", tone: "blush", altTone: "sand", swatches: ["#C9A66B"] },
  { id: "scripture-journal", name: "Scripture Journal", price: 38, cat: "faith", catLabel: "Faith Collection", tone: "sage", altTone: "stone" },
];

const NAV_ITEMS = [
  { key: "shop", label: "Shop All" },
  { key: "about", label: "Our Story" },
  { key: "contact", label: "Contact" },
  { key: "faq", label: "FAQ" },
];

/* ================= Product Card ================= */
function ProductCard({ product, wishlist, toggleWishlist, addToCart, onView, reveal = true }) {
  const Wrap = reveal ? Reveal : "div";
  const wrapProps = reveal ? { className: "product-card" } : { className: "product-card" };
  const isWished = wishlist.has(product.id);
  return (
    <Wrap {...wrapProps}>
      <div className="product-media">
        <Linen tone={product.tone} image={product.image} label={product.name} className="base" />
        {product.altTone && <Linen tone={product.altTone} image={product.altImage} label={`${product.name} — detail`} className="alt" />}
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button className={`wishlist-btn ${isWished ? "is-active" : ""}`} aria-label="Toggle wishlist" onClick={() => toggleWishlist(product)}>
          <IconHeart />
        </button>
        <div className="quick-add">
          <button className="btn btn-primary btn-full btn-sm" onClick={() => (onView ? onView(product) : addToCart(product))}>
            {onView ? "View Product" : "Quick Add"}
          </button>
        </div>
      </div>
      <div className="product-info">
        <span className="cat">{product.catLabel}</span>
        <a href="#" className="name" onClick={(e) => { e.preventDefault(); onView && onView(product); }}>{product.name}</a>
        <span className="price">${product.price}</span>
        {product.swatches && (
          <div className="swatches">
            {product.swatches.map((c, i) => <span key={i} className="swatch" style={{ background: c }} />)}
          </div>
        )}
      </div>
    </Wrap>
  );
}

/* ================= Header ================= */
function Header({ page, setPage, cartCount, wishCount, onOpenCart, navOpen, setNavOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const go = (key) => { setPage(key); setNavOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <>
      <div className="announce-bar">Complimentary shipping on all orders over $150</div>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a href="#" className="logo-mark" onClick={(e) => { e.preventDefault(); go("home"); }}>
            <span className="monogram">V·G</span>
            <span className="wordmark">Virtue <span className="amp">&amp;</span> Grace</span>
          </a>
          <nav className={`main-nav ${navOpen ? "is-open" : ""}`}>
            {NAV_ITEMS.map((item) => (
              <a key={item.key} href="#" className={page === item.key ? "active" : ""} onClick={(e) => { e.preventDefault(); go(item.key); }}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-btn" aria-label="Search"><IconSearch /></button>
            <button className="icon-btn" aria-label="Wishlist">
              <IconHeart />
              {wishCount > 0 && <span className="badge">{wishCount}</span>}
            </button>
            <button className="icon-btn" aria-label="Shopping bag" onClick={onOpenCart}>
              <IconBag />
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
            <button className="nav-toggle" aria-label="Open menu" aria-expanded={navOpen} onClick={() => setNavOpen((o) => !o)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

/* ================= Drawer ================= */
function Drawer({ open, onClose, cart, removeFromCart }) {
  return (
    <>
      <div className={`drawer-overlay ${open ? "is-open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "is-open" : ""}`} aria-label="Shopping bag">
        <div className="drawer-head">
          <h3 className="h3">Your Bag</h3>
          <button className="icon-btn" aria-label="Close bag" onClick={onClose}><IconClose size={16} /></button>
        </div>
        <div className="drawer-body">
          {cart.length === 0 ? (
            <p className="drawer-empty">Your bag is currently empty.<br />Discover pieces made with intention.</p>
          ) : cart.map((item, i) => (
            <div className="drawer-item" key={i}>
              <Linen tone={item.tone} className="drawer-thumb" />
              <div className="drawer-item-info">
                <div className="name">{item.name}</div>
                <div className="meta">{item.size ? `Size ${item.size} · ` : ""}${item.price}</div>
                <button className="drawer-remove" onClick={() => removeFromCart(i)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="drawer-foot">
          <p className="form-note" style={{ marginBottom: "1.2rem" }}>Shipping and taxes calculated at checkout.</p>
          <button className="btn btn-primary btn-full">Checkout</button>
        </div>
      </aside>
    </>
  );
}

/* ================= Toast ================= */
function Toast({ message }) {
  return <div className={`toast ${message ? "is-visible" : ""}`}>{message}</div>;
}

/* ================= Footer ================= */
function Footer({ setPage }) {
  const go = (key) => { setPage(key); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo-mark" onClick={(e) => { e.preventDefault(); go("home"); }}>
              <span className="monogram">V·G</span><span className="wordmark">Virtue <span className="amp">&amp;</span> Grace</span>
            </a>
            <p>Timeless style, purposeful living. Fashion inspired by grace, created with intention for women who value quiet elegance.</p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram"><IconInsta size={14} /></a>
              <a href="#" aria-label="Pinterest"><IconPin size={14} /></a>
              <a href="#" aria-label="Facebook"><IconFb size={14} /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>About</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go("about"); }}>Our Story</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go("about"); }}>Mission &amp; Values</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go("shop"); }}>Faith Collection</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go("faq"); }}>FAQ</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go("faq"); }}>Shipping</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go("faq"); }}>Returns</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go("contact"); }}>Contact Us</a></li>
              <li><a href="mailto:hello@virtueandgrace.com">hello@virtueandgrace.com</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go("contact"); }}>Store Location</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Newsletter</h4>
            <ul><li><a href="#" onClick={(e) => { e.preventDefault(); go("home"); }}>Subscribe</a></li></ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Virtue &amp; Grace. All rights reserved.</span>
          <div className="legal"><a href="#">Privacy Policy</a><a href="#">Terms of Service</a></div>
        </div>
      </div>
    </footer>
  );
}

/* ================= Accordion ================= */
function Accordion({ items, singleOpen = true, defaultOpenIndex = 0 }) {
  const [openSet, setOpenSet] = useState(new Set([defaultOpenIndex]));
  const toggle = (i) => {
    setOpenSet((prev) => {
      const next = singleOpen ? new Set() : new Set(prev);
      if (prev.has(i) && singleOpen) return next;
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };
  return (
    <div className="pd-accordion">
      {items.map((item, i) => {
        const isOpen = openSet.has(i);
        return (
          <div className={`acc-item ${isOpen ? "is-open" : ""}`} key={i}>
            <button className="acc-trigger" onClick={() => toggle(i)}>
              <span>{item.q}</span><span className="plus">+</span>
            </button>
            <div className="acc-panel" style={{ maxHeight: isOpen ? "260px" : "0" }}>
              <div className="acc-panel-inner">{item.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ================= HOME PAGE ================= */
function HomePage({ wishlist, toggleWishlist, addToCart, viewProduct, setPage, subscribe }) {
  const trackRef = useRef(null);
  const scrollCarousel = (dir) => trackRef.current && trackRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  const [email, setEmail] = useState("");
  const bestSellers = PRODUCTS.slice(0, 4);

  return (
    <>
      <section className="hero">
        <Linen tone="sand" label="Lifestyle photography — woman in linen, morning light" />
        <div className="hero-scrim" />
        <div className="container hero-content">
          <span className="eyebrow">Virtue &amp; Grace</span>
          <h1>Timeless Style.<br />Purposeful Living.</h1>
          <p className="lede">Fashion inspired by grace, created with intention, and designed for women who value timeless elegance.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => setPage("shop")}>Shop Collection</button>
            <button className="btn btn-ghost-light" onClick={() => setPage("about")}>Our Story</button>
          </div>
        </div>
        <div className="scroll-cue"><span className="line" />Scroll</div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head" as="div"><span className="eyebrow">Shop by Category</span><h2>Considered pieces, for every part of your day</h2></Reveal>
          <div className="grid-3">
            {[
              { cat: "apparel", tone: "sand", label: "Apparel", desc: "Neutral knits & linen" },
              { cat: "accessories", tone: "gold", label: "Accessories", desc: "Totes, hats & jewelry" },
              { cat: "faith", tone: "sage", label: "Faith Collection", desc: "Quiet symbols of belief" },
            ].map((c) => (
              <Reveal as="a" href="#" key={c.cat} className="cat-card" onClick={(e) => { e.preventDefault(); setPage("shop"); }}>
                <Linen tone={c.tone} label={`${c.label} — ${c.desc}`} />
                <div className="cat-card-scrim" />
                <div className="cat-card-label"><h3>{c.label}</h3><span className="text-link">Shop {c.label}</span></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GraceArc />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head"><span className="eyebrow">Best Sellers</span><h2>Loved, and worn, again and again</h2></Reveal>
          <div className="grid-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} onView={viewProduct} />
            ))}
          </div>
          <div className="center" style={{ marginTop: "2.8rem" }}>
            <button className="btn btn-outline" onClick={() => setPage("shop")}>View All Best Sellers</button>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--beige)" }}>
        <div className="container">
          <div className="section-head align-left" style={{ marginBottom: "1rem" }}>
            <span className="eyebrow">New Arrivals</span><h2>Just added to the collection</h2>
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn" aria-label="Previous" onClick={() => scrollCarousel(-1)}><IconChevL size={15} /></button>
            <button className="carousel-btn" aria-label="Next" onClick={() => scrollCarousel(1)}><IconChevR size={15} /></button>
          </div>
          <div className="carousel" ref={trackRef}>
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} product={p} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} onView={viewProduct} reveal={false} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="split">
            <Linen tone="sand" label="Founder writing at a linen-topped desk, morning light" />
            <div>
              <span className="eyebrow">Our Story</span>
              <h2>Beauty that begins from within</h2>
              <p className="lede">Virtue &amp; Grace was founded on a simple conviction: that fashion should never define a woman — it should complement who she already is. Every piece we create is intended to help her feel confident, feminine, and beautifully herself.</p>
              <ul className="value-list">
                <li><span className="dot" /><span><b>Mission.</b> To create timeless, quality pieces that honor character over trend.</span></li>
                <li><span className="dot" /><span><b>Vision.</b> A wardrobe of intention — fewer pieces, chosen with care, worn for years.</span></li>
                <li><span className="dot" /><span><b>Values.</b> Virtue, grace, quality, and purpose in everything we make.</span></li>
              </ul>
              <button className="text-link" style={{ marginTop: "2rem", display: "inline-block", background: "none", border: "none", borderBottom: "1px solid var(--ink)" }} onClick={() => setPage("about")}>Read Our Full Story</button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: "var(--beige)" }}>
        <div className="container">
          <Reveal className="section-head"><span className="eyebrow">Why Virtue &amp; Grace</span><h2>What sets every piece apart</h2></Reveal>
          <div className="grid-4">
            {[
              { icon: <IconLeaf />, title: "Quality", body: "Considered fabrics and construction, made to be worn for years, not seasons." },
              { icon: <IconClock />, title: "Purpose", body: "Every piece is designed with intention — nothing added simply to trend." },
              { icon: <IconHome />, title: "Timeless Design", body: "Neutral, elegant silhouettes that never feel out of season." },
              { icon: <IconHeart />, title: "Faith Inspired", body: "Rooted in virtue and grace, quietly present in all that we create." },
            ].map((w) => (
              <Reveal className="why-card" key={w.title}>
                <div className="why-icon">{w.icon}</div>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <Reveal className="banner">
          <Linen tone="ink" label="Woman by a window with coffee and an open book" />
          <div className="banner-scrim" />
          <div className="banner-content">
            <p className="quote">"Charm is deceptive, and beauty does not last; but a woman who fears the Lord will be greatly praised."</p>
            <button className="btn btn-ghost-light" onClick={() => setPage("shop")}>Shop the Collection</button>
          </div>
        </Reveal>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head"><span className="eyebrow">Kind Words</span><h2>Loved by women who value intention</h2></Reveal>
          <div className="grid-3">
            {[
              { name: "Hannah R.", loc: "Charleston, SC", tone: "sand", quote: "Every piece feels like it was made to last a lifetime. The quality is unlike anything I've owned before, and it fits so easily into how I already dress." },
              { name: "Caroline M.", loc: "Franklin, TN", tone: "stone", quote: "I love that I can build a wardrobe I feel confident in without it feeling loud or trend-driven. Virtue & Grace feels like me." },
              { name: "Olivia P.", loc: "Austin, TX", tone: "gold", quote: "The Faith Collection pieces are beautiful and understated — meaningful without ever feeling like a statement piece." },
            ].map((t) => (
              <Reveal className="testi-card" key={t.name}>
                <div className="stars">★★★★★</div>
                <p>"{t.quote}"</p>
                <div className="testi-person">
                  <Linen tone={t.tone} className="testi-avatar" />
                  <div><div className="name">{t.name}</div><div className="loc">{t.loc}</div></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head"><span className="eyebrow">@virtueandgrace</span><h2>Follow along</h2></Reveal>
          <div className="insta-grid">
            {["sand", "stone", "gold", "sage", "blush"].map((tone, i) => (
              <Reveal as="a" href="#" key={i} className="insta-item"><Linen tone={tone} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section newsletter" style={{ background: "var(--beige)" }}>
        <div className="light-wash" />
        <Reveal className="container" style={{ position: "relative" }}>
          <span className="eyebrow">Join Us</span>
          <h2>Grace, delivered gently to your inbox</h2>
          <p className="lede mx-auto">Be the first to know about new arrivals, seasonal collections, and reflections on style with purpose.</p>
          <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); if (email) { subscribe(); setEmail(""); } }}>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
          <p className="form-note">No spam — just intention, delivered occasionally.</p>
        </Reveal>
      </section>
    </>
  );
}

/* ================= SHOP PAGE ================= */
function ShopPage({ wishlist, toggleWishlist, addToCart, viewProduct, setPage }) {
  const [activeCats, setActiveCats] = useState(new Set());
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const toggleCat = (cat) => setActiveCats((prev) => {
    const next = new Set(prev);
    next.has(cat) ? next.delete(cat) : next.add(cat);
    return next;
  });

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => (!activeCats.size || activeCats.has(p.cat)) && p.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCats, query, sort]);

  return (
    <main>
      <div className="page-hero container">
        <div className="breadcrumb"><a href="#" onClick={(e) => { e.preventDefault(); setPage("home"); }}>Home</a> / Shop All</div>
        <h1 className="h1" style={{ fontSize: "clamp(2.2rem,4vw,3.2rem)" }}>Shop All</h1>
        <p className="lede mx-auto center" style={{ marginTop: "1rem" }}>Considered pieces for a wardrobe built on intention, not impulse.</p>
      </div>

      <div className="container section" style={{ paddingTop: "1rem" }}>
        <div className="shop-layout">
          <aside className="filters">
            <div className="filter-group">
              <h4>Category</h4>
              {[["apparel", "Apparel"], ["accessories", "Accessories"], ["faith", "Faith Collection"]].map(([val, label]) => (
                <label className="filter-option" key={val}>
                  <input type="checkbox" checked={activeCats.has(val)} onChange={() => toggleCat(val)} /> {label}
                </label>
              ))}
            </div>
            <div className="filter-group">
              <h4>Color</h4>
              <div className="color-swatches">
                {["#E8DDCF", "#D9D2C8", "#B9A58D", "#C9A66B", "#A9B497", "#362F27"].map((c) => (
                  <span className="color-swatch" key={c} style={{ background: c }} />
                ))}
              </div>
            </div>
            <div className="filter-group">
              <h4>Size</h4>
              {["XS", "S", "M", "L", "XL"].map((s) => <label className="filter-option" key={s}><input type="checkbox" /> {s}</label>)}
            </div>
            <div className="filter-group">
              <h4>Price</h4>
              <input type="range" min="20" max="200" defaultValue="150" className="price-slider" />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".78rem", color: "var(--ink-faint)", marginTop: ".5rem" }}><span>$20</span><span>$200</span></div>
            </div>
          </aside>

          <div>
            <div className="search-box">
              <IconSearch size={16} />
              <input type="text" placeholder="Search pieces..." aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <div className="shop-toolbar">
              <span className="shop-count">{filtered.length} pieces</span>
              <div className="shop-controls">
                <select className="select-elegant" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
            <div className="grid-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} onView={viewProduct} reveal={false} />
              ))}
            </div>
            <div className="pagination">
              <span className="page-btn is-active">1</span><span className="page-btn">2</span><span className="page-btn">3</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

/* ================= PRODUCT DETAIL PAGE ================= */
function ProductPage({ product, wishlist, toggleWishlist, addToCart, setPage, viewProduct }) {
  const [size, setSize] = useState("S");
  const [qty, setQty] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const actionsRef = useRef(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => { setSize("S"); setQty(1); }, [product]);

  useEffect(() => {
    const el = actionsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const galleryItems = product.gallery && product.gallery.length
    ? product.gallery.map((img) => ({ image: img }))
    : [{ tone: product.tone }, { tone: product.altTone || product.tone }, { tone: "blush" }, { tone: "sage" }];
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => { setActiveIndex(0); }, [product]);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const faqItems = [
    { q: "Materials & Care", a: "70% cotton, 30% responsibly sourced wool. Hand wash cold or dry clean. Lay flat to dry. Store folded to preserve shape." },
    { q: "Shipping", a: "Complimentary shipping on orders over $150. Standard delivery arrives in 4–7 business days; expedited options available at checkout." },
    { q: "Returns", a: "Returns accepted within 30 days of delivery on unworn items with tags attached. See our full returns policy for details." },
  ];

  return (
    <main>
      <div className="page-hero container" style={{ paddingBottom: 0 }}>
        <div className="breadcrumb">
          <a href="#" onClick={(e) => { e.preventDefault(); setPage("home"); }}>Home</a> / <a href="#" onClick={(e) => { e.preventDefault(); setPage("shop"); }}>Shop</a> / {product.name}
        </div>
      </div>

      <div className="container section" style={{ paddingTop: "1.5rem" }}>
        <div className="product-detail">
          <div className="pd-gallery">
            <div className="pd-thumbs">
              {galleryItems.map((g, i) => (
                <div key={i} className={`pd-thumb linen tone-${g.tone || "sand"} ${g.image ? "has-image" : ""} ${activeIndex === i ? "is-active" : ""}`} onClick={() => setActiveIndex(i)}>
                  {g.image && <img src={g.image} alt={`${product.name} thumbnail ${i + 1}`} loading="lazy" />}
                </div>
              ))}
            </div>
            <div className={`pd-main ${zoomed ? "is-zoomed" : ""}`} onClick={() => setZoomed((z) => !z)}>
              <Linen tone={galleryItems[activeIndex].tone} image={galleryItems[activeIndex].image} label={`${product.name} — full length, natural light`} />
            </div>
          </div>

          <div className="pd-info">
            <span className="cat">{product.catLabel}</span>
            <h1>{product.name}</h1>
            <div className="pd-rating"><span className="stars" style={{ color: "var(--gold)" }}>★★★★★</span><span>4.9 (128 reviews)</span></div>
            <div className="pd-price">${product.price.toFixed(2)}</div>
            <p className="pd-desc">An effortless, elevated piece designed to become part of your everyday uniform, not just a season's trend — considered fabrics, timeless silhouette, made to be worn for years.</p>

            <div className="option-row">
              <div className="label-row"><span>Size</span><a href="#" className="size-guide" onClick={(e) => e.preventDefault()}>Size Guide</a></div>
              <div className="size-options">
                {["XS", "S", "M", "L", "XL"].map((s) => (
                  <button key={s} className={`size-opt ${size === s ? "is-selected" : ""}`} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>

            <div className="option-row">
              <div className="label-row"><span>Quantity</span></div>
              <div className="qty-row">
                <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
              </div>
            </div>

            <div className="pd-actions" ref={actionsRef}>
              <button className="btn btn-primary btn-full" onClick={() => addToCart(product, size, qty)}>Add to Bag — ${(product.price * qty).toFixed(2)}</button>
              <button className={`wishlist-btn ${wishlist.has(product.id) ? "is-active" : ""}`} style={{ position: "static" }} aria-label="Add to wishlist" onClick={() => toggleWishlist(product)}><IconHeart /></button>
            </div>

            <Accordion items={faqItems} defaultOpenIndex={0} />
          </div>
        </div>
      </div>

      <div className="container section" style={{ paddingTop: 0 }}>
        <h2 className="h2" style={{ marginBottom: "1.5rem" }}>Reviews</h2>
        <div className="review-summary">
          <div className="review-score"><div className="num">4.9</div><div className="stars" style={{ color: "var(--gold)" }}>★★★★★</div><div className="body-soft" style={{ fontSize: ".8rem", marginTop: ".4rem" }}>128 reviews</div></div>
          <p className="body-soft">Customers consistently note the quality of the fabric and how easily this piece layers into an existing wardrobe.</p>
        </div>
        {[
          { name: "Grace T.", date: "June 2026", body: "This piece is exactly what I didn't know I needed — soft, elegant, and it goes with everything I already own." },
          { name: "Marissa D.", date: "May 2026", body: "The quality is noticeably better than anything I've bought elsewhere at this price. Fits true to size." },
        ].map((r) => (
          <div className="review-item" key={r.name}>
            <div className="head"><span className="name">{r.name} — Verified Buyer</span><span className="date">{r.date}</span></div>
            <div className="stars" style={{ color: "var(--gold)", fontSize: ".8rem" }}>★★★★★</div>
            <p>{r.body}</p>
          </div>
        ))}
      </div>

      <div className="container section" style={{ paddingTop: 0 }}>
        <div className="section-head align-left" style={{ marginBottom: "2rem" }}><span className="eyebrow">You May Also Love</span><h2>Complete the look</h2></div>
        <div className="grid-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} onView={viewProduct} reveal={false} />
          ))}
        </div>
      </div>

      <div className={`sticky-add ${showSticky ? "is-visible" : ""}`}>
        <div><div className="name">{product.name}</div><div className="price">${product.price.toFixed(2)} · Size {size}</div></div>
        <button className="btn btn-primary" onClick={() => addToCart(product, size, qty)}>Add to Bag</button>
      </div>
    </main>
  );
}

/* ================= ABOUT PAGE ================= */
function AboutPage({ setPage, subscribe }) {
  const [email, setEmail] = useState("");
  return (
    <main>
      <section className="hero" style={{ minHeight: "70vh" }}>
        <Linen tone="sand" label="Founder in a sunlit studio, folding linens" />
        <div className="hero-scrim" />
        <div className="container hero-content">
          <span className="eyebrow">Our Story</span>
          <h1 style={{ maxWidth: "20ch" }}>Beauty that begins from within</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="split reverse">
            <Linen tone="stone" label="Behind the scenes — fabric selection" />
            <div>
              <span className="eyebrow">How We Began</span>
              <h2>A brand built on character, not trend</h2>
              <p className="lede">Virtue &amp; Grace began with a question: why does so much of fashion ask a woman to become someone else in order to feel beautiful? We wanted to build something different — a wardrobe of quiet, timeless pieces that let a woman's own character lead.</p>
              <p className="lede" style={{ marginTop: "1rem" }}>Our name holds two ideas we return to in every decision we make. Virtue: integrity, wisdom, strength, and kindness. Grace: beauty, compassion, humility, and hope. We believe true beauty begins within, and that fashion, at its best, simply complements it.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <GraceArc />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head"><span className="eyebrow">Mission, Vision &amp; Values</span><h2>What guides every piece we make</h2></Reveal>
          <div className="values-grid">
            {[
              { mark: "Mission", title: "Purpose over trend", body: "To create timeless, quality pieces that honor character over trend, and help every woman feel confident in who she already is." },
              { mark: "Vision", title: "A wardrobe of intention", body: "Fewer pieces, chosen with care, worn for years — a vision of fashion that slows down rather than speeds up." },
              { mark: "Values", title: "Virtue and grace, always", body: "Integrity, quality, and faith-inspired purpose sit behind every decision, from fabric to finish." },
            ].map((v) => (
              <Reveal className="value-card" key={v.mark}>
                <span className="mark">{v.mark}</span>
                <h3>{v.title}</h3>
                <p className="body-soft">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--beige)" }}>
        <div className="container">
          <Reveal className="section-head"><span className="eyebrow">Our Journey</span><h2>Milestones along the way</h2></Reveal>
          <Reveal className="timeline">
            {[
              { year: "2021", title: "A Quiet Beginning", body: "Virtue & Grace started as a small capsule collection of neutral basics, sewn and shipped by hand." },
              { year: "2023", title: "The Faith Collection", body: "We introduced our Faith Collection — quiet, understated pieces meant to carry meaning without ever feeling loud." },
              { year: "2025", title: "Growing With Intention", body: "Our community grew to thousands of women who share a love of timeless style and purposeful living." },
              { year: "Today", title: "Still Just Getting Started", body: "Every collection continues to be designed the same way it always has — with intention, and with grace." },
            ].map((t) => (
              <div className="timeline-row" key={t.year}>
                <span className="year">{t.year}</span>
                <div><h3 style={{ marginBottom: ".5rem" }}>{t.title}</h3><p className="body-soft">{t.body}</p></div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <Reveal className="banner">
          <Linen tone="ink" label="Founder portrait, natural light" />
          <div className="banner-scrim" />
          <div className="banner-content">
            <p className="quote">"We didn't set out to build another clothing brand. We set out to build a reminder — that true beauty begins within."</p>
            <p style={{ color: "var(--sand)", fontSize: ".85rem", letterSpacing: ".06em", textTransform: "uppercase" }}>Founder, Virtue &amp; Grace</p>
          </div>
        </Reveal>
      </section>

      <section className="section newsletter" style={{ background: "var(--beige)" }}>
        <div className="light-wash" />
        <Reveal className="container" style={{ position: "relative" }}>
          <span className="eyebrow">Join Us</span>
          <h2>Be part of the story</h2>
          <p className="lede mx-auto">Be the first to know about new arrivals, seasonal collections, and reflections on style with purpose.</p>
          <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); if (email) { subscribe(); setEmail(""); } }}>
            <label className="sr-only" htmlFor="newsletter-email-about">Email address</label>
            <input id="newsletter-email-about" type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </Reveal>
      </section>
    </main>
  );
}

/* ================= CONTACT PAGE ================= */
function ContactPage({ setPage, toast }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const submit = (e) => { e.preventDefault(); toast("Thank you — we will be in touch soon"); setForm({ name: "", email: "", subject: "", message: "" }); };
  return (
    <main>
      <div className="page-hero container">
        <div className="breadcrumb"><a href="#" onClick={(e) => { e.preventDefault(); setPage("home"); }}>Home</a> / Contact</div>
        <h1 className="h1" style={{ fontSize: "clamp(2.2rem,4vw,3.2rem)" }}>We'd Love to Hear From You</h1>
        <p className="lede mx-auto center" style={{ marginTop: "1rem" }}>Questions about an order, a collaboration, or simply want to say hello — reach out any time.</p>
      </div>

      <div className="container section">
        <div className="contact-layout">
          <Reveal>
            <div className="contact-info-card">
              <div className="row"><span className="label">Email</span><a href="mailto:hello@virtueandgrace.com">hello@virtueandgrace.com</a></div>
              <div className="row"><span className="label">Instagram</span><a href="#">@virtueandgrace</a></div>
              <div className="row"><span className="label">Studio</span><span className="body-soft">By appointment — location shared upon booking</span></div>
              <div className="row"><span className="label">Hours</span><span className="body-soft">Mon–Fri, 9am–5pm ET</span></div>
            </div>
            <Linen tone="sand" label="Store location map placeholder" style={{ aspectRatio: "16/10", borderRadius: "var(--radius-lg)" }} />
          </Reveal>

          <Reveal as="form" onSubmit={submit}>
            <div className="form-group"><label htmlFor="c-name">Full Name</label><input id="c-name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="form-group"><label htmlFor="c-email">Email Address</label><input id="c-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="form-group"><label htmlFor="c-subject">Subject</label><input id="c-subject" type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></div>
            <div className="form-group"><label htmlFor="c-message">Message</label><textarea id="c-message" rows="6" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
            <button type="submit" className="btn btn-primary btn-full">Send Message</button>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ background: "var(--beige)", paddingTop: 0 }}>
        <Reveal className="container center">
          <span className="eyebrow">Have a Quick Question?</span>
          <h2 style={{ margin: ".9rem 0 1.6rem" }}>Visit our FAQ for fast answers</h2>
          <button className="btn btn-outline" onClick={() => setPage("faq")}>View FAQ</button>
        </Reveal>
      </section>
    </main>
  );
}

/* ================= FAQ PAGE ================= */
const FAQ_GROUPS = {
  Shipping: [
    { q: "How long does shipping take?", a: "Standard shipping arrives within 4–7 business days. Expedited shipping (2–3 business days) is available at checkout." },
    { q: "Is shipping free?", a: "Yes — all orders over $150 ship complimentary within the continental US. Orders under $150 have a flat shipping rate calculated at checkout." },
    { q: "Can I change my shipping address after ordering?", a: "If your order hasn't shipped yet, reach out to us right away and we'll do our best to update it." },
  ],
  Returns: [
    { q: "What is your return policy?", a: "We accept returns within 30 days of delivery on unworn items with original tags attached." },
    { q: "How do I start a return?", a: "Contact us with your order number and we'll send you a prepaid return label and instructions." },
    { q: "Do you offer exchanges?", a: "Yes — exchanges for a different size or color are available within the same 30-day window." },
  ],
  Sizing: [
    { q: "How do your pieces fit?", a: "Most pieces fit true to size with a relaxed, elegant drape. Each product page includes a detailed size guide." },
    { q: "What if I'm between sizes?", a: "We generally recommend sizing up for a softer, more relaxed silhouette." },
  ],
  Payments: [
    { q: "What payment methods do you accept?", a: "We accept all major credit cards, as well as popular digital wallets at checkout." },
    { q: "Is my payment information secure?", a: "Yes — all transactions are encrypted and processed through a secure, PCI-compliant checkout." },
  ],
  "Order Tracking": [
    { q: "How do I track my order?", a: "You'll receive a tracking link by email as soon as your order ships." },
  ],
  International: [
    { q: "Do you ship internationally?", a: "Yes — we currently ship to most countries. International shipping rates and delivery times are calculated at checkout." },
    { q: "Will I be charged customs or duties?", a: "International orders may be subject to customs fees or import duties, which are the responsibility of the customer." },
  ],
  "Product Care": [
    { q: "How should I care for my pieces?", a: "Care instructions are listed on every product page and garment label. Most pieces prefer a gentle hand wash and flat drying." },
  ],
};

function FaqPage({ setPage }) {
  const [tab, setTab] = useState("Shipping");
  return (
    <main>
      <div className="page-hero container">
        <div className="breadcrumb"><a href="#" onClick={(e) => { e.preventDefault(); setPage("home"); }}>Home</a> / FAQ</div>
        <h1 className="h1" style={{ fontSize: "clamp(2.2rem,4vw,3.2rem)" }}>Frequently Asked Questions</h1>
        <p className="lede mx-auto center" style={{ marginTop: "1rem" }}>Everything you need to know about shopping with Virtue &amp; Grace.</p>
      </div>

      <div className="container section" style={{ paddingTop: "1.5rem" }}>
        <div className="faq-tabs">
          {Object.keys(FAQ_GROUPS).map((g) => (
            <button key={g} className={`faq-tab ${tab === g ? "is-active" : ""}`} onClick={() => setTab(g)}>{g}</button>
          ))}
        </div>
        <div className="faq-group is-active">
          <Accordion items={FAQ_GROUPS[tab]} defaultOpenIndex={0} key={tab} />
        </div>
      </div>

      <section className="section" style={{ background: "var(--beige)", paddingTop: 0 }}>
        <Reveal className="container center">
          <span className="eyebrow">Still Have Questions?</span>
          <h2 style={{ margin: ".9rem 0 1.6rem" }}>We're happy to help</h2>
          <button className="btn btn-primary" onClick={() => setPage("contact")}>Contact Us</button>
        </Reveal>
      </section>
    </main>
  );
}

/* ================= APP ================= */
export default function App() {
  const [page, setPageRaw] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [cartOpen, setCartOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef(null);

  const setPage = useCallback((key) => { setPageRaw(key); setNavOpen(false); }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2200);
  }, []);

  const addToCart = useCallback((product, size, qty = 1) => {
    setCart((prev) => [...prev, { name: product.name, price: product.price, tone: product.tone, size: size || null, qty }]);
    setCartOpen(true);
    showToast(`Added "${product.name}" to your bag`);
  }, [showToast]);

  const removeFromCart = useCallback((index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      const active = next.has(product.id);
      active ? next.delete(product.id) : next.add(product.id);
      showToast(active ? "Removed from wishlist" : "Added to your wishlist");
      return next;
    });
  }, [showToast]);

  const viewProduct = useCallback((product) => {
    setSelectedProduct(product);
    setPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [setPage]);

  const subscribe = useCallback(() => showToast("Welcome to Virtue & Grace"), [showToast]);

  useEffect(() => { document.body.classList.toggle("nav-open", navOpen); }, [navOpen]);

  let content;
  if (page === "shop") content = <ShopPage wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} viewProduct={viewProduct} setPage={setPage} />;
  else if (page === "product") content = <ProductPage product={selectedProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} setPage={setPage} viewProduct={viewProduct} />;
  else if (page === "about") content = <AboutPage setPage={setPage} subscribe={subscribe} />;
  else if (page === "contact") content = <ContactPage setPage={setPage} toast={showToast} />;
  else if (page === "faq") content = <FaqPage setPage={setPage} />;
  else content = <HomePage wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} viewProduct={viewProduct} setPage={setPage} subscribe={subscribe} />;

  return (
    <>
      <style>{STYLES}</style>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div className="vg-app">
        <Header page={page} setPage={setPage} cartCount={cart.length} wishCount={wishlist.size} onOpenCart={() => setCartOpen(true)} navOpen={navOpen} setNavOpen={setNavOpen} />
        <Drawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} removeFromCart={removeFromCart} />
        {page === "home" ? <main>{content}</main> : content}
        <Footer setPage={setPage} />
        <Toast message={toastMsg} />
      </div>
    </>
  );
}
