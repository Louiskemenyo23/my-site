// main.js — smooth scrolling, lazy images, footer year, back-to-top, mobile drawer
(function(){
  'use strict';

  function qs(sel, ctx){ return (ctx||document).querySelector(sel); }
  function qsa(sel, ctx){ return Array.prototype.slice.call((ctx||document).querySelectorAll(sel)); }

  function setFooterYear(){
    var p = qs('footer p');
    if (!p) return;
    p.textContent = p.textContent.replace(/\d{4}/, new Date().getFullYear());
  }

  function enableLazyImages(){
    qsa('img').forEach(function(img){ if (!img.hasAttribute('loading')) img.setAttribute('loading','lazy'); });
  }

  function enableSmoothScroll(){
    var header = qs('header');
    var headerOffset = header ? header.offsetHeight : 0;
    qsa('a[href^="#"]').forEach(function(a){
      a.addEventListener('click', function(evt){
        var href = this.getAttribute('href');
        if (!href || href === '#') return;
        var target = document.querySelector(href);
        if (!target) return;
        evt.preventDefault();
        var targetTop = target.getBoundingClientRect().top + window.pageYOffset;
        var scrollTo = Math.max(0, targetTop - headerOffset - 12);
        window.scrollTo({ top: scrollTo, behavior: 'smooth' });
        try{
          target.setAttribute('tabindex','-1');
          target.focus({ preventScroll: true });
          setTimeout(function(){ target.removeAttribute('tabindex'); }, 1000);
        }catch(e){}
        try{ history.replaceState(null, '', location.pathname + href); }catch(e){}
      });
    });
  }

  function addBackToTop(){
    var btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.type = 'button';
    btn.title = 'Back to top';
    btn.innerHTML = '↑';
    btn.style.cssText = 'position:fixed;right:18px;bottom:18px;width:44px;height:44px;border-radius:8px;border:0;background:#007bff;color:#fff;display:none;align-items:center;justify-content:center;z-index:9998;cursor:pointer;font-size:20px';
    document.body.appendChild(btn);
    btn.addEventListener('click', function(){ window.scrollTo({ top:0, behavior: 'smooth' }); });
    window.addEventListener('scroll', function(){ btn.style.display = (window.scrollY > 400) ? 'flex' : 'none'; }, { passive: true });
  }

  function initMobileDrawer(){
    var btn = qs('#mobile-menu-btn');
    var drawer = qs('#mobile-drawer');
    if (!btn || !drawer) return;
    btn.addEventListener('click', function(e){
      var open = drawer.classList.toggle('open');
      drawer.setAttribute('aria-hidden', String(!open));
      btn.setAttribute('aria-expanded', String(open));
      if (open) {
        // focus first link
        var f = drawer.querySelector('a'); if (f) f.focus();
      }
    });
    document.addEventListener('click', function(e){
      if (!drawer.classList.contains('open')) return;
      if (e.target === drawer || drawer.contains(e.target) || e.target === btn || btn.contains(e.target)) return;
      drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); btn.setAttribute('aria-expanded','false');
    });
    window.addEventListener('keydown', function(e){ if (e.key === 'Escape') { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); btn.setAttribute('aria-expanded','false'); } });
  }

  document.addEventListener('DOMContentLoaded', function(){
    setFooterYear();
    enableLazyImages();
    enableSmoothScroll();
    addBackToTop();
    initMobileDrawer();
  });

})();
