/**
 * main.js — Audi Avante
 * Script leve para interatividade: scroll reveal, navbar toggle.
 * ================================================================ */


document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(0,0,0,0.65)';
    } else {
      nav.style.background = 'rgba(0,0,0,0.45)';
    }
  });
});
