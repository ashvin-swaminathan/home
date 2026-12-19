/**
 * main.js — Client-side JS for Ashvin Swaminathan's academic website
 */

(function () {
  'use strict';

  // ── Research regions ──────────────────────────────────────────────
  // Panes animate from grid-template-rows 0fr to 1fr, so there is no height
  // to measure here: the CSS eases over the real content height on its own.
  function setRegion(region, open) {
    var btn = region.querySelector('.region-toggle');
    region.classList.toggle('open', open);
    if (btn) btn.setAttribute('aria-expanded', String(open));
    var link = document.querySelector('.rail a[data-jump="' + region.id + '"]');
    if (link) link.classList.toggle('is-open', open);
  }

  function initRegions() {
    var regions = [].slice.call(document.querySelectorAll('.region'));
    if (!regions.length) return;

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.region-toggle');
      if (!btn) return;
      var region = btn.closest('.region');
      setRegion(region, !region.classList.contains('open'));
    });

    document.querySelectorAll('.rail a[data-jump]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var region = document.getElementById(a.getAttribute('data-jump'));
        if (!region) return;
        if (!region.classList.contains('open')) setRegion(region, true);
        region.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + region.id);
      });
    });

    var all = document.getElementById('expand-all');
    if (all) {
      all.addEventListener('click', function () {
        var opening = regions.some(function (r) { return !r.classList.contains('open'); });
        regions.forEach(function (r) { setRegion(r, opening); });
        all.textContent = opening ? 'Collapse all' : 'Expand all';
      });
    }

    // A deep link to a paper opens the region holding it.
    if (location.hash) {
      var target = null;
      try { target = document.querySelector(location.hash); } catch (err) { /* not a selector */ }
      var region = target && target.closest('.region');
      if (region) setRegion(region, true);
    }
  }

  // ── Abstract dropdowns ────────────────────────────────────────────
  function initAbstracts() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.abs-toggle');
      if (!btn) return;
      var content = document.getElementById(btn.getAttribute('data-target'));
      if (!content) return;
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      content.classList.toggle('open', !isOpen);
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
    initRegions();
    initAbstracts();
    initMobileNav();
    initFooterYear();
    initNewsPager();
  });
})();
