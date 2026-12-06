/**
 * main.js — Client-side JS for Ashvin Swaminathan's academic website
 */

(function () {
  'use strict';

  // ── Abstract dropdowns ────────────────────────────────────────────
  function initAbstracts() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.abstract-toggle');
      if (!btn) return;
      var targetId = btn.getAttribute('data-target');
      var content = document.getElementById(targetId);
      if (!content) return;

      var isOpen = btn.classList.contains('open');
      btn.classList.toggle('open');
      content.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(!isOpen));

      if (isOpen) {
        content.style.maxHeight = '0';
      } else {
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  }

  // ── Mobile navigation ─────────────────────────────────────────────
  function initMobileNav() {
    var menuBtn = document.querySelector('.menu-toggle');
    var navLinks = document.querySelector('.nav-links');
    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var expanded = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(expanded));
    });

    navLinks.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', function (e) {
      if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── News pager ────────────────────────────────────────────────────
  // Rendered fully for no-JS readers; JS pages it down to one screen.
  function initNewsPager() {
    var section = document.querySelector('.news[data-per-page]');
    if (!section) return;
    var nav = section.querySelector('.news-nav');
    var items = [].slice.call(section.querySelectorAll('.news-item'));
    if (!nav || !items.length) return;

    var prev = nav.querySelector('.news-prev');
    var next = nav.querySelector('.news-next');
    var info = nav.querySelector('.news-pageinfo');
    var pages = items.reduce(function (m, el) {
      return Math.max(m, Number(el.getAttribute('data-page')) || 1);
    }, 1);
    if (pages < 2) return;

    var page = 1;
    function render(scroll) {
      items.forEach(function (el) {
        el.classList.toggle('is-hidden', Number(el.getAttribute('data-page')) !== page);
      });
      info.textContent = page + ' / ' + pages;
      prev.disabled = page === 1;
      next.disabled = page === pages;
      if (scroll) {
        var top = section.getBoundingClientRect().top + window.pageYOffset - 20;
        if (window.pageYOffset > top) window.scrollTo({ top: top, behavior: 'smooth' });
      }
    }

    prev.addEventListener('click', function () { if (page > 1) { page--; render(true); } });
    next.addEventListener('click', function () { if (page < pages) { page++; render(true); } });

    nav.hidden = false;
    render(false);
  }

  // ── Footer year ───────────────────────────────────────────────────
  function initFooterYear() {
    var el = document.querySelector('.current-year');
    if (el) el.textContent = new Date().getFullYear();
  }

  // ── Bootstrap ─────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', function () {
    initAbstracts();
    initMobileNav();
    initFooterYear();
    initNewsPager();
  });
})();
